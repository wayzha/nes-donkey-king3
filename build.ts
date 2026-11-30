import { mkdirSync, copyFileSync, existsSync, rmSync } from 'fs';
import { join } from 'path';

const ROOT = import.meta.dir;
const DIST = join(ROOT, 'dist');

if (existsSync(DIST)) {
  rmSync(DIST, { recursive: true });
}
mkdirSync(DIST, { recursive: true });

const files = ['index.html', 'donkey-kong.gba'];

for (const file of files) {
  const src = join(ROOT, file);
  const dest = join(DIST, file);
  if (existsSync(src)) {
    copyFileSync(src, dest);
    console.log(`✓ ${file}`);
  } else {
    console.error(`✗ ${file} not found`);
    process.exit(1);
  }
}

console.log(`\n✅ Build complete → dist/`);
