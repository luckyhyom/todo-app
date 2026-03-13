# Project: Todo App

## 개요
React + Vite + TypeScript 기반 Todo 앱 프로젝트.

## 에이전트 작업 규칙

### 작업 시작 전 필수 확인
1. **PLAN.md**를 먼저 읽어서 전체 구현 계획과 현재 단계를 파악한다.
2. **PROGRESS.md**를 읽어서 어디까지 완료되었는지, 다음에 무엇을 해야 하는지 확인한다.
3. 두 파일의 내용을 기반으로 작업을 시작한다.

### 커밋 규칙
- **최소 단위 커밋**: 하나의 기능 또는 하나의 변경 단위로 커밋한다.
- 커밋 메시지는 한국어로 작성하되, conventional commit 형식을 따른다.
  - 예: `feat: 할 일 추가 기능 구현`, `fix: 완료 토글 버그 수정`
- **커밋 후 반드시 PROGRESS.md를 업데이트하고 함께 커밋한다.**

### PLAN.md 관리
- 전체 구현 계획을 담는다.
- 각 단계별 목표와 세부 작업을 정의한다.
- 계획이 변경되면 PLAN.md를 업데이트한다.
- Phase가 완료되면 ✅ 표시를 추가한다.

### PROGRESS.md 관리
- 완료된 작업에 ✅를 표시한다.
- 현재 진행 중인 작업에 🔄를 표시한다.
- 미완료 작업에 ⬜를 표시한다.
- 작업 완료 시 날짜를 기록한다.
- **매 커밋 시 PROGRESS.md를 반드시 업데이트한다.**

### 테크니컬 리포트 (docs/technical-reports/)
- 버그 수정, 장애 대응 등 이슈 해결 시 리포트를 작성한다.
- `TEMPLATE.md`의 포맷을 따른다.
- 파일명: `TR-{번호}-{간단한-설명}.md` (예: `TR-001-blank-screen-after-v2-migration.md`)
- 번호는 순차 증가한다.
- 리포트에는 증상, 원인 분석, 해결 방법, 배운 점을 반드시 포함한다.

## 기술 스택
- React 19
- Vite 8
- TypeScript
- Vitest + React Testing Library (단위 테스트)
- @dnd-kit (드래그 앤 드롭)

## Node.js
- Node 20 이상 필요 (.nvmrc 참고)
- `source ~/.nvm/nvm.sh && nvm use 24` 로 전환

## 프로젝트 구조
```
todo-app/
├── src/
│   ├── types.ts              # Todo, FilterType, Priority 타입 정의
│   ├── App.tsx               # 메인 앱 컴포넌트
│   ├── App.css               # 앱 스타일
│   ├── App.test.tsx           # App 통합 테스트
│   ├── main.tsx              # 엔트리 포인트
│   ├── index.css             # 글로벌 스타일
│   ├── test/
│   │   └── setup.ts          # Vitest 테스트 설정
│   └── components/
│       ├── TodoInput.tsx      # 할 일 입력 (텍스트 + 우선순위 + 마감일)
│       ├── TodoItem.tsx       # 할 일 항목 (편집, 태그, 드래그)
│       ├── TodoList.tsx       # 할 일 목록 (DnD 컨테이너)
│       ├── TodoFilter.tsx     # 필터 (전체/미완료/완료)
│       ├── SortableTodoItem.tsx # DnD 래퍼
│       └── *.test.tsx         # 컴포넌트 단위 테스트
├── docs/
│   └── technical-reports/    # 이슈 해결 리포트
│       ├── TEMPLATE.md
│       └── TR-001-*.md
├── CLAUDE.md                 # 이 파일
├── PLAN.md                   # 구현 계획
└── PROGRESS.md               # 진행 상황
```

## 테스트 실행
```bash
source ~/.nvm/nvm.sh && nvm use 24
npx vitest run          # 단위 테스트
npm run test:e2e        # E2E (Playwright, 아직 미구현)
```
