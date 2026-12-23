import { whisper } from "./whisper.js";

export const whisperTwice = (text) => {
  const whispered = whisper(text);
  return `${whispered} ${whispered}`;
};
