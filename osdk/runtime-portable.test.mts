// The runtime must run in the app's WebView: no Node-only imports, a
// platform-free SHA-256 equal to node:crypto, and a lossless record round trip.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { FIXED_NOW, seedFixture } from "./fixtures.mts";
import { createDomainOsdkRuntime } from "./runtime.mts";
import { sha256Hex } from "./sha256.mts";

describe("portable runtime", () => {
  it("imports nothing from node:", () => {
    for (const name of ["runtime.mts", "sha256.mts", "consent.mts", "rules.mts", "query-types.mts", "domain.mts", "constants.mts", "enums.mts"]) {
      const source = readFileSync(join(import.meta.dirname, name), "utf8");
      assert.doesNotMatch(source, /from\s+["']node:/, name);
    }
  });

  it("hashes like node:crypto", () => {
    for (const text of ["", "abc", "日本語のテキスト", "x".repeat(55), "y".repeat(56), "z".repeat(64), "w".repeat(1000)]) {
      assert.equal(sha256Hex(text), createHash("sha256").update(text, "utf8").digest("hex"));
    }
  });

  it("restores exported records", () => {
    const first = seedFixture(createDomainOsdkRuntime({ now: () => FIXED_NOW }));
    const saved = JSON.parse(JSON.stringify(first.exportRecords()));
    const second = createDomainOsdkRuntime({ now: () => FIXED_NOW, initialRecords: saved });
    assert.deepEqual(second.exportRecords(), first.exportRecords());
  });

  it("skips unknown object types and records without a primary key", () => {
    const runtime = createDomainOsdkRuntime({ initialRecords: { NotAType: [{ id: "x" }], [Object.keys(createDomainOsdkRuntime().exportRecords())[0]]: [{ nope: 1 }] } });
    assert.ok(Object.values(runtime.exportRecords()).every((records) => records.length === 0));
  });
});
