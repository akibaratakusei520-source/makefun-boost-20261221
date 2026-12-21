// Entry for the make.fun Boost bounty (boost-x-daily-20261221-2000).
// The scored work is the four X quote posts listed in POSTS.json, each quoting a
// different @makefunai pool post and carrying the play code. This program's only
// job is to copy POSTS.json from the repository root to the output directory,
// deterministically, using nothing but the Node standard library.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post URLs');
  process.exit(1);
}
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post)) {
    console.error(`not an X status URL: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`copied ${parsed.posts.length} post URLs to ${join(outputDir, 'POSTS.json')}`);
