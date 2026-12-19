// Builds the static WebView bundle: Vite (React + @osdk/react) into dist/,
// the pinned Awai UI assets, and a SHA-256 manifest of every shipped file.
// Shared verbatim by app-hozon, app-fairu and app-shashin; package.json
// "awai" says the app ID and, when the bundle joins an existing static
// artifact (app-hozon's sync / vault screen), where it goes.
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { build } from "vite";

const app = resolve(import.meta.dirname, "..");
const pkg = JSON.parse(await readFile(resolve(app, "package.json"), "utf8")) as { name: string; version: string; awai: { appId: string; dist?: string } };
const out = resolve(app, process.env.AWAI_DIST_DIR ?? pkg.awai.dist ?? "dist");
const SAFE = /^(?:[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/;
const sha = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");

await build({ configFile: resolve(app, "vite.config.ts"), logLevel: "warn", build: { outDir: out } });

// Copy the @awai/ui React adapter and its stylesheet into the WebView bundle.
const pinFile = resolve(app, "vendor/AWAI-UI-PINS.json");
const pins = existsSync(pinFile) ? (JSON.parse(await readFile(pinFile, "utf8")) as { files: Record<string, string> }) : { files: {} };
for (const [name, expected] of Object.entries(pins.files)) {
  if (!SAFE.test(name)) throw Error(`unsafe Awai UI asset path: ${name}`);
  const bytes = await readFile(resolve(app, "vendor/awai-ui", name));
  if (sha(bytes) !== expected) throw Error(`Awai UI pin drift: ${name}`);
  const target = resolve(out, "awai-ui", name);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, bytes);
}

const files: Record<string, string> = {};
for (const entry of await readdir(out, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const name = relative(out, resolve(entry.parentPath, entry.name)).replaceAll("\\", "/");
  if (name === "release.json") continue;
  if (!SAFE.test(name)) throw Error(`unsafe static path: ${name}`);
  files[name] = sha(await readFile(resolve(out, name)));
}
// Joining an existing artifact keeps its identity and adds every file to its manifest.
const releasePath = resolve(out, "release.json");
const base = existsSync(releasePath) && pkg.awai.dist ? (JSON.parse(await readFile(releasePath, "utf8")) as Record<string, unknown>) : { schema: "awai.app.artifact.v1", id: pkg.awai.appId, version: pkg.version, runtime: "tauri-v3" };
await writeFile(releasePath, JSON.stringify({ ...base, ontology: "on-device", egress: "off", files: Object.fromEntries(Object.entries(files).sort()) }, null, 2) + "\n");
console.log(`${pkg.awai.appId}: ${Object.keys(files).length} files in ${relative(app, out)}/`);
