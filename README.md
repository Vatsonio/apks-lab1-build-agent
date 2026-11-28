# АПКС ЛР1: AI-агент build-engineer для складання і CI/CD

- Студент: Лінчевський Ігор Ігорович, група КІ-406
- Варіант 3: JavaScript, npm scripts, Jest
- AI-інструмент: Claude Code (розширення VS Code). Відповідність файлів формату з методички в `docs/architecture.md`.

## Що це
AI-агент з manifest, трьома skills, шістьма commands і оркестратором, який створює кросплатформний
проєкт Hello World, складання, юніт-тест BasicAddition і GitHub Actions для Windows, Linux, macOS.

## Запуск агента
1. Відкрити репозиторій у VS Code з Claude Code (або `claude` у терміналі в корені репозиторію).
2. Повний сценарій: `/lab-init hello`
3. Окремі кроки: `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`

## Запуск проєкту
Потрібен Node.js 20+.
```
npm ci
npm run build
npm test
dist/hello        # Linux, macOS
dist\hello.cmd    # Windows
```
Або все разом: `./ci.sh` чи `ci.bat`.

Документація: `docs/architecture.md`, `docs/usage.md`, журнал AI `docs/ai-log.md`.
