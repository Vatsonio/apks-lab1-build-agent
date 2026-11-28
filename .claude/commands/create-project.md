---
description: Створити каркас Hello World проєкту за skill project-scaffold
argument-hint: "[назва проєкту, за замовчуванням hello]"
---
Виконай як агент build-engineer. Прочитай і виконай skill `.claude/skills/project-scaffold/SKILL.md`.

Назва проєкту: $ARGUMENTS (якщо порожньо, `hello`). Мова: JavaScript.

Передумови: `node --version` не нижче 20. Якщо ні, зупинитись з повідомленням про помилку.

Очікувані файли: `src/hello.js`, `src/math.js`, `package.json`, `.gitignore`.

Перевірка: `node src/hello.js` друкує `Hello, World!`.

Наявні файли, що вже відповідають skill, не переписувати. Наприкінці звіт-таблиця і запис у `docs/ai-log.md`.
