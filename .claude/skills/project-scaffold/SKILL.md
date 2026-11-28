---
name: project-scaffold
description: Створення мінімального Hello World проєкту на JavaScript (Node.js): структура каталогів, src/hello.js, README.md, початковий .gitignore. Використовувати в команді /create-project або коли потрібно створити каркас проєкту.
---

# Skill: project-scaffold

## Коли застосовувати
Порожній або майже порожній репозиторій, у якому ще немає `src/hello.js` і `package.json`.

## Вхідні дані
| Параметр | Значення за замовчуванням |
|---|---|
| мова | JavaScript (Node.js 20+) |
| назва проєкту | `hello` |
| автор | з `README.md`, якщо вже є |

## Що створити
1. Каталоги `src/`, `tests/`, `scripts/`, `docs/`.
2. `src/math.js`: функція `add(a, b)`, експорт через `module.exports = { add }`.
3. `src/hello.js`:
   - експортує `greet()`, що повертає рядок `Hello, World!`;
   - при прямому запуску (`require.main === module`) друкує `greet()` і рядок `2 + 3 = 5` через `add`.
4. `package.json` (якщо немає): `name` = назва проєкту, `version` 1.0.0, `private: true`,
   `main: src/hello.js`, `scripts.start = node src/hello.js`, `engines.node >= 20`.
5. `.gitignore` з рядками `node_modules/`, `dist/`, `build/`, `coverage/`, `*.log`, `.env`.
   Якщо файл є, дописати лише відсутні рядки.
6. `README.md`: якщо є, не переписувати, лише додати розділ «Запуск проєкту», якщо його немає.

## Перевірка
```
node src/hello.js
```
Очікується перший рядок `Hello, World!`. Також перевірити, що існують `src/hello.js`, `package.json`, `.gitignore`.

## Приклад
Вхід: «мова JavaScript, назва hello». Результат: `src/hello.js`, `src/math.js`, `package.json`, `.gitignore`;
`npm start` друкує `Hello, World!` і `2 + 3 = 5`.

## Типова помилка
`node: command not found` або версія нижче 20: зупинитися, написати, що потрібно встановити Node.js 20+,
нічого не створювати далі. Якщо `npm start` друкує інший рядок, виправити `greet()`, а не тест.
