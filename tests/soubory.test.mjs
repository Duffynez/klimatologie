import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buildFileSizes, serializeFileSizes, sizesFile } from "../scripts/build-file-sizes.mjs";

test("the listed file sizes match the published files", () => {
  assert.equal(readFileSync(sizesFile, "utf8"), serializeFileSizes(buildFileSizes()), "Spusťte: node scripts/build-file-sizes.mjs");
});
