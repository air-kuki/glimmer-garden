import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const output = path.join(root, 'dist');

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(output, 'index.html'));

const assetsDir = path.join(root, 'assets');
for (const entry of fs.readdirSync(assetsDir, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.toLowerCase().endsWith('.png')) {
    fs.copyFileSync(path.join(assetsDir, entry.name), path.join(output, entry.name));
  }
}

console.log(`built static site in ${output}`);
