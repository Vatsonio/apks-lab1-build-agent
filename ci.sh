#!/bin/sh
set -e
npm ci
npm run build
npm test
./dist/hello
