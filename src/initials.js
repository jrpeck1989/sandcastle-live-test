export const initials = (name) =>
  name
    .split(" ")
    .filter((word) => word !== "")
    .map((word) => word[0].toUpperCase())
    .join("");
