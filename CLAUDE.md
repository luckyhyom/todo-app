# Project: Todo App

## Overview
A Todo app built with React + Vite + TypeScript.

## Agent Rules

### Before Starting Work
1. Read **PLAN.md** to understand the overall implementation plan and current phase.
2. Read **PROGRESS.md** to see what has been completed and what comes next.
3. Start work based on the contents of both files.

### Commit Rules
- **Atomic commits**: One feature or one change unit per commit.
- Commit messages in Korean, following conventional commit format.
  - e.g. `feat: 할 일 추가 기능 구현`, `fix: 완료 토글 버그 수정`
- **Always update PROGRESS.md after each commit.**

### PLAN.md Management
- Contains the full implementation plan.
- Defines goals and subtasks for each phase.
- Update PLAN.md when the plan changes.
- Mark completed phases with ✅.

### PROGRESS.md Management
- Mark completed tasks with ✅.
- Mark in-progress tasks with 🔄.
- Mark pending tasks with ⬜.
- Record the date when a task is completed.
- **PROGRESS.md must be updated with every commit.**

### Technical Reports (docs/technical-reports/)
- Write a report when resolving bugs, incidents, or significant issues.
- Follow the format in `TEMPLATE.md`.
- File naming: `TR-{number}-{short-description}.md` (e.g. `TR-001-blank-screen-after-v2-migration.md`)
- Numbers are sequential.
- Reports must include: summary, symptoms, root cause analysis, resolution, lessons learned, and timeline.

## Tech Stack
- React 19
- Vite 8
- TypeScript
- Vitest + React Testing Library (unit tests)
- @dnd-kit (drag & drop)

## Node.js
- Requires Node 20+ (see .nvmrc)
- Switch with `source ~/.nvm/nvm.sh && nvm use 24`

## Project Structure
```
todo-app/
├── src/
│   ├── types.ts              # Todo, FilterType, Priority type definitions
│   ├── App.tsx               # Main app component
│   ├── App.css               # App styles
│   ├── App.test.tsx          # App integration tests
│   ├── main.tsx              # Entry point
│   ├── index.css             # Global styles
│   ├── test/
│   │   └── setup.ts          # Vitest test setup
│   └── components/
│       ├── TodoInput.tsx      # Todo input (text + priority + due date)
│       ├── TodoItem.tsx       # Todo item (edit, tags, drag)
│       ├── TodoList.tsx       # Todo list (DnD container)
│       ├── TodoFilter.tsx     # Filter (all/active/completed)
│       ├── SortableTodoItem.tsx # DnD wrapper
│       └── *.test.tsx         # Component unit tests
├── docs/
│   └── technical-reports/    # Issue resolution reports
│       ├── TEMPLATE.md
│       └── TR-001-*.md
├── CLAUDE.md                 # This file
├── PLAN.md                   # Implementation plan
└── PROGRESS.md               # Progress tracking
```

## Running Tests
```bash
source ~/.nvm/nvm.sh && nvm use 24
npx vitest run          # Unit tests
npm run test:e2e        # E2E (Playwright, not yet implemented)
```
