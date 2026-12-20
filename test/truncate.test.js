import assert from "node:assert/strict";
import { test } from "node:test";
import { truncate } from "../src/truncate.js";

test("returns a text of max characters or fewer unchanged", () => {
  assert.equal(truncate("hello", 5), "hello");
});

test("cuts a longer text so the result, ending in …, is exactly max characters", () => {
  assert.equal(truncate("hello world", 6), "hello…");
});

test("throws a TypeError when text is not a string", () => {
  for (const value of [12345, null, undefined, ["a", "b", "c"], { length: 1 }]) {
    assert.throws(() => truncate(value, 2), {
      name: "TypeError",
      message: "truncate needs a string",
    });
  }
});
