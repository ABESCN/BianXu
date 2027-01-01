// Copyright 2026-2027 ABESCN · https://github.com/ABESCN/BianXu
// SPDX-License-Identifier: Apache-2.0

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const directory = new URL('dist/', root);

// Keep the source order and whitespace. Replacements use callbacks so that
// dollar signs in the scripts are emitted literally.
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="(src\/[\w.-]+\.css)">/g,
    (_, path) => '<style>\n' + read(path) + '</style>')
  .replace(/<script src="(src\/[\w.-]+\.js)"><\/script>/g,
    (_, path) => '<script>' + read(path) + '</script>');

if (/<script[^>]+src=|<link[^>]+rel="stylesheet"/i.test(html)) {
  throw new Error('The offline build still references external scripts or styles.');
}

const credits = ['NOTICE', 'LICENSE', 'THIRD_PARTY_NOTICES']
  .map(path => path + '\n\n' + read(path))
  .join('\n');
if (credits.includes('-->')) throw new Error('Invalid HTML comment in a license file.');
const file = html.replace('</body>', () => '<!--\n' + credits + '\n-->\n</body>');
const hash = createHash('sha256').update(file).digest('hex');
mkdirSync(directory, { recursive: true });
writeFileSync(new URL('BianXu.html', directory), file);
writeFileSync(new URL('SHA256SUMS.txt', directory), hash + '  BianXu.html\n');
console.log('dist/BianXu.html  ' + hash);
