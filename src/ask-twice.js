import { ask } from "./ask.js";

export const askTwice = (text) => {
  const asked = ask(text);
  return `${asked} ${asked}`;
};
