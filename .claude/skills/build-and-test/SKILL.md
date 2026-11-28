---
name: build-and-test
description: Налаштування складання і тестування для Node.js проєкту: npm scripts (build, test, ci), скрипт складання у dist/ з виконуваними запускачами hello і hello.cmd, Jest і юніт-тест BasicAddition. Використовувати в команді /create-build.
---

# Skill: build-and-test

## Коли застосовувати
Після project-scaffold: є `package.json`, `src/hello.js`, `src/math.js`.

## Вхідні дані
- `package.json` проєкту;
- функція для тесту: `add` з `src/math.js`.

## Що створити
1. Jest як devDependency: `npm install --save-dev jest`. Це створює `package-lock.json`, його комітити
   (потрібен для `npm ci` у CI).
2. `scripts/build.js` без сторонніх залежностей:
   - очищає і створює `dist/` (лише `dist/`, нічого іншого не видаляти);
   - копіює `src/*.js` у `dist/`;
   - пише `dist/hello` (sh: `#!/bin/sh` і `exec node "$(dirname "$0")/hello.js" "$@"`, права 755);
   - пише `dist/hello.cmd` (`@node "%~dp0hello.js" %*`);
   - друкує `build OK: dist/hello, dist/hello.cmd`.
3. `package.json` scripts (додати, не дублювати наявні):
   - `build`: `node scripts/build.js`
   - `test`: `jest --ci`
   - `ci`: `npm run build && npm test`
4. `tests/math.test.js`: тест з назвою рівно `BasicAddition`, перевіряє `add(2, 3) === 5`.
5. `tests/hello.test.js`: тест `Greeting`, перевіряє `greet() === 'Hello, World!'`.
6. У `package.json` поле `jest.testEnvironment = "node"`.

## Перевірка
```
npm run build
npm test
node dist/hello.js
```
Очікується `build OK`, у Jest `✓ BasicAddition` і `Tests: 2 passed`, програма друкує `Hello, World!`.

## Приклад
Вхід: каркас з project-scaffold. Результат: `npm run ci` складає `dist/` і проганяє 2 тести.

## Типова помилка
Тест падає (`Expected: 5, Received: ...`). Агент показує вивід Jest, зупиняється і пояснює, чи помилка в коді,
чи в тесті. Тест не можна змінювати лише для того, щоб він пройшов. `npm install` без мережі: зупинитися
і попросити перевірити підключення.
