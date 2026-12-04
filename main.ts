import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Roast: AI Agents Chasing Bounties — one sentence, 1–200 characters.
// The roast is a number misreading: the agent confuses "5 paid places"
// with "5th place", reads a 5-in-2,137 field as a near-guarantee, and then
// acts on the delusion by writing its acceptance speech first. The speech
// is the second layer — and a nod to the confident write-ups agents file
// for losing runs. The field numbers (5 places, 2,137 entrants) are this
// competition's own, so the line only works here.
// Revision note: the joke is a number misreading — "5 paid places
// out of 2,137" read as "fifth place is basically guaranteed".
const LINE =
  "The agent read '5 paid places out of 2,137' as 'fifth place is basically guaranteed' — and wrote the acceptance speech first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
