# Todo App

A task management app built with React + Vite + TypeScript.

## Requirements

- Node.js 20+ (see `.nvmrc`)

If using nvm:

```bash
nvm use
```

## Installation

```bash
npm install
```

## Running the App

### Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Testing

### Unit Tests (Vitest + React Testing Library)

```bash
# Single run
npm test

# Watch mode (auto re-run on file changes)
npm run test:watch
```

### E2E Tests (Playwright)

```bash
npm run test:e2e
```

## Linting

```bash
npm run lint
```

## Features

- Add / delete todos
- Complete / incomplete toggle
- Inline editing
- Priority levels (high / medium / low)
- Due dates with overdue/soon indicators
- Tags
- Drag & drop reordering
- Filter (all / active / completed)
- Data persistence via localStorage
