(ns awai.drive.wnfs
  (:require [cljs.reader :as edn]
            [clojure.string :as str]
            [awai.drive.domain :as d]
            [awai.drive.encrypted :as encrypted]
            [awai.fs.car :as car]
            [awai.wnfs.accumulator :as accumulator]
            [awai.wnfs.blocks :as blocks]
            [awai.wnfs.model :as model]
            [awai.wnfs.private-node :as node]
            [awai.wnfs.private-tree :as tree]
            [awai.wnfs.wire :as wire]
            [envelope.keystore :as keys]
            [envelope.seal :as envelope]
            ["@noble/ciphers/aes" :as aes]
            ["@noble/curves/abstract/modular" :as modular]
            ["@awai/drive-wnfs-platform/cid" :refer [CID]]
            ["@awai/drive-wnfs-platform/digest" :as digest]
            ["@noble/hashes/sha256" :as sha]))

(def snapshot-limit (* 32 1024 1024))
(def pack-limit (* 12 1024 1024))
(def capsule-schema "awai.wnfs.owner-root.v1")

;; Published WNFS RSA-2048 challenge modulus (rs-wnfs 0.3.0 accumulator
;; setup). Drive uses it for labels, with a freshly sampled generator per
;; snapshot. There is no accumulator-based write authorization in this profile.
(def modulus
  (js/BigInt "0xc7970ceedcc3b0754490201a7aa613cd73911081c790f5f1a8726f463550bb5b7ff0db8e1ea1189ec72f93d1650011bd721aeeacc2acde32a04107f0648c2813a31f5b0b7765ff8b44b4b6ffc93384b646eb09c7cf5e8592d40ea33c80039f35b4f14a04b51f7bfd781be4d1673164ba8eb991c2c4d730bbbe35f592bdef524af7e8daefd26c66fc02c479af89d64d373f442709439de66ceb955f3ea37d5159f6135809f85334b5cb1813addc80cd05609f10ac6a95ad65872c909525bdad32bc729592642920f24c61dc5b3c3b7923e56b16a4d9d373d8721f24a3fc0f1b3131f55615172866bccc30f95054c824e733a5eb6817f7bc16399d48c6361cc7e5"))

(defn refuse [] (throw (js/Error. "invalid-wnfs-snapshot")))

(defn- random-generator []
  (let [one (js/BigInt 1)]
    (loop [attempt 0]
      (when (= attempt 64) (refuse))
      (let [raw (.getRandomValues js/crypto (js/Uint8Array. 256))
            x (accumulator/integer-from raw)
            g (modular/pow x (js/BigInt 2) modulus)]
        (if (and (> x one) (< x modulus) (> g one)
                 (try (modular/invert g modulus) true (catch :default _ false)))
          (accumulator/integer-bytes g 256)
          (recur (inc attempt)))))))

