import assert from "node:assert/strict";
import { test } from "node:test";
import { ordinal } from "../src/ordinal.js";

test("adds st, nd, rd and th to 1 through 4", () => {
  assert.equal(ordinal(1), "1st");
  assert.equal(ordinal(2), "2nd");
  assert.equal(ordinal(3), "3rd");
  assert.equal(ordinal(4), "4th");
});

test("numbers ending in 11, 12 or 13 use th", () => {
  assert.equal(ordinal(11), "11th");
  assert.equal(ordinal(12), "12th");
  assert.equal(ordinal(13), "13th");
  assert.equal(ordinal(111), "111th");
  assert.equal(ordinal(212), "212th");
  assert.equal(ordinal(1013), "1013th");
});

test("negative numbers keep their sign", () => {
  assert.equal(ordinal(-21), "-21st");
  assert.equal(ordinal(-112), "-112th");
  assert.equal(ordinal(-3), "-3rd");
});

test("non-whole numbers throw a TypeError naming the value", () => {
  const cases = [
    [1.5, "1.5"],
    [NaN, "NaN"],
    [Infinity, "Infinity"],
    ["5", "'5'"],
    [null, "null"],
    [undefined, "undefined"],
    [true, "true"],
    [Symbol("x"), "Symbol(x)"],
    [{ a: 1 }, "{ a: 1 }"],
    [[1], "[ 1 ]"],
    [Object.create(null), "[Object: null prototype] {}"],
  ];
  for (const [value, readable] of cases) {
    assert.throws(() => ordinal(value), {
      name: "TypeError",
      message: `Not a whole number: ${readable}`,
    });
  }
});

test("BigInt whole numbers are accepted", () => {
  assert.equal(ordinal(21n), "21st");
  assert.equal(ordinal(-113n), "-113th");
  assert.equal(ordinal(12345678901234567892n), "12345678901234567892nd");
});

test("very large numbers are written out in full digits", () => {
  assert.equal(ordinal(1e21), "1000000000000000000000th");
  assert.equal(ordinal(-1e21), "-1000000000000000000000th");
});
