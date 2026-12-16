// One test per Function (query type), on synthetic fixtures.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { REPO_FULL_NAME } from "./constants.mts";
import { QUERIES } from "./domain.mts";
import { ALICE, BOB, FIXED_NOW, ME, seedFixture } from "./fixtures.mts";
import { createDomainOsdkRuntime, type DomainOsdkRuntime } from "./runtime.mts";

const fresh = () => seedFixture(createDomainOsdkRuntime({ now: () => FIXED_NOW }));
const ids = (rt: DomainOsdkRuntime, query: string, params: Record<string, unknown> = {}, key = "fileId") => {
  const r = rt.query(query, params);
  assert.equal(r.ok, true, r.reason);
  return (r.value ?? []).map((row) => row[key]);
};

const QUERY_TESTS: Record<string, () => void> = {
  filesInFolder: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "filesInFolder", { folderId: "fld-docs" }), ["fil-notes", "fil-plan"]);
    rt.submit("trash-file", { fileId: "fil-notes", lifecycleState: "trashed" });
    assert.deepEqual(ids(rt, "filesInFolder", { folderId: "fld-docs" }), ["fil-plan"]);
    assert.equal(rt.query("filesInFolder", {}).ok, false);
  },
  subfolders: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "subfolders", { folderId: "fld-root" }, "folderId"), ["fld-docs"]);
  },
  sharedWithMe: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "sharedWithMe", { personId: ME }), ["fil-draft", "fil-budget"], "through Alice's shared folder");
    assert.deepEqual(ids(rt, "sharedWithMe", { personId: BOB }), ["fil-plan"]);
    rt.submit("unshare", { permissionId: "perm-plan-bob", permissionState: "revoked" });
    assert.deepEqual(ids(rt, "sharedWithMe", { personId: BOB }), []);
    assert.deepEqual(ids(rt, "sharedWithMe", { personId: ALICE }), []);
  },
  recentFiles: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "recentFiles", { limit: 3 }), ["fil-plan", "fil-notes", "fil-draft"]);
    rt.submit("view-file", { fileId: "fil-photo", lastViewedAt: FIXED_NOW });
    assert.deepEqual(ids(rt, "recentFiles", { limit: 1 }), ["fil-photo"]);
  },
  starredFiles: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "starredFiles"), []);
    rt.submit("star-file", { fileId: "fil-photo", isStarred: true });
    assert.deepEqual(ids(rt, "starredFiles"), ["fil-photo"]);
  },
  trashedFiles: () => {
    const rt = fresh();
    rt.submit("trash-file", { fileId: "fil-photo", lifecycleState: "trashed", trashedAt: "2026-12-14T00:00:00.000Z" });
    rt.submit("trash-file", { fileId: "fil-notes", lifecycleState: "trashed", trashedAt: "2026-12-15T00:00:00.000Z" });
    assert.deepEqual(ids(rt, "trashedFiles"), ["fil-notes", "fil-photo"]);
  },
  searchFiles: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "searchFiles", { nameContains: "NOTES" }), ["fil-notes"]);
    assert.deepEqual(ids(rt, "searchFiles", { mimeTypePrefix: "text/" }), ["fil-draft", "fil-notes"]);
    assert.deepEqual(ids(rt, "searchFiles", { nameContains: "plan", mimeTypePrefix: "image/" }), []);
    assert.equal(ids(rt, "searchFiles").length, 5);
  },
  fileRevisions: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "fileRevisions", { fileId: "fil-plan" }, "revisionId"), ["rev-plan-2", "rev-plan-1"]);
  },
  openComments: () => {
    const rt = fresh();
    assert.deepEqual(ids(rt, "openComments", { fileId: "fil-plan" }, "commentId"), ["com-plan-1", "com-plan-2"]);
    rt.submit("resolve-comment", { commentId: "com-plan-1", commentState: "resolved" });
    assert.deepEqual(ids(rt, "openComments", { fileId: "fil-plan" }, "commentId"), ["com-plan-2"]);
  },
};

describe(`${REPO_FULL_NAME} query types (Functions)`, () => {
  it("has a test for every Function", () => {
    assert.deepEqual(Object.keys(QUERY_TESTS).sort(), QUERIES.map((q) => q.apiName).sort());
  });
  for (const [name, test] of Object.entries(QUERY_TESTS)) it(name, test);
});
