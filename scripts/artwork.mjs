import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { themes } from '../artwork.js';

const cwd = fileURLToPath(new URL('../', import.meta.url));
mkdirSync(cwd + 'media/artwork', { recursive: true });
for (const { key } of themes) {
  execFileSync('cwebp', [
    '-quiet', '-q', '91', '-m', '6', 'backgrounds/' + key + '.png',
    '-o', 'media/artwork/' + key + '.webp'
  ], { cwd, stdio: 'inherit' });
}
