# 방화벽 로그 모니터링 시스템

방화벽 로그를 실시간으로 수집, 저장, 분석하고 모니터링 및 알림 기능을 제공하는 웹 관리자 페이지

---

## 프로젝트 개요

**버전**: 1.0.0
**상태**: Phase 1 완료 ✅
**최종 업데이트**: 2024

### 기술 스택

- **Backend**: Python FastAPI + SQLAlchemy + SQLite
- **Frontend**: Next.js 14 + Tailwind CSS + JavaScript
- **Database**: SQLite (aiosqlite)

---

## 빠른 시작

### 백엔드 실행

```bash
cd backend
python -m pip install -r requirements.txt
uvicorn main:app --reload
```

서버: http://localhost:8000
API 문서: http://localhost:8000/docs

### 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

서버: http://localhost:3000

**자세한 설명**: [QUICKSTART.md](QUICKSTART.md) 참조

---

## 프로젝트 구조

```
module_no_2/
├── backend/          # FastAPI 백엔드
│   ├── app/
│   │   ├── api/      # API 엔드포인트
│   │   ├── core/     # 설정 및 DB
│   │   ├── models/   # 데이터베이스 모델
│   │   └── schemas/  # Pydantic 스키마
│   └── main.py       # 앱 진입점
├── frontend/         # Next.js 프론트엔드
│   ├── src/
│   │   ├── app/      # App Router 페이지
│   │   ├── components/ # React 컴포넌트
│   │   └── lib/      # 유틸리티 & API
│   └── package.json
└── database/         # SQLite 데이터베이스
```

---

## 주요 기능 (Phase 별)

### ✅ Phase 1: 프로젝트 초기화 (완료)
- [x] Feature 1.1: FastAPI 백엔드 프로젝트 초기화
- [x] Feature 1.2: Next.js 프론트엔드 프로젝트 초기화

### 🚧 Phase 2: 데이터베이스 설계 (예정)
- [ ] Feature 2.1: 방화벽 로그 테이블 스키마
- [ ] Feature 2.2: SQLAlchemy 모델 및 CRUD

### 📋 Phase 3: 로그 수집 및 저장 (예정)
- [ ] Feature 3.1: 로그 수집 API
- [ ] Feature 3.2: 배치 처리

### 📊 Phase 4: 로그 조회 및 필터링 (예정)
- [ ] Feature 4.1: 로그 목록 API
- [ ] Feature 4.2: 고급 필터링
- [ ] Feature 4.3: 페이지네이션

### 📈 Phase 5: 통계 및 대시보드 (예정)
- [ ] Feature 5.1: 통계 API
- [ ] Feature 5.2: 대시보드 UI

### 📡 Phase 6: 실시간 모니터링 (예정)
- [ ] Feature 6.1: WebSocket 연결
- [ ] Feature 6.2: 실시간 로그 스트리밍

### 🔔 Phase 7: 알림 시스템 (예정)
- [ ] Feature 7.1: 알림 규칙 관리
- [ ] Feature 7.2: 이메일 알림

### 🔐 Phase 8: 인증 및 권한 (예정)
- [ ] Feature 8.1: 사용자 인증
- [ ] Feature 8.2: 역할 기반 권한

---

## API 엔드포인트

### 현재 구현된 엔드포인트

| 엔드포인트 | 메서드 | 설명 |
|-----------|--------|------|
| `/` | GET | API 정보 |
| `/api/v1/health` | GET | 헬스체크 |
| `/docs` | GET | Swagger UI |
| `/redoc` | GET | ReDoc |

---

## 개발 환경

### 시스템 요구사항

- Python 3.8 이상
- Node.js 18 이상
- npm 또는 yarn

### 환경 변수

**Backend** (`backend/.env`):
```
APP_NAME="방화벽 로그 모니터링 시스템"
DEBUG=True
DATABASE_URL=sqlite+aiosqlite:///./database/firewall_logs.db
CORS_ORIGINS=["http://localhost:3000"]
```

**Frontend** (`frontend/.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 문서

- **[QUICKSTART.md](QUICKSTART.md)**: 빠른 시작 가이드
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)**: 구현 상세 문서
- **[CLAUDE.md](CLAUDE.md)**: Claude Code 가이드

---

## 스크린샷

### 홈 페이지
- 환영 메시지 카드
- 3개 퀵 액션 (대시보드, 로그 관리, 시스템 설정)
- 시스템 상태 대시보드

### 레이아웃
- 헤더: 로고, 알림, 사용자 메뉴
- 사이드바: 6개 네비게이션 메뉴
- 푸터: 저작권 및 링크

---

## 개발 진행 상황

**Phase 1**: ✅ 100% (2/2 features)
**Phase 2**: ⏳ 0% (0/2 features)
**전체 진행률**: 🔵 12.5% (2/16 features)

---

## 라이선스

Copyright © 2024 방화벽 로그 모니터링 시스템. All rights reserved.

---

## 기여

프로젝트 관리자에게 문의하세요.

---

## 지원

- **문서**: 프로젝트 내 Markdown 파일 참조
- **API 문서**: http://localhost:8000/docs
- **이슈**: GitHub Issues

---

**Happy Coding!** 🚀
