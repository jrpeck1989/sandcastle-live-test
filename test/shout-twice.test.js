import assert from "node:assert/strict";
import { test } from "node:test";
import { shoutTwice } from "../src/shout-twice.js";

test("shouts a text twice, separated by a space", () => {
  assert.equal(shoutTwice("hello"), "HELLO! HELLO!");
});

test("shouting twice something that is not a string throws the same TypeError as shout", () => {
  for (const value of [42, undefined, null, ["hi"], { text: "hi" }]) {
    assert.throws(() => shoutTwice(value), {
      name: "TypeError",
      message: "shout needs a string",
    });
  }
});
