# [TR-001] v2 기능 추가 후 앱 화면 빈 화면 표시

## 요약
Todo 타입에 새 필드(priority, dueDate, tags)를 추가했지만, localStorage에 남아있는 v1 형식 데이터를 마이그레이션하지 않아 런타임 에러로 화면이 렌더링되지 않았다.

## 증상
- 브라우저에서 앱 접속 시 완전한 빈 화면 (white screen)
- 빌드와 단위 테스트는 정상 통과
- 브라우저 콘솔에 `Cannot read properties of undefined (reading 'length')` 류의 에러 발생

## 원인 분석

### 1차 원인: localStorage 데이터 스키마 불일치
- v1에서 저장된 Todo 객체: `{ id, text, completed }`
- v2에서 기대하는 Todo 객체: `{ id, text, completed, priority, dueDate, tags }`
- `TodoItem.tsx`에서 `todo.tags.length`, `todo.tags.includes()` 등 호출 시 `tags`가 `undefined`이므로 런타임 에러 발생

```typescript
// src/components/TodoItem.tsx — 에러 발생 지점
{todo.tags.length > 0 && (  // tags가 undefined → TypeError
```

- **근본 원인**: 타입 정의(types.ts)를 변경할 때 기존 저장 데이터의 마이그레이션을 고려하지 않았다.

### 2차 원인: index.css 잔여 스타일
- Vite 템플릿의 `index.css`가 `#root { width: 1126px }`, `display: flex` 등을 설정
- Todo 앱의 `App.css`와 충돌하여 레이아웃 이상 발생

## 해결 방법

### localStorage 마이그레이션 (src/App.tsx)
```typescript
// Before
const [todos, setTodos] = useState<Todo[]>(() => {
  const saved = localStorage.getItem('todos')
  return saved ? JSON.parse(saved) : []
})

// After — 기본값을 채워넣는 마이그레이션 로직 추가
const [todos, setTodos] = useState<Todo[]>(() => {
  try {
    const saved = localStorage.getItem('todos')
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return parsed.map((t) => ({
      id: t.id,
      text: t.text,
      completed: t.completed ?? false,
      priority: t.priority ?? 'medium',
      dueDate: t.dueDate ?? null,
      tags: t.tags ?? [],
    }))
  } catch {
    return []
  }
})
```

### index.css 정리
Vite 템플릿 기본 스타일을 제거하고 최소한의 리셋 스타일만 유지.

## 배운 점
1. **데이터 스키마 변경 시 마이그레이션은 필수**: 타입에 필드를 추가할 때, 기존에 저장된 데이터를 어떻게 처리할지 반드시 함께 고려해야 한다.
2. **빌드/테스트 통과 ≠ 정상 동작**: 단위 테스트에서는 항상 새 데이터로 테스트하기 때문에 이 문제를 잡지 못했다. 실제 사용 환경(기존 데이터가 있는 브라우저)에서의 테스트가 중요하다.
3. **템플릿 보일러플레이트 정리**: 프로젝트 초기에 템플릿의 기본 CSS를 정리해야 나중에 예상치 못한 스타일 충돌을 피할 수 있다.

## 관련 커밋
- `48ffdc4` — fix: 앱 화면 미표시 버그 수정

## 태그
`데이터-마이그레이션` `localStorage` `런타임-에러` `스키마-변경` `CSS-충돌`
