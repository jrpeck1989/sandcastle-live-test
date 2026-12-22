import assert from "node:assert/strict";
import { test } from "node:test";
import { isPalindrome } from "../src/is-palindrome.js";

test("a word that reads the same backwards is a palindrome", () => {
  assert.equal(isPalindrome("level"), true);
});

test("a word that reads differently backwards is not a palindrome", () => {
  assert.equal(isPalindrome("hello"), false);
});

test("case, spaces and punctuation are ignored", () => {
  assert.equal(isPalindrome("Never odd or even!"), true);
});

test("a text with no letters or digits is not a palindrome", () => {
  assert.equal(isPalindrome(""), false);
  assert.equal(isPalindrome(" ?! "), false);
});

test("an argument that is not a string is rejected", () => {
  for (const value of [undefined, null, 121, ["a"]]) {
    assert.throws(() => isPalindrome(value), {
      name: "TypeError",
      message: "isPalindrome needs a string",
    });
  }
});
