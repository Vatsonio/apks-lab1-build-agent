---
name: github-actions
description: Створення кросплатформного CI: скрипти ci.sh і ci.bat, що складають і тестують проєкт, та .github/workflows/ci.yml з однією job і matrix ubuntu-latest, windows-latest, macos-latest, яка лише викликає ці скрипти і зберігає dist/ як артефакт. Використовувати в команді /create-actions.
---

# Skill: github-actions

## Коли застосовувати
Після build-and-test: `npm run ci` проходить локально.

## Вхідні дані
- гілки для тригерів: `develop`, `master`;
- версія Node.js: 20.

## Що створити
1. `ci.sh` (LF, права 755):
   ```
   #!/bin/sh
   set -e
   npm ci
   npm run build
   npm test
   ./dist/hello
   ```
2. `ci.bat` (CRLF): ті самі кроки, після кожного `if errorlevel 1 exit /b 1`, наприкінці `call dist\hello.cmd`.
   Перед `npm` обовʼязково `call`, інакше bat завершиться після першої команди.
3. `.github/workflows/ci.yml`:
   - `on`: `push` і `pull_request` на гілки `develop`, `master`;
   - одна job `build-test` з `strategy.matrix.os: [ubuntu-latest, windows-latest, macos-latest]`, `fail-fast: false`;
   - кроки: `actions/checkout@v4`, `actions/setup-node@v4` (node 20, cache npm);
     далі `./ci.sh` (`if: runner.os != 'Windows'`) або `ci.bat` (`if: runner.os == 'Windows'`, `shell: cmd`);
   - `actions/upload-artifact@v4`: `hello-${{ matrix.os }}`, шлях `dist/`;
   - жодних секретів і токенів у файлі, жодних команд складання напряму в yml.
4. У git для `ci.sh` виставити виконуваний біт: `git update-index --chmod=+x ci.sh`.

## Перевірка
- yml парситься: `node -e "require('fs').readFileSync('.github/workflows/ci.yml','utf8')"` і перевірка,
  що в ньому є всі три ОС, `ci.sh`, `ci.bat`, `upload-artifact`;
- локально: `ci.bat` на Windows або `./ci.sh` на Linux/macOS завершується з кодом 0.

## Приклад
Вхід: проєкт з build-and-test. Результат: після push у GitHub три зелені job, у кожній артефакт з `dist/`.

## Типова помилка
На Linux `Permission denied: ./ci.sh`: не виставлено виконуваний біт, виправити через
`git update-index --chmod=+x ci.sh`. На Windows bat виходить після `npm ci`: забули `call`.
