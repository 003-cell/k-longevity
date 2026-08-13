# K-LONGEVITY | Korea Medical & Longevity Platform

## 프로젝트 개요
- **이름**: K-LONGEVITY
- **목표**: 한국 의료 관광 및 장수 플랫폼 (IDEAFIRST)
- **기술 스택**: Hono + Cloudflare Pages + Vite
- **배포 플랫폼**: Cloudflare Pages

## 주요 기능
- 🌏 **8개 언어 지원**: KO, EN, JA, ZH, MN, VI, AR, TH (아랍어 RTL 포함)
- 🏥 **4가지 프로그램**: 줄기세포, 심미 피부과, 건강검진, 장수 케어
- 📋 **상담 신청 폼**: mailto 방식 (ko.longevity@gmail.com)
- 🔐 **관리자 패널**: 비밀번호 보호, 콘텐츠 편집, 데이터 관리
- 📱 **반응형 디자인**: 모바일/태블릿/데스크탑 지원

## 관리자 패널
- **접속**: `#admin` 또는 하단 "관리자" 링크
- **기본 비밀번호**: `kl-admin-2026`
- **기능**:
  - 상담 문의 DB (CSV 내보내기)
  - 언어별 콘텐츠 편집기 (JSON 내보내기/가져오기)
  - 연락처 설정
  - 백업/복원

## URL 구조
| 경로 | 설명 |
|------|------|
| `/` | 메인 페이지 |
| `/#top` | 히어로 섹션 |
| `/#why` | 왜 K-LONGEVITY인가 |
| `/#programs` | 프로그램 소개 |
| `/#journey` | 여정 안내 |
| `/#network` | 글로벌 네트워크 |
| `/#consult` | 상담 신청 |
| `/#admin` | 관리자 패널 |

## 데이터 아키텍처
- **저장소**: 브라우저 localStorage (서버리스)
- **상담 폼**: mailto 방식 (백엔드 불필요)
- **콘텐츠**: JSON 형식 localStorage 저장

## 로컬 개발
```bash
npm run build      # Vite 빌드
pm2 start ecosystem.config.cjs  # PM2로 시작
# http://localhost:3000 접속
```

## 배포
```bash
npm run deploy     # Cloudflare Pages 배포
```

## 배포 상태
- **플랫폼**: Cloudflare Workers (Genspark Hosted)
- **프로덕션 URL**: https://b2ac2425-42e1-4c11-a686-a64b3efd44ed.vip.gensparksite.com
- **상태**: ✅ 운영 중
- **마지막 업데이트**: 2026-08-13
