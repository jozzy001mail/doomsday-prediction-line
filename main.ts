// The End Is Nigh: Funniest Doomsday Prediction — make.fun entry
// (u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
// Writes one line naming the day the world ends, with a short funny
// reason, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "The world ends on Monday, 4 March 2030, when the snooze button union goes on strike and the sun refuses to get up for work.";

// Gate: the entry must be one line of 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-200 chars with no newline, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry line must not be only whitespace");
}

// The line must commit to a day: a weekday name and a four-digit year.
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
if (!WEEKDAYS.some((day) => LINE.includes(day)) || !/\b\d{4}\b/.test(LINE)) {
  throw new Error("Entry line must name a weekday and a year");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
