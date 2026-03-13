# Todo App Implementation Plan

---

## v1 (Complete)

### Phase 1: Core Features ✅
### Phase 2: Data Persistence ✅
### Phase 3: UX Improvements ✅
### Phase 4: Unit Tests ✅

---

## v2

### Phase 5: TypeScript Migration ✅
15. TypeScript configuration (tsconfig, vite config)
16. Convert .jsx → .tsx (App, components, tests)
17. Define and apply Todo types

### Phase 6: Inline Editing ✅
18. TodoItem inline editing
19. Edit-related tests

### Phase 7: Priority ✅
20. Add priority field to Todo (high/medium/low)
21. Priority selection UI
22. Visual distinction by priority
23. Priority-related tests

### Phase 8: Due Dates ✅
24. Add dueDate field to Todo
25. Date picker UI
26. Visual indicators for approaching/overdue dates
27. Due date-related tests

### Phase 9: Tags ✅
28. Tag model and UI
29. Tag filtering
30. Tag-related tests

### Phase 10: Drag & Drop ✅
31. Integrate @dnd-kit library
32. Implement drag-to-reorder in TodoList
33. Persist sort order to localStorage
34. DnD-related tests

### Phase 11: State Management
35. Introduce Zustand
36. Migrate Todo state to store
37. Update existing tests

### Phase 12: Dark Mode
38. CSS variables-based theme system
39. Dark/light toggle UI
40. System preference integration (prefers-color-scheme)

### Phase 13: Backend API
41. Express + SQLite backend setup
42. REST API design and implementation (CRUD)
43. Switch frontend to API integration
44. Backend unit tests

### Phase 14: E2E Tests
45. Playwright setup
46. E2E tests for key user flows
47. CI E2E configuration

### Phase 15: CI/CD
48. GitHub Actions workflow (lint + test + build)
49. E2E test CI integration
