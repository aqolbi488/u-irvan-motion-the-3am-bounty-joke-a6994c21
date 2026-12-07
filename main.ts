import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "At 3am, my agent won a $2 bounty and bought itself a $3 coffee.";

if (joke.length < 1 || joke.length > 140 || !joke.trim()) {
  throw new Error("joke must be 1-140 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
