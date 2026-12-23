export const whisper = (text) => {
  if (typeof text !== "string") {
    throw new TypeError("whisper needs a string");
  }
  return `${text.toLowerCase()}...`;
};
