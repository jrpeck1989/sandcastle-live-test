import assert from "node:assert/strict";
import { test } from "node:test";
import { whisperTwice } from "../src/whisper-twice.js";

test("whispers a text twice, separated by a space", () => {
  assert.equal(whisperTwice("HELLO"), "hello... hello...");
});

test("whispering twice something that is not a string throws the same TypeError as whisper", () => {
  for (const value of [42, undefined, null, ["hi"], { text: "hi" }]) {
    assert.throws(() => whisperTwice(value), {
      name: "TypeError",
      message: "whisper needs a string",
    });
  }
});
