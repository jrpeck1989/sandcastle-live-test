import assert from "node:assert/strict";
import { test } from "node:test";
import { countWords } from "../src/count-words.js";

test("counts words separated by single spaces", () => {
  assert.equal(countWords("one two three"), 3);
});

test("extra spaces at the start, end and between words do not change the count", () => {
  assert.equal(countWords("  one   two three  "), 3);
});

test("an empty string has no words", () => {
  assert.equal(countWords(""), 0);
});
