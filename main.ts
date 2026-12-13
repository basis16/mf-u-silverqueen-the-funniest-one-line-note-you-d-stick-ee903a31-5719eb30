import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Morning, love: you're capable, you're cute, and yes, that toothpaste on your chin is showing. Coffee's ready.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
