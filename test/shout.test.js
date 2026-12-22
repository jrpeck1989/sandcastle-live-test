import assert from "node:assert/strict";
import { test } from "node:test";
import { shout } from "../src/shout.js";

test("shouts a text in upper case with an exclamation mark", () => {
  assert.equal(shout("hello"), "HELLO!");
});

test("shouting an empty text gives just an exclamation mark", () => {
  assert.equal(shout(""), "!");
});

test("shouting something that is not a string throws a TypeError", () => {
  for (const value of [42, undefined, null, ["hi"], { text: "hi" }]) {
    assert.throws(() => shout(value), {
      name: "TypeError",
      message: "shout needs a string",
    });
  }
});
