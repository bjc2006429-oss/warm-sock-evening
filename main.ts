import { mkdirSync, writeFileSync } from "node:fs";

// A tiny holiday anyone can keep tonight: five dryer minutes, then tea in warm socks.
const line =
  "Warm Sock Evening: put fresh socks in the dryer for five minutes, then wear them to make tea.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
