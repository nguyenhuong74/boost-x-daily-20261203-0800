// Entry program for boost-x-daily-20261203-0800.
//
// The scoring side reads the quote-post addresses from POSTS.json in the
// repository. This program's only job is to check that file is well formed
// and place a clean copy where the grader expects it. It uses nothing but
// the Node standard library, touches no network, and reads no clock, so
// repeated runs produce identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A canonical X status address: https scheme, x.com host, one handle
// segment, the literal word "status", then a run of decimal digits.
const STATUS_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("file does not contain valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("top level must be a JSON object");
}

const record = parsed as Record<string, unknown>;
const extraKeys = Object.keys(record).filter((key) => key !== "posts");
if (extraKeys.length > 0) {
  fail(`unexpected top-level keys: ${extraKeys.join(", ")}`);
}

const posts = record.posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold between 1 and 4 addresses, found ${posts.length}`);
}

const seen = new Set<string>();
const seenStatusIds = new Set<string>();
let handle: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    fail("every post address must be a string");
  }
  const match = STATUS_URL.exec(entry);
  if (match === null) {
    fail(`not an https://x.com/<handle>/status/<digits> address: ${entry}`);
  }
  if (seen.has(entry)) {
    fail(`duplicate post address: ${entry}`);
  }
  seen.add(entry);
  if (seenStatusIds.has(match[2])) {
    fail(`duplicate status id: ${match[2]}`);
  }
  seenStatusIds.add(match[2]);
  if (match[1].toLowerCase() === "makefunai") {
    fail("posts must be the entrant's own, never @makefunai's");
  }
  if (handle === null) {
    handle = match[1];
  } else if (match[1] !== handle) {
    fail(`all posts must come from one handle, saw ${handle} and ${match[1]}`);
  }
}

// Write a normalized copy: same addresses, same order, fixed formatting.
const normalized = JSON.stringify({ posts }) + "\n";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), normalized, "utf8");
