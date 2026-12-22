export const shout = (text) => {
  if (typeof text !== "string") {
    throw new TypeError("shout needs a string");
  }
  return `${text.toUpperCase()}!`;
};
