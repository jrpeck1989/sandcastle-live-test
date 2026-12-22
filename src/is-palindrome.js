export const isPalindrome = (text) => {
  if (typeof text !== "string") {
    throw new TypeError("isPalindrome needs a string");
  }
  const chars = [...text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")];
  if (chars.length === 0) return false;
  return chars.join("") === chars.reverse().join("");
};
