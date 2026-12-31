import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const modules = JSON.parse(readFileSync(new URL("../src/features/javascript/curriculum.json", import.meta.url), "utf8"));

test("curriculum modules contain unique, stable topic IDs", () => {
  const ids = new Set();
  for (const unit of modules) {
    assert.ok(unit.title && unit.topics.length);
    for (const { id, title } of unit.topics) {
      assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(title.trim());
      assert.ok(!ids.has(id), id);
      ids.add(id);
    }
  }
  for (const id of ["variables-and-values", "closures", "execution-context"]) {
    assert.ok(ids.has(id), id);
  }
});
