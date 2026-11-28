// Entry program for makefun-x-reposts-02 (Node 22, standard library only).
// The entry is the X posts themselves: each one quotes or directly replies
// to a different @makefunai pool post, carries make.fun or @makefunai and
// our play code in its own words. This program just hands POSTS.json to the
// grader: it reads the list from the repository root and writes it to the
// output directory, where the gate reads it and scores the posts from X.
// Nothing this program writes is scored; the posts are the entry.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts) || data.posts.length === 0) {
  console.error('POSTS.json must be {"posts": [...]} with at least one post URL');
  process.exit(1);
}
if (data.posts.length > 15) {
  console.error('POSTS.json names more than 15 posts; the gate refuses it');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify(data, null, 2) + '\n');
console.log(`handed in ${data.posts.length} post(s)`);
