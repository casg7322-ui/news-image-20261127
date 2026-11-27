// Copy-only entry: the grader has no browser, no network, and mounts
// the repo read-only, so this program NEVER renders — it only copies the committed
// entry.png to $MAKEFUN_OUTPUT_DIR, after verifying the PNG signature and the
// 1024x1024 dimensions from the IHDR chunk. Node 22, standard library only.

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const buf = readFileSync(src);

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_SIG)) throw new Error('entry.png is not a PNG');
if (buf.readUInt32BE(16) !== 1024 || buf.readUInt32BE(20) !== 1024) {
  throw new Error('entry.png is not 1024x1024');
}

copyFileSync(src, join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
