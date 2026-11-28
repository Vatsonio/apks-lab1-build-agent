# Як запускати

## Агент (Claude Code у VS Code)
```
git switch -c feature/hello-world develop
/lab-init hello          # повний сценарій
/check                   # лише перевірка, нічого не змінює
```
Окремі кроки: `/git-init`, `/create-project hello`, `/create-build`, `/create-actions`.

## Локальна перевірка без агента
```
npm ci
npm run build
npm test
node dist/hello.js
ci.bat                   # Windows
./ci.sh                  # Linux, macOS
git status --ignored --short
```

## Навмисно зламана перевірка (для захисту)
1. У `src/math.js` змінити `a + b` на `a - b`.
2. `/check` показує `CHECK FAIL`, падає BasicAddition; push дає червоні job у Actions.
3. Повернути `a + b`, `/check` знову `CHECK OK`.
