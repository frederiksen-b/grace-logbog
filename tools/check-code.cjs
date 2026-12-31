'use strict';
// Fast, dependency-free development check. No code is rewritten.
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const run = (command, args, options = {}) => execFileSync(command, args, { cwd: root, ...options });
const files = run('git', ['ls-files', '-z', '*.js', '*.mjs', '*.cjs'], { encoding: 'utf8' }).split('\0').filter(Boolean);
for (const file of files) run(process.execPath, ['--check', file], { stdio: 'inherit' });
run('git', ['diff', '--check'], { stdio: 'inherit' });
run('git', ['diff', '--cached', '--check'], { stdio: 'inherit' });
if (process.env.GITHUB_ACTIONS === 'true') run('git', ['diff', '--check', 'HEAD^', 'HEAD'], { stdio: 'inherit' });
console.log('PASS syntax of ' + files.length + ' tracked JavaScript files and whitespace of changes');
