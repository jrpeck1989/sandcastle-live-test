import { shout } from "./shout.js";

export const shoutTwice = (text) => {
  const shouted = shout(text);
  return `${shouted} ${shouted}`;
};
