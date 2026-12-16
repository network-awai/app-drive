// Walks an installed Awai app on the Awai OS (Android 17 Cuttlefish) VM and
// takes a screenshot after each step. Runs on the VM host (gad):
//
//   node test/vm/walk.mts <plan.json> <out-dir> [--serial 127.0.0.1:6520] [--user N]
//
// Taps go through real Android input (`adb shell input tap`). The WebView's
// DevTools socket is used only to find where an element is on screen and to
// type text (Input.insertText), because WebView content is not visible to
// uiautomator. Shared verbatim by app-hozon, app-fairu and app-shashin.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type Target = { text?: string; label?: string; role?: string; within?: string; nth?: number };
type Step =
  | { launch: string; extras?: Record<string, string> }
  | { tap: Target }
  | { type: string; into: Target }
  | { select: string; into: Target }
  | { back: true }
  | { wait: number }
  | { waitFor: Target; timeout?: number }
  | { shot: string; app?: string };
interface Plan {
  readonly app: string;
  readonly steps: readonly Step[];
}

const argv = process.argv.slice(2);
const opt = (name: string, fallback: string) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv.splice(i, 2)[1] : fallback;
};
const serial = opt("--serial", "127.0.0.1:6520");
const user = opt("--user", "0");
const [planFile, outDir] = argv;
if (!planFile || !outDir) throw Error("usage: walk.mts <plan.json> <out-dir> [--serial S] [--user N]");
const plan = JSON.parse(readFileSync(planFile, "utf8")) as Plan;
if (!/^network\.awai\.[a-z]+$/.test(plan.app)) throw Error("plan.app must be an Awai package");
mkdirSync(outDir, { recursive: true });

const adb = (...args: string[]) => execFileSync("adb", ["-s", serial, ...args], { encoding: "utf8" }).trim();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const log: string[] = [];
const note = (s: string) => {
  log.push(`${new Date().toISOString()} ${s}`);
  console.log(s);
};

// ---------- DevTools (read positions, insert text) ----------

let ws: WebSocket | null = null;
let seq = 0;
const pending = new Map<number, (v: unknown) => void>();
const PORT = 9300 + Math.floor(Math.random() * 400);

async function connect(): Promise<void> {
  ws?.close();
  ws = null;
  for (let i = 0; i < 40 && !ws; i++) {
    const pid = adb("shell", "pidof", "-s", plan.app).split(/\s+/)[0];
    const unix = pid ? adb("shell", "cat", "/proc/net/unix") : "";
    if (pid && unix.includes(`@webview_devtools_remote_${pid}`)) {
      spawnSync("adb", ["-s", serial, "forward", "--remove", `tcp:${PORT}`]);
      adb("forward", `tcp:${PORT}`, `localabstract:webview_devtools_remote_${pid}`);
      const pages = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()) as Array<{ type: string; webSocketDebuggerUrl: string }>;
      const page = pages.find((p) => p.type === "page");
      if (page) {
        const sock = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((ok, fail) => {
          sock.onopen = ok;
          sock.onerror = fail;
        });
        sock.onmessage = (ev) => {
          const m = JSON.parse(String(ev.data)) as { id?: number; result?: unknown };
          if (m.id !== undefined) pending.get(m.id)?.(m.result);
        };
        ws = sock;
        return;
      }
    }
    await sleep(500);
  }
  throw Error(`no WebView DevTools socket for ${plan.app}`);
}

function cdp<T = unknown>(method: string, params: Record<string, unknown> = {}): Promise<T> {
  const id = ++seq;
  ws!.send(JSON.stringify({ id, method, params }));
  return new Promise((ok) => pending.set(id, ok as (v: unknown) => void));
}

