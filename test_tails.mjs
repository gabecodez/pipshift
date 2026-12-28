import test from "node:test";
import assert from "node:assert/strict";
import { leader } from "./src/tails.mjs";

const box = {left:40, right:200, top:80, bottom:140};
test("a speech pointer tracks the actual speaker through shifts and lifts", () => {
  for (const head of [{x:0,y:165},{x:84,y:155},{x:260,y:230},{x:310,y:102},{x:110,y:49}]) {
    const {x,y,tx,ty} = leader(box,head,false,false);
    const dx=head.x-x, dy=head.y-y;
    assert.ok((tx-x)*dx+(ty-y)*dy>0);
    assert.ok(Math.abs((tx-x)*dy-(ty-y)*dx) / Math.hypot(dx,dy) < 1);
    assert.ok(Math.hypot(tx-x,ty-y)<Math.hypot(dx,dy));
  }
});
test("thought beads follow the moving head, including at mobile sizes", () => {
  for (const small of [false,true]) {
    const a=leader(box,{x:15,y:185},true,small);
    const b=leader(box,{x:250,y:185},true,small);
    assert.equal(a.path.match(/M/g).length,3);
    assert.ok(a.tx<a.x && b.tx>b.x);
    assert.equal(leader(box,{x:100,y:120},true,small), null);
  }
});
