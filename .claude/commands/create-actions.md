---
description: Створити ci.sh, ci.bat і GitHub Actions workflow для Windows, Linux, macOS за skill github-actions
---
Виконай як агент build-engineer. Прочитай і виконай skill `.claude/skills/github-actions/SKILL.md`.

Передумови: `npm run ci` проходить. Якщо ні, написати «спершу /create-build» і зупинитись.

Очікувані файли: `ci.sh`, `ci.bat`, `.github/workflows/ci.yml`.

Перевірка: локальний запуск `ci.bat` (Windows) або `./ci.sh`, код виходу 0; у `ci.yml` є три ОС і виклик лише скриптів.

Не пушити. Наявний `ci.yml` оновлювати, а не створювати другий workflow. Наприкінці звіт і запис у `docs/ai-log.md`.
