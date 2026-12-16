// Awai-side CI (run on gad, not GitHub Actions): OSDK check, typecheck,
// screen tests and the static bundle. When the repository also ships an
// existing static screen under tauri/ (app-hozon's sync / vault UI), it is
// built and tested first so the OSDK bundle joins a complete artifact.
// Shared verbatim by app-hozon, app-fairu and app-shashin.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const app = resolve(import.meta.dirname, "..");
const pnpm = process.env.PNPM?.split(" ") ?? ["pnpm"];
const results: Array<{ step: string; ok: boolean; seconds: number }> = [];

function step(name: string, cwd: string, cmd: string[]): void {
  const started = Date.now();
  console.log(`\n▶ ${name}`);
  const r = spawnSync(cmd[0], cmd.slice(1), { cwd, stdio: "inherit", env: { ...process.env, CI: "1" } });
  const ok = r.status === 0;
  results.push({ step: name, ok, seconds: Math.round((Date.now() - started) / 1000) });
  if (!ok) finish(1);
}

function finish(code: number): never {
  console.log("\nAwai CI summary");
  for (const r of results) console.log(`${r.ok ? "✔" : "✘"} ${r.step} (${r.seconds}s)`);
  process.exit(code);
}

const vault = resolve(app, "tauri");
if (existsSync(resolve(vault, "package.json"))) {
  const ui = resolve(vault, "vendor/platform/awai-ui");
  step("vault: install", vault, [...pnpm, "install", "--no-lockfile", "--ignore-workspace"]);
  step("vault: platform pins", vault, [process.execPath, "scripts/check-platform.mjs"]);
  step("vault: Awai UI install", ui, [...pnpm, "install", "--no-lockfile", "--ignore-workspace"]);
  step("vault: Awai UI build", ui, [...pnpm, "run", "build"]);
  step("vault: build", vault, [...pnpm, "run", "build"]);
  step("vault: tests", vault, [...pnpm, "test"]);
}
step("install", app, [...pnpm, "install", "--frozen-lockfile"]);
step("OSDK build", app, [...pnpm, "run", "build:osdk"]);
step("OSDK check", app, [...pnpm, "run", "test:osdk"]);
step("typecheck + screen tests", app, [...pnpm, "test"]);
step("static bundle", app, [...pnpm, "run", "build"]);
finish(0);
