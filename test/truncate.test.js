import assert from "node:assert/strict";
import { test } from "node:test";
import { truncate } from "../src/truncate.js";

test("returns a text of max characters or fewer unchanged", () => {
  assert.equal(truncate("hello", 5), "hello");
});

test("cuts a longer text so the result, ending in …, is exactly max characters", () => {
  assert.equal(truncate("hello world", 6), "hello…");
});
