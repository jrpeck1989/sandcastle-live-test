export const ask = (text) => {
  if (typeof text !== "string") {
    throw new TypeError("ask needs a string");
  }
  return `${text}?`;
};
