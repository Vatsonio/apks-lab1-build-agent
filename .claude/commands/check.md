---
description: Перевірити структуру, складання, тести і workflow, нічого не змінюючи в проєкті
---
Виконай як агент build-engineer. Ця команда НІЧОГО не змінює в коді і конфігурації (дозволено лише створити
`dist/` і `node_modules/` під час складання та дописати запис у `docs/ai-log.md`).

Перевір і виведи таблицю «перевірка, OK/FAIL, доказ»:
1. Manifest `.claude/agents/build-engineer.md` існує і має розділи Роль, Заборонені дії, Критерії успішного завершення.
2. Три skills у `.claude/skills/*/SKILL.md`, у кожному є розділи «Вхідні дані», «Що створити», «Перевірка».
3. Commands: git-init, create-project, create-build, create-actions, check, lab-init у `.claude/commands/`.
4. Файли проєкту: `src/hello.js`, `src/math.js`, `scripts/build.js`, `tests/math.test.js`, `package.json`, `package-lock.json`.
5. `npm ci` і `npm run build`: існують `dist/hello`, `dist/hello.cmd`; `node dist/hello.js` друкує `Hello, World!`.
6. `npm test`: тест `BasicAddition` пройшов.
7. `.github/workflows/ci.yml`: є ubuntu-latest, windows-latest, macos-latest, тригери push і pull_request,
   кроки викликають лише `ci.sh`/`ci.bat`, є upload-artifact, немає слів token/password/secret зі значенням.
8. `git status --ignored --short`: `node_modules/` і `dist/` мають позначку `!!`, `git ls-files` не містить їх.

Підсумок: `CHECK OK`, якщо все OK, інакше `CHECK FAIL` і список того, що впало. Нічого не виправляти.
