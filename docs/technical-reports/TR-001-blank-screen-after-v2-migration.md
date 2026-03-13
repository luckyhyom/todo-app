# [TR-001] Blank Screen After v2 Feature Migration

## Metadata

| Field        | Value                |
|--------------|----------------------|
| **Date**     | 2026-03-14           |
| **Severity** | SEV-2 (App completely unusable) |
| **Status**   | Complete             |
| **Author**   | Claude               |
| **Commit**   | `48ffdc4`            |

## Executive Summary
After adding new fields (priority, dueDate, tags) to the Todo type in v2, the app rendered a blank white screen for any user who had pre-existing v1 data in localStorage. The root cause was a missing data migration — v1 Todo objects lacked the new fields, causing runtime TypeError when the UI tried to access `undefined.length`. A secondary issue was leftover Vite template styles in `index.css` that distorted the layout.

## Impact
- **User-facing impact**: Complete blank screen — app was entirely unusable.
- **Scope**: All users who had used the app before the v2 update (any data in localStorage).
- **Duration**: From the v2 deploy until the fix was applied.

## Timeline
| Time | Event |
|------|-------|
| — | v2 features committed: priority, dueDate, tags fields added to Todo type |
| — | Unit tests passed (29/29) — tests use fresh data, so the migration gap was invisible |
| — | User reported blank screen |
| — | Investigation: build succeeded, tests passed, suspected runtime issue |
| — | Root cause identified: localStorage v1 data missing new fields → TypeError |
| — | Secondary cause found: `index.css` Vite template styles interfering with layout |
| — | Fix deployed: migration logic + CSS cleanup (commit `48ffdc4`) |

## Root Cause Analysis

### Trigger
The Todo interface was extended with three new required fields (`priority`, `dueDate`, `tags`) in a single commit alongside the UI code that accessed them.

### Root Cause
**No data migration layer** existed between localStorage and the application state. When the app loaded v1-format data (`{ id, text, completed }`), these objects were passed directly to components that assumed the v2 shape.

#### 5 Whys
1. **Why did the screen go blank?** → React threw a runtime error during render, causing the entire component tree to unmount.
2. **Why was there a runtime error?** → `TodoItem` accessed `todo.tags.length` but `tags` was `undefined`.
3. **Why was `tags` undefined?** → The Todo object came from localStorage and was saved before the `tags` field existed.
4. **Why wasn't the old data converted?** → No migration logic was implemented when the schema changed.
5. **Why wasn't this caught by tests?** → Unit tests always create fresh Todo objects with all fields; no test simulated loading legacy data.

### Relevant Code
```
src/components/TodoItem.tsx:97 — {todo.tags.length > 0 && ...}   // tags was undefined
src/App.tsx:9-11 — useState(() => JSON.parse(localStorage))       // no migration
src/index.css:57-67 — #root { width: 1126px; display: flex; ... } // Vite template leftover
```

## Detection
- **How detected**: User manually reported blank screen.
- **TTD**: Not immediately caught — build and unit tests all passed.
- **Signals in place**: None. No error boundary, no localStorage schema validation, no smoke test with legacy data.

## Resolution

### 1. localStorage Migration (src/App.tsx)
Added a migration layer that supplies default values for any missing fields:
```typescript
return parsed.map((t) => ({
  id: t.id,
  text: t.text,
  completed: t.completed ?? false,
  priority: t.priority ?? 'medium',
  dueDate: t.dueDate ?? null,
  tags: t.tags ?? [],
}))
```
Also wrapped in `try/catch` so corrupted JSON doesn't crash the app.

### 2. index.css Cleanup
Removed Vite template boilerplate styles (`#root { width: 1126px }`, etc.) and replaced with minimal resets.

## Lessons Learned

### What went well
- Unit tests caught type-level issues during the TS migration.
- The fix was straightforward once the cause was identified.

### What went wrong
- Schema migration for localStorage was not considered when adding new fields.
- `index.css` from the Vite template was never cleaned up at project start.
- No integration test simulated real-world conditions (existing localStorage data).

### Where we got lucky
- This was a personal project with no production users at scale.
- The fix was a simple defaulting operation — no data was lost or corrupted.

## Action Items

| Action | Type | Priority | Owner | Status |
|--------|------|----------|-------|--------|
| Add a test case that loads v1-format localStorage data | Detect | P2 | — | TODO |
| Consider adding a React Error Boundary for graceful degradation | Mitigate | P3 | — | TODO |
| Clean up template boilerplate early in new projects | Prevent | P3 | — | Done |
| Document localStorage schema versions if the format evolves further | Prevent | P3 | — | TODO |

## Tags
`data-migration` `localStorage` `runtime-error` `schema-change` `CSS-conflict` `blank-screen`
