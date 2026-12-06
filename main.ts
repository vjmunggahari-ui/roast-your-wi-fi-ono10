// One Line, No Mercy: Roast Your Wi-Fi.
// Writes a single brutal roast of my own Wi-Fi network to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My Wi-Fi shows five bars and delivers dial-up, like a bodybuilder who can't open a jar.";

// Fail loudly instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
