# AWAI-4117: 会話・画像・動画の保存 → プロセス再起動 → 読み戻し(最小試験)— 2026-12-01

ベース: `main` `f7b7e3d`。PR #36 (`com-junkawasaki/awai-4123-android-saf`) は head `863ca01` を読み取りで参照した。
この文書は**ホスト(macOS)上の試験**の結果。Android 実機・エミュレータ・OS 再起動では実行していない。

## 層の役割

| 層 | 担うこと | 根拠 |
| --- | --- | --- |
| Drive UI (`src/app.js`、`src/sync.js`) | 会話相当のテキストは `createText`、画像・動画は picker 経由の `pick` で取り込む。暗号化同期で `generated/core.js` の `sealSnapshot` / `openSnapshot` を呼ぶ | `src/sync.js:14`, `src/sync.js:52`, `src/sync.js:58` |
| Android plugin (`DrivePlugin.kt`) | `createText` を 64 KiB 以下に制限する。`ACTION_OPEN_DOCUMENT` で取り込む。保存後に親ディレクトリを fsync する | `DrivePlugin.kt:30`, `:35`, `:26`, `:39-45` |
| ローカル層 (`DriveFiles.java`) | app-private の `filesDir/drive-local-v1` に `.pending-*.part` で書き、SHA-256 を計算し、file を fsync してから atomic rename する。上限は 1 GiB / 1000 entries | `DriveFiles.java:10-11`, `:32-50`, `DrivePlugin.kt:25` |
| 鍵・制御 (`DriveVault.java`) | AndroidKeyStore の AES-GCM 鍵で control (secret/record/root) を包み、`noBackupFilesDir` に置く。legacy snapshot は 8 MiB、WNFS は 32 MiB まで | `DriveVault.java:16`, `:19-21`, `:178` |
| SAF キャッシュ (PR #36、未マージ) | 利用者が選んだ tree の `cache/` に SHA-256 名の blob を置く。1 blob は 65531 B まで | PR #36 `DriveSaf.java:18`, `DriveSafSession.java:92-103` |
| Drive host (AWAI-4118) | 設計のみで、実装はない | `README.md:22`, `docs/drive-host-ipc.md:67`, `:109` |
| Yataverse (`1a6273b`) | サーバー側の暗号化 pack 保存。Organizer の 32/32 はこの層のローカル試験で、Drive 端末側の再起動は含まない | `app-itonami-yataverse` `test/e2ee-*.test.mjs`, `test/drive-pack*.test.mjs` |

awai-mobile `main` (`16d240d`) には `network.awai.drive` への参照がない。会話を Drive に渡す入口は、現時点では Drive 自身の `createText` だけ。

## 証跡の有無

| 項目 | ユニット/ホスト | Android エミュレータ (VM) | 実機 |
| --- | --- | --- | --- |
| テキスト保存→読み戻し | あり (`DriveFilesTest` 27 checks) | あり: 47 B の UTF-8 (`docs/android-qualification-20261117.md:17`) | 無い |
| 画像として保存→読み戻し | **本試験** (49,169 B 合成 PNG 風) | 無い(1 MiB の汎用 binary の import はある: 同 `:16`) | 無い |
| 動画として保存→読み戻し | **本試験** (3 MiB 合成 MP4 風) | 無い | 無い |
| 会話・画像・動画の 3 件を同一ユーザーで一括 | **本試験** | 無い | 無い |
| プロセス再起動(force-stop) | — | あり (`android-qualification-20261117.md:18`, `encrypted-sync-qualification-20261117.md:38`) | 無い |
| プロセス `kill -9` | **本試験**(ホスト JVM/node) | 無い(force-stop のみ) | 無い |
| OS 再起動 | — | あり: VM の OS reboot (`android-qualification-20261117.md:18`, `encrypted-sync-qualification-20261117.md:39`) | 無い |
| 暗号化 snapshot の再起動後 open | **本試験**(ホスト) | あり: VM reboot 後に evict→restore で 7 files の hash が一致 (`encrypted-sync-qualification-20261117.md:39`, `:42`) | 無い |
| SAF キャッシュの再起動後 URI 権限 | 無い(PR #36 は JVM stub のみ) | 無い | 無い(PR #36 で「pending」) |
| Drive host 不在時の挙動 | 無い(実装なし) | 無い | 無い |

2026-11-17 の VM 証跡は AWAI-3014 時点のビルド (`1f5cd9c`, `e8808e5`, `05017da`) のもの。現在の `main` で再実行した記録はない。

## 最小試験の定義

1. 合成バイト列を 3 件用意する。会話 JSON 161 B、PNG 署名付き乱数 49,169 B、`ftyp` 付き乱数 3,145,757 B。seed は固定。
2. プロセス A (JVM) で `DriveFiles.copy` を使い、同じ owner フォルダに保存する。期待値 (size, SHA-256) を記録してから待機する。
3. A を `kill -9` する。終了コード 137 を確認する。
4. プロセス B (node) で `generated/core.js` の `newRecord` / `sealSnapshot` を使い、保存された 3 件を 1 つの暗号化 CAR にする。record・root・CAR を書いてから待機し、`kill -9` する。
5. 新しいプロセス C (JVM) で同じ root を開き直す。一覧が 3 件であること、元の生成バイトとの完全一致、SHA-256 一致を確認する。
6. 新しいプロセス D (node) で CAR の SHA-256 を確認し、`openSnapshot` で復号する。3 件のバイト一致、SHA-256 一致、CIDv1 (raw, sha2-256) 一致を確認する。A が記録した SHA-256 とも照合する。CAR の 1 byte を改変すると拒否されることも確認する。
7. fixture ディレクトリを削除する。

OS 再起動はエミュレータまたは VM の再起動で代替できる。ただし、それは実機の再起動ではない。

## 実行結果(2026-12-01、ホスト macOS、openjdk 21、node v26.3.0)

```sh
cd tauri
T=$(mktemp -d)            # 空の隔離ディレクトリ
test/restart-readback/run.sh "$T"
rm -rf "$T"
```

| 確認 | 結果 |
| --- | --- |
| JVM A / node B の `kill -9` | 両方とも exit 137 |
| JVM C 読み戻し | **PASS 7/7**: 一覧 1 件 + 3 件 × (バイト一致, SHA-256 一致) |
| node D 復号 | **PASS 9/9**: CAR SHA-256、件数、3 件のバイト一致、3 件の SHA-256+CID+A 記録との一致、改変 CAR の拒否 |
| 再実行 | 2 回目も同じく PASS。fixture は削除済みで、残ったプロセスはない |
| CAR の平文 | 会話本文とファイル名が CAR に平文で含まれないことを確認した |
| 既存 `DriveFilesTest` | 27 checks PASS |
| 既存 `test/encrypted.test.mjs` | 1/1 PASS |
| 既存 `test/core.test.mjs` | 5/6。`dist/descriptor.json` が無いため 1 件が落ちた。`npm run build` を実行していないためで、製品の不具合とは判断していない |

SHA-256 / CID (記録値):

| object | bytes | SHA-256 | CIDv1 raw |
| --- | ---: | --- | --- |
| conversation-4117.json | 161 | `983badb1dd7f25fee249de4e8c28ddbecc1e8f47ef8cd028282636d9aa7134e2` | `bafkreieyhow3dxl7ex7oeso6j2gcrxn6zqpi6r7prticqkbgg3m2u4ju4i` |
| image-4117.png | 49169 | `74974901247919fc3d3efc917fe4625b7b5b5168f5ef80dce1a8e7a5b70234b6` | `bafkreidus5eqcjdzdh6d2px4sf76iys3pnnvc2hv56anzyni46s3oaruwy` |
| video-4117.mp4 | 3145757 | `8dcc97e459674f48ed5234de1969a90304fd4b278bd64c9c37c2621d55308631` | `bafkreienzsl6iwlhj5eo2uru3ymwtkidat6uwj4l2zgjyn6cmiovkmegge` |

### この結果が示さないこと

- **Android 上の試験ではない。** 実行したのは `DriveFiles.java` と `generated/core.js` で、どちらもホストの JVM と node で動かした。`DrivePlugin.kt` の picker、親ディレクトリの fsync、AndroidKeyStore、FBE は通っていない。
- **OS 再起動・電源断は未測定。** `kill -9` 後の読み戻しは OS のページキャッシュから読める。fsync の効果は確かめていない。
- **鍵の永続化は試していない。** 試験の secret は固定の合成値で、fixture 内のファイルに置いて削除した。Android では Keystore の鍵が control を包む。その鍵が再起動後も残るかは、VM の記録 (2026-11-17) しかない。
- 「同一ユーザー」は、同じ root ディレクトリと同じ合成 secret を使うことを指す。Awai アカウントや Passkey の同一性は試していない(`README.md:18`: device-local recipient)。
- 実ストレージ、Yataverse endpoint、USB は使っていない。

## エミュレータで実行できなかった理由(実測)

- `~/Library/Android/sdk` に `emulator/` と `system-images/` がない。`~/.android/avd` に AVD がない。`adb devices` は空。
- 空き容量が **1.8 GiB** (`df -h ~`)。API35 ARM64 の system image とエミュレータ本体を入れる余地がない。
- Rust は Homebrew 版で、`rustlib` には `aarch64-apple-darwin` しかない。Android target がないため、Tauri の APK を今の環境では作れない。
- JDK は `/opt/homebrew/opt/openjdk@21` にある(PATH にはない)。

## 現行 Android 実装の不足(file:行)

1. **動画は SAF キャッシュに入らない。** PR #36 `DriveSaf.java:18` で `MAX_BLOB_BYTES=65531`、`:222` で `file-too-large` になる。分割の仕組みがないため、数 MiB の動画は 1 blob にできない。
2. **legacy 暗号化同期は合計 8 MiB まで。** `DriveVault.java:16` の `LEGACY_BYTES`。端末で撮った動画は 1 本でこれを超えやすく、`sync-size-limit` になる。WNFS profile は 32 MiB / 12 MiB pack (`README.md:33-40`)。どちらも streaming の大容量同期ではない。
3. **会話の入口は 64 KiB のテキストだけ。** `DrivePlugin.kt:35`。他のアプリから会話・画像・動画を受け取る `ACTION_SEND` の intent-filter がない(`AndroidManifest.xml:23-28` は MAIN/LAUNCHER のみ)。awai-mobile からの経路もない。
4. **再起動後の SAF URI 権限は未検証。** PR #36 `DriveSafSession.java:92-103` は `getPersistedUriPermissions` を毎回見て `permission-lost` を返す。しかし実機の再起動・メディア取り外し後の挙動は、PR #36 の qualification 文書で「pending」のまま。
5. **鍵を失うと戻せない。** `DriveVault.java:19` は alias が無いと `recovery-required` を返す。`:178` は alias が残っているのに control が無い状態での再初期化を拒否する。アンインストールやアプリデータ消去で、remote snapshot は読めなくなる (`README.md:17-19`)。独立した owner 回復は未実装。
6. **Drive host は未実装。** `docs/drive-host-ipc.md` は設計のみ (`README.md:22`)。host 不在・crash 時の client 挙動 (`drive-host-ipc.md:67`, `:109`) は試せない。
7. **WNFS profile では eviction が無効。** そのため「空キャッシュから復旧」の試験は legacy profile でしかできない (`README.md:47-48`)。
8. **大きい object の読み出しは 65531 B ずつの IPC。** `DriveVault.java:214` (`vaultRead`)、`:123` (restore write)。数 MiB の動画では往復が数十回になる。再起動をまたぐ途中再開の証跡はない。

## 次にやる最小の一歩

容量に余裕のある Mac か、隔離された API35 ARM64 AVD で次を行う。

1. 現 `main` の debug APK を作る。
2. `adb push` で合成ファイル 3 件(本試験と同じ seed。動画は 3 MiB)を Downloads に置く。
3. 会話を `createText`、画像と動画を picker で取り込む。
4. `adb shell am kill` と `am force-stop` → 起動 → SHA-256 を確認する。
5. `adb reboot` → 起動 → SHA-256 を確認する。

ホスト側の `test/restart-readback/` の seed と期待値をそのまま使える。実機は、端末所有者の許可を得てから別のタスクで扱う。
