#!/usr/bin/env node
const fs = require('fs'), path = require('path'), os = require('os');
const args = process.argv.slice(2);
const i = args.indexOf('--dir');
if (i > -1 && !args[i + 1]) { console.error('--dir needs a path'); process.exit(1); }
const base = i > -1 ? path.resolve(args[i + 1])
  : path.join(args.includes('--project') ? process.cwd() : os.homedir(), '.claude', 'skills');
const dest = path.join(base, 'find-the-style');
fs.cpSync(path.join(__dirname, '..', 'skills', 'find-the-style'), dest, { recursive: true });
console.log('Installed: ' + dest);
