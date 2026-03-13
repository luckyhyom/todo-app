# Todo App

React + Vite 기반의 할 일 관리 앱입니다.

## 요구 사항

- Node.js 20 이상 (`.nvmrc` 참고)

nvm을 사용하는 경우:

```bash
nvm use
```

## 설치

```bash
npm install
```

## 앱 실행

### 개발 서버

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

### 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 테스트

### 단위 테스트 (Vitest + React Testing Library)

```bash
# 한 번 실행
npm test

# watch 모드 (파일 변경 시 자동 재실행)
npm run test:watch
```

### E2E 테스트 (Playwright)

```bash
npm run test:e2e
```

## 린트

```bash
npm run lint
```

## 주요 기능

- 할 일 추가 / 삭제
- 완료 / 미완료 토글
- 필터링 (전체 / 미완료 / 완료)
- localStorage를 통한 데이터 영속성
