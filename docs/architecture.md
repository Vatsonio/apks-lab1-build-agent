# Архітектура агента build-engineer

## Яку проблему вирішує
Ручне створення проєкту, складання, тестів і CI для трьох ОС займає час і легко дає помилки
(забутий `.gitignore`, bat без `call`, ci.sh без права на виконання, build-команди прямо в yml).
Агент робить це за фіксованим сценарієм і сам перевіряє результат.

## PEAS
| P (ефективність) | E (середовище) | A (актуатори) | S (сенсори) |
|---|---|---|---|
| `CHECK OK`, зелені job на 3 ОС, жодного зайвого файлу в Git | репозиторій, Node.js, npm, git, GitHub Actions | запис файлів, запуск npm/git/node | вміст файлів, вивід команд, коди виходу |

Середовище частково спостережуване (CI видно лише після push), детерміноване, послідовне, одноагентне.

## Відповідність файлів (Claude Code замість Copilot)
| Методичка (Copilot) | Тут (Claude Code) | Роль |
|---|---|---|
| `.github/agents/build-engineer.agent.md` | `.claude/agents/build-engineer.md` (+ `CLAUDE.md`) | manifest |
| `.github/skills/project-scaffold/SKILL.md` | `.claude/skills/project-scaffold/SKILL.md` | skill 1 |
| `.github/skills/build-and-test/SKILL.md` | `.claude/skills/build-and-test/SKILL.md` | skill 2 |
| `.github/skills/github-actions/SKILL.md` | `.claude/skills/github-actions/SKILL.md` | skill 3 |
| `.github/prompts/git-init.prompt.md` | `.claude/commands/git-init.md` | command |
| `.github/prompts/create-project.prompt.md` | `.claude/commands/create-project.md` | command |
| `.github/prompts/create-build.prompt.md` | `.claude/commands/create-build.md` | command |
| `.github/prompts/create-actions.prompt.md` | `.claude/commands/create-actions.md` | command |
| `.github/prompts/check.prompt.md` | `.claude/commands/check.md` | command |
| `.github/prompts/init.prompt.md` | `.claude/commands/lab-init.md` | orchestrator |
| `CMakeLists.txt` | `package.json` + `scripts/build.js` | складання (варіант 3) |

Оркестратор названо `lab-init`, бо `/init` у Claude Code вже зайнята вбудованою командою.

## Взаємодія
```
/lab-init ──> git-init ──> create-project ──> create-build ──> create-actions ──> check
                              │                   │                 │
                     project-scaffold      build-and-test     github-actions      (skills)
```
| Command | Skill | Вхід | Вихід, що передається далі |
|---|---|---|---|
| git-init | немає | робочий каталог | репозиторій, `.gitignore` |
| create-project | project-scaffold | назва, мова | `src/`, `package.json` |
| create-build | build-and-test | `package.json`, `src/math.js` | `scripts/build.js`, тести, lock-файл, `dist/` |
| create-actions | github-actions | проходить `npm run ci` | `ci.sh`, `ci.bat`, `ci.yml` |
| check | усі (лише читання) | весь репозиторій | `CHECK OK` або `CHECK FAIL` |

## Обробка помилок оркестратором
Кожен крок має передумову і перевірку. Якщо перевірка дала FAIL, оркестратор зупиняється, пише крок і причину
і не запускає наступні. Успіх лише при `CHECK OK`. Повторний запуск пропускає кроки, де все вже є.
