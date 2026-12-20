import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify } from "../src/slugify.js";

test("turns a title into a lower-case hyphenated slug", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("collapses each run of other characters into one hyphen with none at the ends", () => {
  assert.equal(slugify("  Hi,  there! "), "hi-there");
});

test("returns an empty string for an empty title", () => {
  assert.equal(slugify(""), "");
});

test("throws a TypeError for an argument that is not a string", () => {
  for (const value of [null, undefined, 123, true, {}, [], new String("hi")]) {
    assert.throws(() => slugify(value), {
      name: "TypeError",
      message: "slugify needs a string",
    });
  }
});
