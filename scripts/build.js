const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);

for (const file of fs.readdirSync(src).filter((f) => f.endsWith('.js'))) {
  fs.copyFileSync(path.join(src, file), path.join(dist, file));
}

const sh = path.join(dist, 'hello');
fs.writeFileSync(sh, '#!/bin/sh\nexec node "$(dirname "$0")/hello.js" "$@"\n');
fs.chmodSync(sh, 0o755);
fs.writeFileSync(path.join(dist, 'hello.cmd'), '@node "%~dp0hello.js" %*\r\n');

console.log('build OK: dist/hello, dist/hello.cmd');
