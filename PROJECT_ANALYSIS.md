# 프로젝트 통합 분석 리포트

## 1. 프로젝트 개요
이 프로젝트는 Next.js 기반의 개인 블로그와 이를 지원하는 Node.js 백엔드 서버로 구성되어 있습니다. 백엔드 서버는 블로그 외에도 여러 독립적인 서비스(채팅, 메모 등)를 통합 관리하는 구조입니다.

- **프론트엔드 (Frontend)**: `next.js\my-blog`
  - 기술 스택: Next.js 14 (Pages Router), MUI, React Quill
  - 주요 목적: 개인 포트폴리오 및 기술 블로그 게시
- **백엔드 (Backend)**: `VUE2\backEnd_nodeJs`
  - 기술 스택: Node.js (Express), MariaDB, Google Cloud Storage
  - **블로그 전용 로직**: `blog-router.js` (블로그의 모든 API(/api/blog/...)를 담당)
  - 기타 모듈: 채팅(`chat-router.js`), 분실물(`item-router.js`), 레시피(`fridge/`) 등 독립 서비스 포함

---

## 2. 블로그 핵심 아키텍처 (Blog Specific)

### 프론트엔드 구조
- **API 연동**: `pages/api/` 폴더 내의 파일들(`Intro_api.js`, `BoardList_api.js` 등)이 백엔드의 `blog-router.js`와 통신합니다.
- **에디터**: `react-quill`을 사용하여 풍부한 텍스트 편집 기능을 제공하며, 이미지 업로드 시 백엔드를 거쳐 Google Cloud Storage에 저장됩니다.

### 백엔드 구조 (`blog-router.js`)
- **API 집중**: 블로그와 관련된 모든 CRUD 로직이 이 하나의 파일에 정의되어 있어 관리가 용이합니다.
- **이미지 최적화**: `sharp` 라이브러리를 사용해 업로드된 이미지를 리사이징 및 압축(JPEG 80% 품질)하여 저장 공간과 로딩 속도를 최적화합니다.
- **보안 및 제한**: `express-rate-limit`을 통해 블로그 API 호출 횟수를 제한하여 비정상적인 접근을 방지합니다.

---

## 3. 데이터베이스 및 스토리지
- **DB**: MariaDB의 `blog` 데이터베이스를 주로 사용합니다. (`board`, `board_list`, `board_comment`, `intro` 테이블 등)
- **Storage**: Google Cloud Storage (`ljc_frontend` 버킷)를 사용하여 포스팅 내 이미지와 썸네일을 영구 저장합니다.

---
*마지막 업데이트: 2026-04-18*
