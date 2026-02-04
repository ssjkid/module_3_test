# 방화벽 로그 모니터링 시스템 - Quick Start Guide

## 시스템 요구사항

- Python 3.8 이상
- Node.js 18 이상
- npm 또는 yarn

---

## 1. 백엔드 설정 및 실행

### 1.1 의존성 설치

```bash
cd backend
python -m pip install -r requirements.txt
```

### 1.2 환경 변수 확인

`.env` 파일이 이미 생성되어 있습니다. 필요시 수정:

```bash
# backend/.env
APP_NAME="방화벽 로그 모니터링 시스템"
DEBUG=True
DATABASE_URL=sqlite+aiosqlite:///./database/firewall_logs.db
CORS_ORIGINS=["http://localhost:3000","http://127.0.0.1:3000"]
```

### 1.3 개발 서버 실행

```bash
# 방법 1: uvicorn 직접 실행
uvicorn main:app --reload

# 방법 2: Python 스크립트로 실행
python main.py
```

### 1.4 백엔드 확인

서버가 실행되면 다음 URL에 접속:

- **API 문서 (Swagger)**: http://localhost:8000/docs
- **API 문서 (ReDoc)**: http://localhost:8000/redoc
- **헬스체크**: http://localhost:8000/api/v1/health

예상 출력:
```
🚀 방화벽 로그 모니터링 시스템 v1.0.0 시작
📚 API 문서: http://0.0.0.0:8000/docs
INFO:     Uvicorn running on http://0.0.0.0:8000
```

---

## 2. 프론트엔드 설정 및 실행

### 2.1 의존성 설치

```bash
cd frontend
npm install
```

### 2.2 환경 변수 확인

`.env.local` 파일이 이미 생성되어 있습니다. 필요시 수정:

```bash
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 2.3 개발 서버 실행

```bash
npm run dev
```

### 2.4 프론트엔드 확인

브라우저에서 http://localhost:3000 접속

예상 화면:
- ✅ 헤더 (로고, 알림, 사용자 메뉴)
- ✅ 사이드바 (6개 네비게이션 메뉴)
- ✅ 홈 페이지 (환영 메시지, 3개 카드, 시스템 상태)
- ✅ 푸터 (저작권, 링크)

---

## 3. 통합 테스트

### 3.1 두 서버 동시 실행

**터미널 1 (백엔드)**:
```bash
cd backend
uvicorn main:app --reload
```

**터미널 2 (프론트엔드)**:
```bash
cd frontend
npm run dev
```

### 3.2 API 연결 테스트

브라우저 개발자 도구 콘솔에서:

```javascript
// API 헬스체크
fetch('http://localhost:8000/api/v1/health')
  .then(res => res.json())
  .then(data => console.log(data))
```

예상 응답:
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2024-01-01T12:00:00",
  "version": "1.0.0",
  "environment": "development"
}
```

---

## 4. 프로젝트 구조

```
module_no_2/
├── backend/              # FastAPI 백엔드
│   ├── app/
│   │   ├── api/          # API 엔드포인트
│   │   ├── core/         # 설정 및 DB
│   │   ├── models/       # DB 모델 (Phase 2)
│   │   └── schemas/      # Pydantic 스키마 (Phase 2)
│   ├── main.py           # 앱 진입점
│   └── requirements.txt  # Python 의존성
├── frontend/             # Next.js 프론트엔드
│   ├── src/
│   │   ├── app/          # App Router 페이지
│   │   ├── components/   # React 컴포넌트
│   │   └── lib/          # 유틸리티 & API 클라이언트
│   ├── package.json      # npm 의존성
│   └── tailwind.config.js # Tailwind 설정
└── database/             # SQLite 데이터베이스
```

---

## 5. 주요 기능

### 백엔드 API

| 엔드포인트 | 메서드 | 설명 |
|-----------|--------|------|
| `/` | GET | API 정보 |
| `/docs` | GET | Swagger UI |
| `/redoc` | GET | ReDoc |
| `/api/v1/health` | GET | 헬스체크 |

### 프론트엔드 페이지

| 경로 | 설명 |
|------|------|
| `/` | 홈 페이지 |
| `/dashboard` | 대시보드 (Phase 2) |
| `/logs` | 로그 목록 (Phase 2) |
| `/monitoring` | 실시간 모니터링 (Phase 3) |
| `/statistics` | 통계 (Phase 4) |
| `/notifications` | 알림 설정 (Phase 5) |
| `/settings` | 설정 (Phase 6) |

---

## 6. 개발 명령어

### 백엔드

```bash
# 개발 서버 (자동 리로드)
uvicorn main:app --reload

# 프로덕션 서버
uvicorn main:app --host 0.0.0.0 --port 8000

# 의존성 업데이트
pip install -r requirements.txt --upgrade
```

### 프론트엔드

```bash
# 개발 서버
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버
npm run start

# 린트 검사
npm run lint
```

---

## 7. 트러블슈팅

### 백엔드 이슈

**문제**: `pip: command not found`
```bash
# 해결: python -m pip 사용
python -m pip install -r requirements.txt
```

**문제**: 포트 8000이 이미 사용 중
```bash
# 해결: 다른 포트 사용
uvicorn main:app --reload --port 8001
```

**문제**: CORS 에러
```bash
# 해결: backend/.env에서 CORS_ORIGINS 확인
CORS_ORIGINS=["http://localhost:3000"]
```

### 프론트엔드 이슈

**문제**: `npm install` 실패
```bash
# 해결: 캐시 클리어
npm cache clean --force
npm install
```

**문제**: Tailwind CSS 미적용
```bash
# 해결: globals.css 확인
# @tailwind base;
# @tailwind components;
# @tailwind utilities;
```

**문제**: API 연결 실패
```bash
# 해결: .env.local 확인
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 8. 다음 단계

### Phase 2: 데이터베이스 설계 및 구현
- Feature 2.1: 방화벽 로그 테이블 스키마
- Feature 2.2: SQLAlchemy 모델 및 CRUD

### Phase 3: 로그 수집 및 저장
- Feature 3.1: 로그 수집 API
- Feature 3.2: 배치 처리

### Phase 4: 로그 조회 및 필터링
- Feature 4.1: 로그 목록 API
- Feature 4.2: 고급 필터링
- Feature 4.3: 페이지네이션

---

## 9. 도움말

### 문서
- FastAPI 문서: https://fastapi.tiangolo.com/
- Next.js 문서: https://nextjs.org/docs
- Tailwind CSS 문서: https://tailwindcss.com/docs

### API 문서
- 백엔드 실행 후 http://localhost:8000/docs 참조

### 지원
- 이슈 리포트: GitHub Issues
- 문의: 프로젝트 관리자

---

**현재 버전**: v1.0.0
**마지막 업데이트**: 2024
**상태**: Phase 1 완료 ✅
