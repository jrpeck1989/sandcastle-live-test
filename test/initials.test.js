import assert from "node:assert/strict";
import { test } from "node:test";
import { initials } from "../src/initials.js";

test("returns the initials of a two-word name", () => {
  assert.equal(initials("Ada Lovelace"), "AL");
});

test("upper-cases the initials of a lower-case name", () => {
  assert.equal(initials("grace brewster hopper"), "GBH");
});

test("ignores extra spaces at the start, at the end and between words", () => {
  assert.equal(initials("  Ada   Lovelace  "), "AL");
});

test("returns an empty string for an empty name", () => {
  assert.equal(initials(""), "");
});
