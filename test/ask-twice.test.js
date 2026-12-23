import assert from "node:assert/strict";
import { test } from "node:test";
import { askTwice } from "../src/ask-twice.js";

test("asks a text twice, separated by a space", () => {
  assert.equal(askTwice("Hello"), "Hello? Hello?");
});

test("asking twice something that is not a string throws the same TypeError as ask", () => {
  for (const value of [42, undefined, null, ["hi"], { text: "hi" }]) {
    assert.throws(() => askTwice(value), {
      name: "TypeError",
      message: "ask needs a string",
    });
  }
});
