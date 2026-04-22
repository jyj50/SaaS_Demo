# DI-SaaS RAG Demo

현재 이 저장소의 메인 실행 대상은 `frontend`의 Vite + React 앱입니다.  
루트의 Python 코드는 아직 프론트엔드와 연결되지 않은 최소 스텁 상태입니다.

## 현재 상태

- 메인 UI는 `frontend`에서 실행됩니다.
- 라우팅은 `react-router-dom` 기반입니다.
- 스타일은 Tailwind CSS v4를 사용합니다.
- 아이콘은 `lucide-react`, 차트는 `recharts`를 사용합니다.
- 루트 `main.py`는 현재 `"Hello from saas-demo!"`를 출력하는 테스트용 파일입니다.

## 요구 사항

- Node.js 20 이상 권장
- npm
- Python 3.10 이상

## 실행 방법

### 1. 프론트엔드 실행

프로젝트 루트에서 아래 순서로 실행합니다.

```bash
cd frontend
npm install
npm run dev
```

기본 개발 서버 주소:

```text
http://localhost:5173
```

### 2. 프론트엔드 빌드

```bash
cd frontend
npm run build
```

참고:

- 환경에 따라 `@tailwindcss/oxide` 네이티브 모듈 로딩 문제로 `vite build`가 실패할 수 있습니다.
- 개발 서버 기준 화면 확인은 가능하지만, 배포 빌드는 별도 환경 점검이 필요할 수 있습니다.

### 3. 프론트엔드 프리뷰

```bash
cd frontend
npm run preview
```

### 4. 루트 Python 스텁 실행

현재 루트 Python 코드는 프론트엔드와 연결되지 않은 상태입니다.

```bash
python main.py
```

## 현재 라우트

`frontend/src/App.jsx`에서 공통 `Layout`을 적용한 뒤 아래 라우트를 렌더링합니다.

- `/` → `MainDashboard`
- `/upload` → `DocumentUpload`
- `/parsing` → `ParsingStatus`
- `/result` → `ParsingResultViewer`
- `/chat` → `RAGChatbot`
- `/billing` → `BillingDashboard`

## 현재 구조

```text
SaaS_Demo/
├─ main.py
├─ pyproject.toml
├─ README.md
└─ frontend/
   ├─ package.json
   ├─ vite.config.js
   ├─ public/
   └─ src/
      ├─ App.jsx
      ├─ index.css
      ├─ main.jsx
      ├─ components/
      │  └─ layout/
      │     ├─ Layout.jsx
      │     └─ Sidebar.jsx
      ├─ pages/
      │  ├─ MainDashboard.jsx
      │  ├─ DocumentUpload.jsx
      │  ├─ ParsingStatus.jsx
      │  ├─ ParsingResultViewer.jsx
      │  ├─ RAGChatbot.jsx
      │  └─ BillingDashboard.jsx
      └─ screens/
         ├─ MainDashboard.jsx
         ├─ DocumentUpload.jsx
         ├─ ParsingStatus.jsx
         ├─ ParsingResultViewer.jsx
         ├─ RAGChatbot.jsx
         └─ BillingDashboard.jsx
```

## 화면 구조 규칙

- `App.jsx`가 공통 `Layout`을 한 번만 적용합니다.
- `src/screens/*`는 화면 본문만 렌더링합니다.
- `src/pages/*`는 현재 `src/screens/*`를 재-export하는 얇은 라우트 래퍼 역할입니다.

새 화면을 추가할 때는 아래 순서를 권장합니다.

```text
1. src/screens/새화면.jsx 생성
2. src/pages/새화면.jsx에서 screens 파일 재-export
3. src/App.jsx에 라우트 추가
```

중요:

- `screens` 내부에서 `Layout`을 다시 감싸면 레이아웃이 이중 적용되어 화면이 오른쪽으로 밀릴 수 있습니다.
- 공통 사이드바와 본문 여백은 `Layout.jsx` 기준으로만 관리합니다.

## 현재 주요 UI 구성

- 좌측 고정 사이드바
- 대시보드
- 문서 업로드
- 파싱 상태
- 파싱 결과 뷰어
- RAG 챗봇
- 구독 관리

## 사용 라이브러리

- `react`
- `react-dom`
- `react-router-dom`
- `lucide-react`
- `recharts`
- `tailwindcss`
- `@tailwindcss/vite`
- `vite`

## 참고 파일

- 라우팅: `frontend/src/App.jsx`
- 공통 레이아웃: `frontend/src/components/layout/Layout.jsx`
- 사이드바: `frontend/src/components/layout/Sidebar.jsx`
- Tailwind 진입점: `frontend/src/index.css`
- Vite 설정: `frontend/vite.config.js`
# SaaS_Demo
