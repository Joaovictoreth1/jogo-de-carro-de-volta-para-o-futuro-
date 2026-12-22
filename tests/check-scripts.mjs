import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../front do site.html', import.meta.url), 'utf8');
const [, game] = html.match(/<script type="module">([\s\S]*?)<\/script>/);
const [, importMap] = html.match(/<script type="importmap">([\s\S]*?)<\/script>/);
JSON.parse(importMap);
execFileSync(process.execPath, ['--input-type=module', '--check'], { input: game, stdio: ['pipe', 'inherit', 'inherit'] });
execFileSync(process.execPath, ['--check', 'interface.js'], { stdio: 'inherit' });
console.log('JavaScript and import map validated.');
