# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

방화벽 로그 모니터링 웹 어드민 페이지

**기술 스택:**
- Frontend: Next.js + Tailwind CSS + JavaScript
- Backend: Python FastAPI
- Database: SQLite

## 프로젝트 구조

```
module_no_2/
├── frontend/          # Next.js 프론트엔드 애플리케이션
│   ├── src/
│   │   ├── app/      # App Router 페이지
│   │   ├── components/ # 재사용 가능한 컴포넌트
│   │   └── lib/      # 유틸리티 및 API 클라이언트
│   └── public/       # 정적 파일
├── backend/          # FastAPI 백엔드 애플리케이션
│   ├── app/
│   │   ├── api/      # API 엔드포인트
│   │   ├── models/   # 데이터베이스 모델
│   │   ├── schemas/  # Pydantic 스키마
│   │   └── core/     # 설정 및 유틸리티
│   └── main.py       # FastAPI 애플리케이션 진입점
└── database/         # SQLite 데이터베이스 파일
```

## 개발 명령어

### Frontend (Next.js)
```bash
cd frontend
npm install              # 의존성 설치
npm run dev             # 개발 서버 실행 (http://localhost:3000)
npm run build           # 프로덕션 빌드
npm run start           # 프로덕션 서버 실행
npm run lint            # ESLint 실행
```

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt    # 의존성 설치
uvicorn main:app --reload         # 개발 서버 실행 (http://localhost:8000)
uvicorn main:app --host 0.0.0.0 --port 8000  # 프로덕션 서버 실행
```

API 문서는 서버 실행 후 다음 주소에서 확인 가능:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 아키텍처 특징

### Frontend
- Next.js App Router 사용
- Tailwind CSS로 스타일링
- 백엔드 API와 통신을 위한 fetch/axios 클라이언트

### Backend
- FastAPI로 RESTful API 구현
- SQLite를 ORM(SQLAlchemy 등) 또는 직접 쿼리로 연결
- CORS 설정으로 프론트엔드와 통신
- 방화벽 로그 데이터 CRUD 및 모니터링 기능

### Database
- SQLite 파일 기반 데이터베이스
- 방화벽 로그 저장 및 조회 최적화
