import test from "node:test";
import assert from "node:assert/strict";
import { api, bridgeURL, parseOffice } from "./src/bridge.mjs";

const lead = {
  id: "lead",
  name: "Pi",
  state: "working",
  task: "Build",
  progress: null,
};
const mini = { ...lead, id: "mini", parentId: "lead", progress: 0 };

test("rosters keep seat order even with children first and omitted notes", () => {
  const other = { ...lead, id: "other", managed: true, history: [] };
  const agents = Object.freeze([mini, other, lead]);
  assert.deepEqual(parseOffice({ agents }), {
    roster: [other, lead, mini],
    notes: [],
  });
});

test("reject duplicate IDs, missing managers, and nested minis", () => {
  for (const agents of [
    [lead, lead],
    [mini],
    [lead, mini, { ...mini, id: "nested", parentId: "mini" }],
  ])
    assert.throws(() => parseOffice({ agents }), /Unexpected bridge response/);
});

test("invalid snapshots fail before reaching chat, bubbles or the monitor", () => {
  for (const fields of [
    { state: "help", question: "Continue?" },
    { progress: 101 },
    { terminal: { exitCode: "no" } },
    { conversation: {} },
    { conversation: [{ prompt: "Hi" }] },
    { managed: true, history: [null] },
    { outing: { id: "1", kind: "unknown" } },
  ]) {
    const agents = [lead, { ...mini, ...fields }];
    assert.throws(() => parseOffice({ agents }), /Unexpected bridge response/);
  }
  const agent = {
    ...lead,
    state: "help",
    question: "Continue?",
    requestId: "ask",
    terminal: { exitCode: 0, output: "OK" },
    messages: true,
    conversation: [{ messageId: "1", prompt: "Hi" }],
  };
  assert.deepEqual(parseOffice({ agents: [agent] }).roster, [agent]);
});

test("remote connection URLs allow HTTPS or loopback without embedded secrets", () => {
  assert.equal(
    bridgeURL("https://office.test/sub/"),
    "https://office.test/sub",
  );
  assert.equal(bridgeURL("http://127.0.0.1:8765"), "http://127.0.0.1:8765");
  for (const url of [
    "http://office.test",
    "https://user:pw@office.test",
    "https://office.test/?key=secret",
    "https://office.test/#secret",
  ])
    assert.throws(() => bridgeURL(url), /HTTPS or a loopback URL/);
});

test("local and remote requests keep separate credentials and response shapes", async () => {
  const original = globalThis.fetch;
  const url = "https://office.test";
  try {
    globalThis.fetch = async (target, options) => {
      assert.equal(options.credentials, "omit");
      assert.equal(options.redirect, "error");
      if (target === url + "/agents") {
        assert.equal(options.headers["X-Pipshift"], "local");
        assert.equal(options.headers.Authorization, undefined);
        return Response.json({ agents: [lead] });
      }
      assert.equal(options.headers.Authorization, "Bearer sample");
      assert.equal(options.headers["X-Pipshift"], undefined);
      assert.deepEqual(JSON.parse(options.body), { id: "lead" });
      return Response.json({ ok: true });
    };
    const result = await api({ url, local: true }, "agents");
    assert.deepEqual(result.roster, [lead]);
    const reply = await api({ url, token: "sample" }, "reply", { id: "lead" });
    assert.deepEqual(reply, { ok: true });
  } finally {
    globalThis.fetch = original;
  }
});
