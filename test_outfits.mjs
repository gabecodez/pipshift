import test from "node:test";
import assert from "node:assert/strict";
import { setOffice, look, wear, outfit } from "./src/outfits.mjs";
test("looks persist per agent and office, including minis, and reject unknown items", () => {
  const data = new Map();
  globalThis.localStorage = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value),
  };
  try {
    const a = { id: "main", name: "Pi" };
    const mini = { id: "mini", name: "Pi", parentId: a.id };
    setOffice("demo");
    assert(wear(a, { outfit: "Hoodie", hat: "Crown", accessory: "unknown" }));
    assert.equal(look(a).accessory, "None");
    assert.deepEqual(look(mini), outfit());
    setOffice("other");
    assert.deepEqual(look(a), outfit());
    setOffice("demo");
    assert.equal(look(a).hat, "Crown");
  } finally {
    delete globalThis.localStorage;
  }
});
