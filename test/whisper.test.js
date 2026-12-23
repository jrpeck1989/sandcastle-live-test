import assert from "node:assert/strict";
import { test } from "node:test";
import { whisper } from "../src/whisper.js";

test("whispers a text in lower case with an ellipsis", () => {
  assert.equal(whisper("HELLO"), "hello...");
});

test("whispering an empty text gives just an ellipsis", () => {
  assert.equal(whisper(""), "...");
});

test("whispering something that is not a string throws a TypeError", () => {
  for (const value of [42, undefined, null, ["hi"], { text: "hi" }]) {
    assert.throws(() => whisper(value), {
      name: "TypeError",
      message: "whisper needs a string",
    });
  }
});
