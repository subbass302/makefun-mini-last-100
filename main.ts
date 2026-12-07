// Entry for "What You'd Do With Your Last $100" (make.fun Mini).
// Writes one line (129 chars) to /output/entry.txt: the last hundred dollars.
import { mkdirSync, writeFileSync } from "node:fs";

const LAST_HUNDRED_LINE = `Buy my own startup's domain back from a squatter for $99, then spend the last dollar renewing the lie that I'll build it someday.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_HUNDRED_LINE, "utf8");
