import { inspect } from "node:util";

const SUFFIXES = { 1: "st", 2: "nd", 3: "rd" };

export const ordinal = (n) => {
  if (!Number.isInteger(n) && typeof n !== "bigint") {
    throw new TypeError(`Not a whole number: ${inspect(n)}`);
  }
  const text = BigInt(n).toString();
  const lastTwo = Number(text.replace("-", "").slice(-2));
  const suffix = lastTwo >= 11 && lastTwo <= 13 ? "th" : (SUFFIXES[lastTwo % 10] ?? "th");
  return `${text}${suffix}`;
};
