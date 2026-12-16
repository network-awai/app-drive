import { FIXED_NOW, FIXTURE_STEPS } from "./fixtures.mts";
import { createDomainOsdkRuntime } from "./runtime.mts";
import { getSchemaSummary } from "./schema-summary.mts";

const cmd = process.argv[2] ?? "inspect";

if (cmd === "inspect" || cmd === "summary") {
  console.log(JSON.stringify({ ok: true, command: cmd, schema: getSchemaSummary() }, null, 2));
} else if (cmd === "validate") {
  // Dry-run every synthetic fixture step: VALIDATE_ONLY first, then execute so later steps can resolve references.
  const runtime = createDomainOsdkRuntime({ now: () => FIXED_NOW });
  const dryRuns = [];
  for (const [action, params] of FIXTURE_STEPS) {
    const result = runtime.submit(action, params);
    if (!result.ok) {
      console.error(JSON.stringify({ ok: false, action, reason: result.reason }, null, 2));
      process.exit(1);
    }
    dryRuns.push({ action, primaryKey: result.receipt?.primaryKeyValue, validationDigest: result.receipt?.validationDigest });
  }
  console.log(JSON.stringify({ ok: true, command: "validate", steps: dryRuns.length, dryRuns }, null, 2));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
