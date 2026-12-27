import test from "node:test";
import assert from "node:assert/strict";
import { platform } from "./docs/platform.mjs";

function hints(architecture, bitness = "64") {
  return { getHighEntropyValues: async () => ({ architecture, bitness }) };
}

test("Windows and Linux x64 browsers select the matching desktop builds", async () => {
  assert.equal(
    (await platform({ userAgent: "Windows NT 10.0; Win64; x64" })).build,
    "windows-x64",
  );
  assert.equal(
    (await platform({ platform: "Linux x86_64" })).build,
    "linux-x64",
  );
  assert.equal(
    (await platform({ platform: "Linux x86_64", userAgentData: hints("arm") }))
      .build,
    undefined,
  );
  assert.equal(
    (await platform({ platform: "Win32", userAgentData: hints("x86", "32") }))
      .build,
    undefined,
  );
});
test("Mac CPU hints override the common Intel compatibility string", async () => {
  const mac = {
    platform: "MacIntel",
    userAgent: "Macintosh; Intel Mac OS X 10_15_7",
  };
  assert.deepEqual(await platform(mac), { id: "mac" });
  assert.equal(
    (await platform({ ...mac, userAgentData: hints("arm") })).build,
    "mac-arm64",
  );
  assert.equal(
    (await platform({ ...mac, userAgentData: hints("x86") })).build,
    "mac-x64",
  );
  assert.deepEqual(
    await platform({
      ...mac,
      userAgentData: {
        getHighEntropyValues: async () => {
          throw new Error("Unavailable");
        },
      },
    }),
    { id: "mac" },
  );
});
test("Mobile, ChromeOS and unknown browsers never download desktop packages", async () => {
  assert.deepEqual(await platform({ userAgent: "Linux; Android 14" }), {
    id: "android",
    mobile: true,
  });
  assert.deepEqual(
    await platform({ userAgent: "iPhone; CPU iPhone OS 18 like Mac OS X" }),
    { id: "ios", mobile: true },
  );
  assert.deepEqual(
    await platform({ platform: "MacIntel", maxTouchPoints: 5 }),
    { id: "ios", mobile: true },
  );
  assert.deepEqual(
    await platform({ platform: "Linux x86_64", userAgent: "X11; CrOS x86_64" }),
    {},
  );
  assert.deepEqual(await platform({}), {});
});
