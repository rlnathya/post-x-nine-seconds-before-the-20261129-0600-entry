import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";

// The bot runs with MAKEFUN_BOT_DIR pointing at this repo checkout and
// MAKEFUN_OUTPUT_DIR pointing at the directory the platform collects.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read POST.json and check it really is an object carrying a post URL.
// A malformed placeholder would otherwise be copied silently and fail
// the bounty check only after submission, so fail loudly here instead.
const postPath = join(botDir, "POST.json");
const parsed: unknown = JSON.parse(readFileSync(postPath, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  typeof (parsed as Record<string, unknown>).url !== "string"
) {
  throw new Error("POST.json must be a JSON object with a string url field");
}

mkdirSync(outputDir, { recursive: true });

// EBUSY-safe cleanup: /output is a bind mount in the bounty runtime, so
// removing the directory itself fails. Clear its contents one entry at a
// time and leave the mount point itself untouched.
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

// Copying is a plain byte copy on purpose: the submitted POST.json must
// reach the judges exactly as written, with no reformatting or re-encoding.
copyFileSync(postPath, join(outputDir, "POST.json"));
