import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Reads POSTS.json from the repository root, checks it is a well-formed
// list of 1-4 distinct X post URLs, and copies it byte-for-byte to the
// output directory. No network, no wall clock, no files outside the repo.

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POSTS.json");

function fail(message) {
  console.error(message);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be an object with a posts list");
}

const keys = Object.keys(parsed);
if (keys.length !== 1 || keys[0] !== "posts") {
  fail('POSTS.json must contain only the "posts" key');
}

const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be a list of 1 to 4 URLs");
}

const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/[0-9]{10,}$/;
const seen = new Set();
for (const url of posts) {
  if (typeof url !== "string" || !pattern.test(url)) {
    fail(`invalid post URL: ${url}`);
  }
  if (seen.has(url)) {
    fail(`duplicate post URL: ${url}`);
  }
  seen.add(url);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