(defn- store []
  (let [entries (atom {})
        get-block (fn [cid]
                    (or (get-in @entries [(.toString cid) :bytes]) (refuse)))]
    {:entries entries
     :get (fn [cid] (vec (get-block cid)))
     :get-u8 get-block
     :put (fn [codec bytes]
            (let [bytes (blocks/u8 bytes)
                  cid (do
                        (when-not (and (#{85 113} codec) (<= (.-length bytes) 262144)) (refuse))
                        (.createV1 CID codec (digest/create 18 (sha/sha256 bytes))))]
              (swap! entries assoc (.toString cid) {:cid cid :bytes bytes})
              cid))}))

(defn- path-parts [path]
  (when-not (and (d/valid-path? path) (seq path)) (refuse))
  (str/split path #"/"))

(defn- tree-sources [rows]
  (let [rows (vec (array-seq rows))
        paths (mapv #(path-parts (.-path %)) rows)
        parents (into #{} (mapcat (fn [p] (map #(subvec p 0 %) (range 1 (count p)))) paths))
        total (reduce + (map #(if (.-directory %) 0 (.-length (.-bytes %))) rows))
        sources (into {}
                      (keep (fn [[p row]]
                              (if (.-directory row)
                                (when-not (contains? parents p) [p {}])
                                [p (tree/u8-source (.-bytes row))]))
                            (map vector paths rows)))]
    ;; The open side walks forest rows: every kept source plus every
    ;; synthesized parent directory. Seal must refuse anything whose forest
    ;; would exceed the same 1,000-row cap, so a sealed snapshot is always
    ;; openable. Explicit parent directory rows are dropped above (the tree
    ;; builds those parents) and add no forest row.
    (when-not (and (<= 1 (count rows) 1000) (= (count paths) (count (set paths)))
                   (<= total snapshot-limit)
                   (<= (+ (count sources) (count parents)) 1000))
      (refuse))
    sources))

(defn- encode-pack [header sections size]
  (let [out (js/Uint8Array. size)]
    (.set out header 0)
    (reduce (fn [at [length cid bytes]]
              (.set out length at)
              (.set out cid (+ at (.-length length)))
              (.set out bytes (+ at (.-length length) (.-length cid)))
              (+ at (.-length length) (.-length cid) (.-length bytes)))
            (.-length header) sections)
    out))

(defn- make-packs [store forest]
  (let [header (blocks/u8 (car/carv1-encode {:roots [(vec (.-bytes forest))] :blocks []}))
        forest-id (.toString forest)
        entries @(:entries store)
        section (fn [{:keys [cid bytes]}]
                  (let [id (.-bytes cid)]
                    [(blocks/u8 (car/encode-uvarint (+ (.-length id) (.-length bytes)))) id bytes]))
        root-section (section (get entries forest-id))
        section-size (fn [parts] (reduce + (map #(.-length %) parts)))
        initial (+ (.-length header) (section-size root-section))
        packs (array)]
    (loop [rows (seq (sort-by key (dissoc entries forest-id))) sections [root-section] size initial]
      (if-let [[_ row] (first rows)]
        (let [part (section row)
              next-size (+ size (section-size part))]
          (if (> next-size pack-limit)
            (do (.push packs (encode-pack header sections size))
                (recur rows [root-section] initial))
            (recur (next rows) (conj sections part) next-size)))
        (do (.push packs (encode-pack header sections size)) packs)))))

(defn- read-packs [packs forest]
  (let [out (store)
        forest-id (.toString forest)
        header (blocks/u8 (car/carv1-encode {:roots [(vec (.-bytes forest))] :blocks []}))]
    (when-not (<= 1 (.-length packs) 8) (refuse))
    (doseq [pack (array-seq packs)]
      (let [size (.-length pack) start (.-length header)]
        (when-not (and (> size start) (<= size pack-limit)
                       (blocks/bytes= header (.subarray pack 0 start)))
          (refuse))
        (loop [at start found-root false]
          (if (= at size)
            (when-not found-root (refuse))
            (let [prefix (vec (.subarray pack at (min (+ at 5) size)))
                  [length used] (car/decode-uvarint prefix 0)
                  begin (+ at used)
                  end (+ begin length)
                  _ (when-not (and (<= 1 length 262240) (<= end size)
                                   (= (subvec prefix 0 used) (car/encode-uvarint length)))
                      (refuse))
                  [cid _] (array-seq (.decodeFirst CID (.subarray pack begin (min end (+ begin 96)))))
                  id (.toString (blocks/admit-cid cid))
                  bytes (blocks/verify-block cid (.subarray pack (+ begin (.-length (.-bytes cid))) end))
                  root? (= id forest-id)]
              (when (or (and root? found-root)
                        (and (not root?) (contains? @(:entries out) id)))
                (refuse))
              (swap! (:entries out) assoc id {:cid cid :bytes bytes})
              (recur end (or found-root root?)))))))
    out))

(defn- gate-capsule [release plaintext]
  (let [iv (js/crypto.getRandomValues (js/Uint8Array. 12))
        payload (.encrypt (aes/gcm release iv) plaintext)
        packed (js/Uint8Array. (+ (.-length iv) (.-length payload)))]
    (.set packed iv)
    (.set packed payload (.-length iv))
    packed))

(defn- recipient-capsule [recipient forest access release]
  (let [objects (atom {})
        plaintext (blocks/u8
                   (blocks/encode
                    #js {:schema capsule-schema :forest forest
                         :access #js {"wnfs/share/temporal"
                                      #js {:label (blocks/u8 (:label access))
                                           :temporalKey (blocks/u8 (:temporal-key access))
                                           :contentCid (:content-cid access)}}}))]
    (-> (encrypted/object! objects recipient (if release (gate-capsule release plaintext) plaintext))
        (.then (fn [root]
                 (let [cid #(car/cid-bytes car/codec-raw (encrypted/unhex %))]
                   #js {:root root
                        :bytes (blocks/u8
                                (car/carv1-encode
                                 {:roots [(cid root)]
                                  :blocks (mapv (fn [[id bytes]] {:cid (cid id) :bytes (vec bytes)})
                                                (sort-by key @objects))}))})))
        (.finally #(.fill plaintext 0)))))


(defn- admit-recipient [candidate]
  (when-not (and candidate
                 (= #{"id" "pub" "pq"} (set (js/Object.keys candidate)))
                 (string? (.-id candidate)) (re-matches #"kv1:[A-Za-z0-9_-]{43}" (.-id candidate))
                 (string? (.-pub candidate)) (re-matches #"[A-Za-z0-9_-]{43}" (.-pub candidate))
                 (string? (.-pq candidate)) (re-matches #"[A-Za-z0-9_-]{1579}" (.-pq candidate)))
    (refuse))
  (let [identity {:recipient-key (.-id candidate) :pub (.-pub candidate) :pq-pub (.-pq candidate)}]
    (-> (keys/fingerprint identity)
        (.then (fn [actual]
                 (when-not (= actual (:recipient-key identity)) (refuse))
                 identity)))))

(defn validate-recipient [candidate]
  (-> (admit-recipient candidate) (.then (fn [_] candidate))))

(defn public-recipient [record]
  (let [record (edn/read-string record)]
    (validate-recipient #js {:id (:recipient-key record) :pub (:pub record) :pq (:pq-pub record)})))

(defn- open-capsule [record secret root pack release]
  (when (> (.-length pack) 262144) (refuse))
  (let [{:keys [roots blocks]} (car/carv1-decode (vec pack))
        cid #(car/cid-bytes car/codec-raw (encrypted/unhex %))
        objects (atom {})]
    (when-not (and (= [(cid root)] roots) (<= 2 (count blocks) 16)) (refuse))
    (-> (encrypted/sequence! blocks
         (fn [{:keys [cid bytes]}]
           (let [data (blocks/u8 bytes)]
             (-> (encrypted/sha data)
                 (.then (fn [id]
                          (when (or (contains? @objects id)
                                    (not= cid (car/cid-bytes car/codec-raw (encrypted/unhex id))))
                            (refuse))
                          (swap! objects assoc id data)))))))
        (.then #(keys/open-record (edn/read-string record) secret))
        (.then (fn [owner]
                 (-> (encrypted/open-object @objects root owner)
                     (.finally #(encrypted/wipe! owner)))))
        (.then (fn [plain]
                 (if release
                   (try
                     (when (or (not= 32 (.-length release)) (< (.-length plain) 28)) (refuse))
                     (.decrypt (aes/gcm release (.subarray plain 0 12)) (.subarray plain 12))
                     (catch :default _ (refuse))
                     (finally (.fill plain 0)))
                   plain)))
        (.then (fn [plain]
                 (try
                   (let [capsule (blocks/decode plain)
                         forest (blocks/admit-cid (.-forest capsule))
                         access (.-access capsule)
                         ref (aget access "wnfs/share/temporal")]
                     (when-not (and (= capsule-schema (.-schema capsule)) (= 113 (.-code forest))
                                    (= ["wnfs/share/temporal"] (vec (js/Object.keys access))))
                       (refuse))
                     {:forest forest
                      :access (tree/load-access
                               #js {"wnfs/share/temporal"
                                    #js {:label (.-label ref) :temporalKey (.-temporalKey ref)
                                         :contentCid (.-bytes (node/raw-link (.-contentCid ref)))}})})
                   (finally (.fill plain 0))))))))

(defn seal
  ([record secret rows] (seal record secret rows #js []))
  ([record secret rows recipients]
   (when-not (and (array? recipients) (<= (.-length recipients) 8)) (refuse))
   (let [record (edn/read-string record)]
     (-> (js/Promise.all (into-array (map admit-recipient (array-seq recipients))))
         (.then
          (fn [admitted]
            (let [ids (mapv :recipient-key (array-seq admitted))]
              (when (or (some #{(:recipient-key record)} ids)
                        (not= (count ids) (count (set ids))))
                (refuse)))
            (keys/open-record record secret)))
         (.then
          (fn [owner]
            (let [store (store)
                  sealed (tree/seal-tree store {:modulus (accumulator/integer-bytes modulus 256)
                                                 :generator (random-generator)}
                                         (tree-sources rows) (js/Math.floor (/ (js/Date.now) 1000)))
                  {:keys [forest access]} sealed
                  grants (array)]
              (-> (recipient-capsule (assoc owner :pq-pub (:pq-pub record)) forest access nil)
                  (.then
                   (fn [capsule]
                     (-> (encrypted/sequence!
                          (array-seq recipients)
                          (fn [entry]
                            (let [release (envelope/generate-content-key)]
                              (-> (admit-recipient entry)
                                  (.then #(recipient-capsule % forest access release))
                                  (.then (fn [recipient-pack]
                                           (.push grants #js {:recipient (.-id entry) :capsule recipient-pack
                                                              :releaseKey release})))
                                  (.catch (fn [error] (.fill release 0) (throw error)))))))
                         (.then (fn [_]
                                  #js {:capsule capsule :packs (make-packs store forest)
                                       :basis (.toString forest) :grants grants})))))
                  (.catch (fn [error]
                            (doseq [grant (array-seq grants)] (.fill (.-releaseKey grant) 0))
                            (throw error)))
                  (.finally #(encrypted/wipe! owner))))))))))

(defn inventory [rows]
  (into-array
   (map (fn [row]
          (if (.-directory row)
            #js {:path (.-path row) :directory true}
            (let [digest (.create sha/sha256)
                  chunks (array-seq (.-chunks row))]
              (doseq [chunk chunks] (.update digest chunk))
              #js {:path (.-path row) :directory false
                   :size (reduce + (map #(.-length %) chunks))
                   :sha256 (encrypted/hex (.digest digest))})))
        (array-seq rows))))

(defn- read-snapshot [record secret root capsule packs metadata-only? release]
  (-> (open-capsule record secret root capsule release)
      (.then (fn [{:keys [forest access]}]
               (let [store (read-packs packs forest)
                     loaded (wire/load-forest store forest)
                     rows (array)
                     total (atom 0)]
                 (letfn [(visit [ref path depth]
                           ;; Forest-row cap, mirroring the seal side in
                           ;; tree-sources: at most 1,000 rows, parent
                           ;; directories included.
                           (when (or (> depth 16) (>= (.-length rows) 1000)) (refuse))
                           (let [{:keys [kind body] :as entry} (node/load-node store loaded ref)]
                             (case kind
                               "wnfs/priv/dir"
                               (do
                                 (when (seq path) (.push rows #js {:path path :directory true}))
                                 (doseq [name (sort (js/Object.keys (.-entries body)))]
                                   (let [child (if (seq path) (str path "/" name) name)]
                                     (path-parts child)
                                     (visit (node/parse-ref ref (aget (.-entries body) name)) child (inc depth)))))
                               "wnfs/priv/file"
                               (if metadata-only?
                                 (.push rows #js {:path path})
                                 (let [chunks (array)]
                                   (node/stream-file store loaded entry
                                     (fn [part]
                                       (let [data (blocks/u8 part)]
                                         (when (> (swap! total + (.-length data)) snapshot-limit) (refuse))
                                         (.push chunks data))))
                                   (.push rows #js {:path path :chunks chunks})))
                               (refuse))))]
                   (visit access "" 0)
                   #js {:rows rows :basis (.toString forest)}))))))

(defn open-snapshot [record secret root capsule packs release]
  (read-snapshot record secret root capsule packs false release))

(defn catalog [record secret root capsule packs release]
  (read-snapshot record secret root capsule packs true release))

(defn open [record secret root capsule packs]
  (-> (open-snapshot record secret root capsule packs nil)
      (.then (fn [snapshot] (.-rows snapshot)))))
