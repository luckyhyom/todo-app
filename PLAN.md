# Todo App 구현 계획

---

## v1 (완료)

### Phase 1: 기본 기능 ✅
### Phase 2: 데이터 영속성 ✅
### Phase 3: UX 개선 ✅
### Phase 4: 단위 테스트 ✅

---

## v2

### Phase 5: TypeScript 전환 ✅
15. 프로젝트 TypeScript 설정 (tsconfig, vite config)
16. 기존 .jsx → .tsx 전환 (App, 컴포넌트, 테스트)
17. Todo 타입 정의 및 적용

### Phase 6: 기능 확장 — 할 일 수정 ✅
18. TodoItem 인라인 편집 기능
19. 편집 관련 테스트 추가

### Phase 7: 기능 확장 — 우선순위 ✅
20. Todo에 priority 필드 추가 (high/medium/low)
21. 우선순위 선택 UI
22. 우선순위별 시각적 구분
23. 우선순위 관련 테스트

### Phase 8: 기능 확장 — 마감일 ✅
24. Todo에 dueDate 필드 추가
25. 날짜 선택 UI
26. 마감 임박/초과 시각적 표시
27. 마감일 관련 테스트

### Phase 9: 기능 확장 — 카테고리/태그 ✅
28. 태그 모델 및 UI 추가
29. 태그별 필터링
30. 태그 관련 테스트

### Phase 10: 기능 확장 — 드래그 앤 드롭 ✅
31. @dnd-kit 라이브러리 도입
32. TodoList 드래그 정렬 구현
33. 정렬 순서 localStorage 저장
34. DnD 관련 테스트

### Phase 11: 상태 관리
35. Zustand 도입
36. Todo 상태를 store로 마이그레이션
37. 기존 테스트 업데이트

### Phase 12: 다크 모드
38. CSS 변수 기반 테마 시스템
39. 다크/라이트 토글 UI
40. 시스템 설정 연동 (prefers-color-scheme)

### Phase 13: Backend API
41. Express + SQLite 백엔드 세팅
42. REST API 설계 및 구현 (CRUD)
43. 프론트엔드를 API 연동으로 전환
44. 백엔드 단위 테스트

### Phase 14: E2E 테스트
45. Playwright 세팅
46. 주요 사용자 흐름 E2E 테스트
47. CI에서 E2E 실행 설정

### Phase 15: CI/CD
48. GitHub Actions 워크플로우 (lint + test + build)
49. E2E 테스트 CI 통합
