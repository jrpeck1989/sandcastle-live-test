export function truncate(text, max) {
  if (typeof text !== "string") throw new TypeError("truncate needs a string");
  if (text.length <= max) return text;
  return text.slice(0, max - 1) + "…";
}
