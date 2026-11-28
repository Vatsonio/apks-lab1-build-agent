---
description: Перевірити репозиторій Git, створити або доповнити .gitignore, показати стан
---
Виконай як агент build-engineer (`.claude/agents/build-engineer.md`).

Передумови: встановлено git.

Дії:
1. `git rev-parse --is-inside-work-tree`. Якщо це не репозиторій, `git init -b master`.
2. Показати поточну гілку (`git branch --show-current`) і список гілок.
3. `.gitignore`: переконатися, що є рядки `node_modules/`, `dist/`, `build/`, `coverage/`, `*.log`, `.env`.
   Дописати лише відсутні, нічого не видаляти.
4. `git status --short`.

Очікувані файли: `.gitignore`.

Перевірка: вивід `git status --short` і вміст `.gitignore`.

Помилка: якщо git не знайдено, написати «git не встановлено, команда зупинена» і нічого не змінювати.
Повторний запуск не дублює рядки в `.gitignore`. Наприкінці дописати запис у `docs/ai-log.md`.
