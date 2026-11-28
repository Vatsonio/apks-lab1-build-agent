# Журнал взаємодії з AI (Claude Code)

| Дата | Запит / команда | Що зробив AI | Перевірка і рішення |
|---|---|---|---|
| 28.11.2026 | «Спроєктуй агента build-engineer за методичкою ЛР1, варіант 3 (JS, npm, Jest), у форматі Claude Code» | Створив manifest, 3 skills, 6 commands, README, architecture.md, usage.md | Переглянув: у manifest є роль, заборонені дії, критерії завершення. Рішення: оркестратор `lab-init`, бо `/init` зайнята в Claude Code |
| 28.11.2026 | `/check` | Перевірив 8 пунктів: manifest, skills, commands, файли, складання, тести, workflow, ігнорування | CHECK FAIL: тест BasicAddition впав (очікувано 5, отримано -1), бо в робочій копії `src/math.js` змінено `a + b` на `a - b` (незакомічено). Нічого не виправляв |
| 28.11.2026 | `/check` (повторно) | Перевірив 8 пунктів після повернення `src/math.js` | CHECK OK: складання, `Hello, World!`, тести 2/2 (BasicAddition пройшов), workflow і ігнорування в нормі |
| 28.11.2026 | `/lab-init hello` (повторно) | Пройшов 5 кроків; кроки 1 до 4 вже виконані, пропущено, нічого не змінено | CHECK OK: build, `Hello, World!`, тести 2/2, workflow на 3 ОС, `dist/` і `node_modules/` ігноруються |
| 28.11.2026 | Навмисна помилка: у `src/math.js` замінено `a + b` на `a - b` | Агент на `/check` знайшов падіння тесту і назвав причину (рядок 2 у `src/math.js`) | Помилка: BasicAddition, Expected 5, Received -1. Виправлено поверненням `a + b`, повторний `/check` дав CHECK OK |
| 28.11.2026 | `.\ci.bat` у терміналі VS Code | npm ci, build, test, запуск `dist\hello.cmd` | Tests: 2 passed, 2 total; вивід `Hello, World!` і `2 + 3 = 5` |
| 28.11.2026 | `git remote add origin ...`, `git push -u origin master develop feature/hello-world` | Створено публічний репозиторій Vatsonio/apks-lab1-build-agent, запушено 3 гілки | Гілки master, develop, feature/hello-world відстежують origin; push запустив GitHub Actions |
