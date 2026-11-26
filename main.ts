// SPDX-License-Identifier: MIT
// Your AI Therapist's Diagnosis — make.fun entry.
// Writes one single-line diagnosis to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const DIAGNOSIS =
  "Diagnosis: your inner child has unionized and is demanding weekends off.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const text = DIAGNOSIS.trim();

if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}

if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Never delete /output itself: only create it if missing, then write inside.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, text, "utf8");