async function evaluate<T>(expression: string): Promise<T> {
  const r = await cdp<{ result: { value: T } }>("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return r.result.value;
}

/** Finds an element by accessible label or visible text; returns its centre in CSS px. */
function finder(t: Target): string {
  return `(() => {
    const t = ${JSON.stringify(t)};
    const root = t.within === 'dialog' ? document.querySelector('[role=dialog]') : t.within ? [...document.querySelectorAll('[aria-label]')].find(e => e.getAttribute('aria-label') === t.within) : document;
    if (!root) return null;
    const sel = t.role === 'input' ? 'input,textarea,select' : t.role === 'nav' ? 'nav a' : t.role === 'any' ? 'h1,h2,h3,p,li,span,dt,dd,button,a,label' : 'button,a,[role=button],input[type=checkbox],input[type=radio],label,summary';
    const text = (n) => n.nodeType === 3 ? n.textContent : n.nodeType === 1 && n.getAttribute('aria-hidden') !== 'true' ? [...n.childNodes].map(text).join('') : '';
    const name = (e) => (e.getAttribute('aria-label') || (e.labels && e.labels[0] && text(e.labels[0])) || text(e) || '').replace(/\\s+/g, ' ').trim();
    const all = [...root.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
    const hits = all.filter(e => t.label ? name(e) === t.label : name(e).includes(t.text));
    const el = hits[t.nth || 0];
    if (!el) return null;
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, dpr: window.devicePixelRatio };
  })()`;
}

async function locate(t: Target, timeout = 8000): Promise<{ x: number; y: number }> {
  const until = Date.now() + timeout;
  for (;;) {
    const p = await evaluate<{ x: number; y: number; dpr: number } | null>(finder(t));
    if (p) {
      // Wait until the element stops moving (scrolling, keyboard closing).
      let q = p;
      for (let i = 0; i < 8; i++) {
        await sleep(300);
        const r = (await evaluate<{ x: number; y: number; dpr: number } | null>(finder(t))) ?? q;
        const still = Math.abs(r.x - q.x) < 1 && Math.abs(r.y - q.y) < 1;
        q = r;
        if (still) break;
      }
      const top = webViewTop();
      return { x: Math.round(q.x * q.dpr), y: Math.round(q.y * q.dpr + top) };
    }
    if (Date.now() > until) throw Error(`not found: ${JSON.stringify(t)}`);
    await sleep(300);
  }
}

let cachedTop: number | null = null;
/** Screen y of the WebView's top edge, from the window hierarchy. */
function webViewTop(): number {
  if (cachedTop !== null) return cachedTop;
  adb("shell", "uiautomator", "dump", "--compressed", "/data/local/tmp/awai-walk.xml");
  const xml = adb("shell", "cat", "/data/local/tmp/awai-walk.xml");
  adb("shell", "rm", "-f", "/data/local/tmp/awai-walk.xml");
  const m = /class="android\.webkit\.WebView"[^>]*bounds="\[(\d+),(\d+)\]/.exec(xml);
  cachedTop = m ? Number(m[2]) : 0;
  return cachedTop;
}

// ---------- steps ----------

/** Brings this app back to the front if something else took it (shared VM). */
async function front(app = plan.app): Promise<void> {
  if (!/^network\.awai\.[a-z]+$/.test(app)) throw Error("not an Awai package: " + app);
  for (let i = 0; i < 5; i++) {
    const top = adb("shell", "dumpsys", "activity", "activities").split("\n").find((l) => l.includes("topResumedActivity")) ?? "";
    if (top.includes(app + "/")) return;
    note(`front: ${top.trim().slice(0, 120)}`);
    adb("shell", "am", "start", "--user", user, "-n", `${app}/.MainActivity`);
    await sleep(1200);
  }
  throw Error("could not bring the app to the front");
}

let shots = 0;
let lastTap: Target | null = null;
async function run(step: Step): Promise<void> {
  if ("launch" in step) {
    const extras = Object.entries(step.extras ?? {}).flatMap(([k, v]) => ["--es", k, v]);
    adb("shell", "am", "start", "--user", user, "-W", ...(step.launch === "main" ? ["-n", `${plan.app}/.MainActivity`] : ["-a", step.launch, "-p", plan.app]), ...extras);
    cachedTop = null;
    await sleep(2500);
    await connect();
    note(`launch ${step.launch}`);
  } else if ("tap" in step) {
    await front();
    const p = await locate(step.tap);
    adb("shell", "input", "tap", String(p.x), String(p.y));
    note(`tap ${JSON.stringify(step.tap)} @${p.x},${p.y}`);
    lastTap = step.tap;
    await sleep(900);
  } else if ("type" in step) {
    await front();
    const p = await locate({ ...step.into, role: "input" });
    adb("shell", "input", "tap", String(p.x), String(p.y));
    await sleep(400);
    await cdp("Input.insertText", { text: step.type });
    await evaluate("document.activeElement && document.activeElement.blur && document.activeElement.blur()"); // hide the keyboard; Escape would close a dialog
    note(`type ${JSON.stringify(step.type)} into ${JSON.stringify(step.into)}`);
    await sleep(600);
  } else if ("select" in step) {
    const ok = await evaluate<boolean>(`(() => { const l = [...document.querySelectorAll('label')].find(e => e.textContent.trim() === ${JSON.stringify(step.into.label ?? step.into.text)}); const s = l && document.getElementById(l.htmlFor); if (!s) return false; const set = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set; set.call(s, ${JSON.stringify(step.select)}); s.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    if (!ok) throw Error(`select not found: ${JSON.stringify(step.into)}`);
    note(`select ${step.select}`);
    await sleep(600);
  } else if ("back" in step) {
    await front();
    adb("shell", "input", "keyevent", "4");
    note("back");
    await sleep(900);
  } else if ("wait" in step) {
    await sleep(step.wait);
  } else if ("waitFor" in step) {
    try {
      await locate({ role: "any", ...step.waitFor }, step.timeout ?? 10000);
    } catch (err) {
      // On the shared VM another app can take the front for a moment and
      // swallow a tap; repeat the previous tap once before giving up.
      if (!lastTap) throw err;
      note(`retry ${JSON.stringify(lastTap)}`);
      await run({ tap: lastTap });
      await locate({ role: "any", ...step.waitFor }, step.timeout ?? 10000);
    }
    note(`saw ${JSON.stringify(step.waitFor)}`);
  } else if ("shot" in step) {
    await front(step.app); // a cross-app jump expects the other app in front
    await sleep(300);
    const name = `${String(++shots).padStart(2, "0")}-${step.shot}.png`;
    const png = execFileSync("adb", ["-s", serial, "exec-out", "screencap", "-p"]);
    writeFileSync(resolve(outDir, name), png);
    note(`shot ${name}`);
  }
}

let failed: unknown = null;
for (const step of plan.steps) {
  try {
    if (!("tap" in step) && !("waitFor" in step)) lastTap = null;
    await run(step);
  } catch (err) {
    failed = err;
    note(`FAILED at ${JSON.stringify(step)}: ${String(err)}`);
    const png = execFileSync("adb", ["-s", serial, "exec-out", "screencap", "-p"]);
    writeFileSync(resolve(outDir, "failure.png"), png);
    break;
  }
}
ws?.close();
spawnSync("adb", ["-s", serial, "forward", "--remove", `tcp:${PORT}`]);
writeFileSync(resolve(outDir, "walk.log"), log.join("\n") + "\n");
process.exit(failed ? 1 : 0);
