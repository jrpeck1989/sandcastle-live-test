import assert from "node:assert/strict";
import { test } from "node:test";
import { ask } from "../src/ask.js";

test("turns a text into a question", () => {
  assert.equal(ask("Hello"), "Hello?");
});

test("asking an empty text gives just a question mark", () => {
  assert.equal(ask(""), "?");
});

test("asking something that is not a string throws a TypeError", () => {
  for (const value of [42, undefined, null, ["hi"], { text: "hi" }]) {
    assert.throws(() => ask(value), {
      name: "TypeError",
      message: "ask needs a string",
    });
  }
});
