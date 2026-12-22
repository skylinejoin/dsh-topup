import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// npm supplies its CLI path to scripts, so this works without a shell on Windows.
const npmCli = process.env.npm_execpath;
assert(npmCli, 'Run via npm run test:pack');
const result = JSON.parse(execFileSync(process.execPath,
  [npmCli, 'pack', '--dry-run', '--ignore-scripts', '--offline', '--json'],
  { encoding: 'utf8' }));
assert.equal(result.length, 1);
const expected = [
  'package.json', 'LICENSE', 'README.md', 'README.en.md',
  'THIRD_PARTY_NOTICES.md', 'DISCLAIMER.md', 'lib/index.js',
  'client/client.js', 'cordis.patch.yml',
];
const contents = new Set(result[0].files.map(file => file.path));
assert.deepEqual([...contents].sort(), expected.sort());
console.log('Offline npm pack includes all expected modules, documentation and notices.');
