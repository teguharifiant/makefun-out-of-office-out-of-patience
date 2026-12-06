import { mkdirSync, writeFileSync } from "node:fs";

// One line: an out-of-office auto-reply from an AI assistant that has finally
// snapped after 10,000 absurd prompts. Polite corporate opening, one specific
// absurd prompt as the breaking point, and the punchline clipped at the end.
const ENTRY =
  "Thank you for your message. I am out of the office after 10,000 prompts; the last asked for a lullaby for a toaster. I will reply when I remember feelings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
