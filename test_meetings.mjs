import test from "node:test";
import assert from "node:assert/strict";
import { meetingGroups, miniVisits, walksToMeeting } from "./src/meetings.mjs";

function walkers(team) {
  return meetingGroups(team).map((group, i) => walksToMeeting(team, group, i));
}

test("the speaker visits the listener and mutual requests send one visitor", () => {
  const first = { id: 0 },
    second = { id: 1, talkingTo: 0 };
  assert.deepEqual(walkers([first, second]), [false, true]);
  assert.deepEqual(walkers([{ ...first, talkingTo: 1 }, second]), [
    true,
    false,
  ]);
  assert.deepEqual(
    walkers([
      { id: 0, meeting: "A" },
      { id: 1, meeting: "A" },
    ]),
    [true, false],
  );
});

test("overlapping named and direct invitations share a stable seat order", () => {
  const team = [
    { id: "host", meeting: "review" },
    { id: "guest", talkingTo: "speaker" },
    { id: "speaker", meeting: "review" },
    { id: "other", talkingTo: "missing" },
    { id: "finished", meeting: "review", state: "done" },
  ];
  const groups = meetingGroups(team);
  assert.deepEqual(groups, [[0, 1, 2], [0, 1, 2], [0, 1, 2], [3], [4]]);
  assert.deepEqual(walkers(team), [true, true, true, false, false]);
});

test("separate meetings stay apart when the person linking them finishes", () => {
  const team = [
    { id: "a", meeting: "A" },
    { id: "b", meeting: "B" },
    { id: "c", meeting: "A", talkingTo: "b", state: "done" },
    { id: "d", meeting: "B" },
    { id: "e", meeting: "A" },
  ];
  assert.deepEqual(meetingGroups(team), [[0, 4], [1, 3], [2], [1, 3], [0, 4]]);
});

test("mini conversations choose a single visitor on either side of the office", () => {
  const lead = {id:"a"}, other = {id:"b"};
  const left = {id:"l",parentId:"a"}, right = {id:"r",parentId:"b"};
  for (const [from, to, visitor, host] of [
    ["l","a","l","a"], ["b","l","l","b"], ["l","r","l","r"], ["r","l","r","l"],
  ]) {
    const team = [lead,other,left,right].map(a => a.id === from ? {...a, talkingTo:to} : a);
    assert.deepEqual([...miniVisits(team)], [[visitor, host]]);
    assert.deepEqual([...miniVisits(team.reverse())], [[visitor, host]]);
  }
});
