---
description: Налаштувати складання (npm scripts, dist/hello) і тести Jest за skill build-and-test
---
Виконай як агент build-engineer. Прочитай і виконай skill `.claude/skills/build-and-test/SKILL.md`.

Передумови: існують `package.json` і `src/math.js`. Якщо ні, написати «спершу /create-project» і зупинитись.

Очікувані файли: `scripts/build.js`, `tests/math.test.js` (тест BasicAddition), `tests/hello.test.js`,
`package-lock.json`, оновлені `scripts` у `package.json`.

Перевірка: `npm run build`, `npm test`, `node dist/hello.js`.

Наявні scripts у `package.json` не дублювати. Наприкінці звіт-таблиця і запис у `docs/ai-log.md`.
