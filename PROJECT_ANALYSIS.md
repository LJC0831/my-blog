# 프로젝트 아키텍처 개요

## 1. 프로젝트 개요
Next.js 기반의 개인 기술 블로그 및 포트폴리오 프론트엔드 프로젝트입니다.

- **프론트엔드 (Frontend)**: Next.js 14 (Pages Router), Tailwind CSS, React Quill
- **백엔드 (Backend)**: 별도 Node.js (Express) API 서버와 REST API로 통신
- **배포 (Hosting)**: Vercel (CDN 캐싱 적용)

---

## 2. 주요 구성

### 프론트엔드 구조
- **API 연동**: `pages/api/` 내 모듈을 통해 백엔드 블로그 API와 통신합니다. (`NEXT_PUBLIC_API_URL` 환경변수로 엔드포인트 설정 가능)
- **에디터**: `react-quill` 기반 리치 텍스트 편집 및 이미지 업로드 기능을 제공합니다.
- **성능 최적화**: SSR 페이지(`posts/[id]`, `BoardList`, `sitemap.xml`, `rss.xml`)에 Vercel Edge `Cache-Control` 헤더를 적용하고, 클라우드 스토리지 이미지를 직접 서빙합니다.

### 데이터 및 미디어 저장
- **DB**: 관계형 데이터베이스(MariaDB)에 게시글·카테고리·소개글 데이터를 저장합니다.
- **Storage**: 백엔드에서 `sharp`로 리사이징 및 압축된 이미지를 클라우드 오브젝트 스토리지에 저장합니다.
