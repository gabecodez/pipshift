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

test("the latest agent choice is restored when a saved override is released", () => {
  const storage = new Map();
  globalThis.localStorage = {
    getItem: (k) => storage.get(k),
    setItem: (k, v) => storage.set(k, v),
    removeItem: (k) => storage.delete(k),
  };
  try {
    setOffice("live");
    const a = {
      id: "abc",
      name: "Claude Code",
      look: { outfit: "Cardigan", hat: "Crown" },
    };
    assert.equal(look(a).outfit, "Cardigan");
    assert.equal(look(a), look(a));
    assert(wear(a, { outfit: "Overalls" }));
    a.look = { hat: "Ribbon", outfit: "Hoodie", color: "INVALID" };
    assert.equal(look(a).outfit, "Overalls");
    assert(wear(a, null));
    assert.deepEqual(look(a), outfit({ hat: "Ribbon", outfit: "Hoodie" }));
    assert.equal(storage.size, 0);
  } finally {
    delete globalThis.localStorage;
  }
});
