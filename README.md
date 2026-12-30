# K-LONGEVITY | Korea Medical & Longevity Platform

## 프로젝트 개요
- **이름**: K-LONGEVITY
- **목표**: 한국 의료 관광 및 장수 플랫폼 (IDEAFIRST)
- **기술 스택**: Hono + Cloudflare Workers(정적 자산 포함) + Vite
- **배포 플랫폼**: Cloudflare Workers (GitHub 연동 자동 배포)

## 주요 기능
- 🌏 **8개 언어 지원**: KO, EN, JA, ZH, MN, VI, AR, TH (아랍어 RTL 포함)
- 🏥 **4가지 프로그램**: 줄기세포, 심미 피부과, 건강검진, 장수 케어
- 📋 **상담 신청 폼**: 서버(Cloudflare D1) 저장 — `POST /api/consult`. 서버 저장 실패 시에만 mailto 폴백
- 🔐 **관리자 패널**: 서버 측 비밀번호 인증(`ADMIN_PASSWORD`), 전체 문의 조회·CSV, 콘텐츠 미리보기 편집
- 📊 **해외환자 공식 통계 섹션 (`#news`)**: 보건복지부·KHIDI 공식 연간 통계 (KPI, 연도별/국적별/진료과별/지역별 차트), 8개 언어
- 💬 **Reddit 블록 (선택)**: `/api/reddit-news`로 실제 게시글을 가져올 수 있을 때만 표시 (불가 시 `source: unavailable`, 가짜 데이터 없음)
- 🔎 **네이버 서치어드바이저 소유확인 주소**: `/naverfc7fc983d5795dbe9fac3db667e4de87.html` (`src/index.tsx` 라우트, 삭제 금지)
- 📱 **반응형 디자인**: 모바일/태블릿/데스크탑 지원

## 관리자 패널
- **접속**: `#admin` 또는 하단 ⚙ 링크
- **비밀번호**: 서버 환경변수(Secret) `ADMIN_PASSWORD`. **저장소·코드에 비밀번호를 적지 않습니다.**
  - 설정/변경: Cloudflare 대시보드 → 프로젝트 → Settings → Variables and Secrets → 저장 후 재배포
  - 미설정 상태에서는 관리자 로그인이 불가합니다(503)
- **기능**:
  - 상담 문의 DB: 모든 방문자의 문의 조회, 개별 삭제, CSV 내보내기 (서버 저장)
  - 언어별 콘텐츠 편집기 / 연락처 설정 / 백업·복원: **해당 브라우저에서만 적용되는 미리보기**. 전체 반영은 JSON을 내보내 저장소에 반영 후 배포

## 해외환자 통계 데이터 (중요)
- **일별 입국 환자 수는 공개 데이터가 없습니다.** 공식 통계는 연 1회(보건복지부/KHIDI) 발표됩니다.
- 표시 데이터: 2025년 외국인환자 2,011,822명(2024년 1,170,467명), 누적 약 706만 명, 201개국 등
- `일평균`은 연간 환자 수 ÷ 365로 계산한 **자체 계산값**이며 공식 일별 집계가 아님 (화면에도 명시)
- `≈` 표시는 만 명 단위로만 공개된 반올림 수치
- **연 1회 갱신**: `public/index.html`의 `DATA` 객체(스크립트 상단)와 출처 링크를 수정 후 재배포
- 출처: 보건복지부 보도자료(2026-04-24), KHIDI 외국인환자 통계 보고서

## 아티클 (SEO/GEO)
- 위치: `src/content/*.ts` (글 1편 = 파일 1개), 등록: `src/content/index.ts`의 `ALL_ARTICLES`
- `date`가 미래(KST 기준)이면 해당 날짜가 되기 전까지 `/articles`, 사이트맵, RSS, 홈에 노출되지 않음 (예약 공개)
- 서버 렌더링 HTML + JSON-LD(Article/FAQPage/BreadcrumbList), 핵심요약(Key takeaways), FAQ, 출처 목록
- 경로: `/articles`, `/articles/:slug`, `/sitemap.xml`, `/feed.xml`, `/robots.txt`(AI 크롤러 허용), `/llms.txt`
- 알 수 없는 경로는 404 반환
- 새 글 추가 → `main` 병합 시 자동 배포 (공개 시점은 `date`로 제어)
- 이미지: 글마다 대표 이미지(`cover`, `public/static/articles/<slug>.webp`, `scripts/make_article_covers.py` 로 생성한 글자 없는 자체 제작 일러스트)와 본문 도해(`<figure class="fig">` 인라인 SVG, 번역본에도 포함). 실제 시술·환자·병원 사진은 쓰지 않음. 규칙은 `docs/ARTICLE_PLAYBOOK.md` 3-1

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
- **상담 문의**: Cloudflare D1 `k-longevity-inquiries` (바인딩 `DB`, `wrangler.jsonc`). 테이블 `inquiries`는 첫 저장 시 자동 생성
- **API** (`src/inquiries.ts`)
  - `POST /api/consult` — 문의 저장 (이름·이메일 필수, 길이 제한, 허니팟 스팸 차단)
  - `GET /api/admin/inquiries`, `DELETE /api/admin/inquiries/:id` — `Authorization: Bearer <ADMIN_PASSWORD>`
- **환경변수(Secret)**: `ADMIN_PASSWORD`(필수), `NOTIFY_WEBHOOK_URL`(선택, 새 문의 시 Slack 호환 웹훅 알림)
- **콘텐츠 미리보기 수정값**: 브라우저 localStorage (해당 브라우저 한정)

## 로컬 개발
```bash
npm ci
npm run build
echo "ADMIN_PASSWORD=<로컬 테스트용 값>" > .dev.vars   # git에 올라가지 않음
npx wrangler dev --port 3000                         # 로컬 D1 사용
```

## 배포
- **원본**: GitHub `003-cell/k-longevity` (`main` = 운영)
- **방식**: Cloudflare Workers Builds(Git 연동) — `main`에 병합되면 자동 배포
- **빌드 설정**: Build command `npm run build`, Deploy command `npx wrangler deploy` (Worker 이름은 `wrangler.jsonc`의 `name`과 동일한 `k-longevity`)
- **수정 절차**: 작업 브랜치 → PR → 미리보기 확인 → `main` 병합
- **도메인**: `www.k-longevity.com` (DNS: 가비아)
- 네이버 서치어드바이저 소유확인 주소 `/naverfc7fc983d5795dbe9fac3db667e4de87.html` 는 `src/index.tsx` 라우트가 응답합니다 (라우트 삭제 금지)

## Partner clinics & doctors directory (added 2026-12-14)
- **Routes**: `/clinics` (ItemList), `/clinics/:slug` (MedicalClinic + Physician + FAQPage + BreadcrumbList JSON-LD). Unknown slug returns a real 404.
- **Data**: `src/clinics.ts` (typed `Clinic` / `Doctor` in `src/types.ts`). To add a clinic, append one object to `CLINICS`; sitemap, llms.txt, list page and home block update automatically.
- **Included (10)**: Sinsang PS, Nana PS, Onlymi, Easy Dongan, Goodline PS, Delight Dermatology, Dr. Petit Hongdae, Renewme (Hongje), Cheongdam Cell (Dr. Jo Chan-ho), Seoul Bright World Eye Clinic (서울밝은세상안과, Seoul doctors only; Busan branch omitted). The 서울밝은세상안과 address floor is ambiguous across sources - confirm on the official site.
- **Source policy**: each doctor carries `source: 'official' | 'public'`. "official" = taken from the clinic's own website; "public" = third-party public profile, shown with a badge asking visitors to confirm. No ratings, reviews or before/after photos are published (Korean medical advertising rules). Data last checked 2026-12-14.
- **Home**: `<!--LATEST_ARTICLES-->` placeholder now also receives a "Partner clinics" block; nav has a "Clinics" link.

## 8-language clinic pages & instant inquiry widget (added 2026-12-15)
- **Languages**: en (default, no prefix), ko, ja, zh, mn, vi, ar (RTL), th. Routes: `/clinics`, `/{lang}/clinics`, `/clinics/:slug`, `/{lang}/clinics/:slug`. `/en/...` -> 301, unknown lang -> 404. hreflang + x-default on every page and in `sitemap.xml`. Non-English pages carry an "AI-translated" note; the clinic's official site is the source of record.
- **Translation files**: `src/i18n/{lang}.json` (UI strings + translated clinic text). Regenerate after editing clinic text or UI strings: `node scripts/dump_clinics.mjs` (-> `scripts/clinics_en.json`), edit `scripts/ui_en.json`, then `python3 scripts/translate.py`. AI-generated; native-speaker review recommended (mn/ar/th especially). Articles remain English-only.
- **Inquiry widget** (`/kl-ui.js`, source `src/client/ui.js`): floating "Chat now" button + quick-contact block on every page (home, clinics, articles). Channels are configured in **`src/contact.ts`**; a channel with an empty value is hidden automatically.
  - `whatsapp` (international number digits only, e.g. `821012345678`) -> `wa.me` link with a prefilled message
  - `wechatId` -> copy-ID button (WeChat has no URL scheme); `lineId` -> LINE link
  - `kakaoUrl` (KakaoTalk open chat), `phone`, `email`, plus the `/#consult` form
- **TODO**: fill `whatsapp`, `wechatId` (and `lineId`) in `src/contact.ts`, then redeploy.

## CYL directory merge (added 2026-12-15)
- **Source**: `https://cyl.co.kr/static/data/clinics.json` (522 clinics, 1,315 doctors), snapshot kept in `scripts/cyl_raw.json`; normalised to `src/data/cyl.json` (compact records; Korean names romanised via `scripts/names_cyl.py`, addresses via `scripts/addr_cyl.py`). Build chain: `scripts/build_cyl.py` -> `names_cyl.py` -> `addr_cyl.py` -> `translate_cyl.py` (labels in 8 languages).
- **Merge** (`src/clinics.ts`): hand-checked clinics (10, official-site data) + 512 CYL-only clinics. Sinsang, Nana and Easy Dongan exist in both; the hand-checked data wins and only the CYL metadata (BEST order) is attached. `CLINICS` order = BEST (CYL order) -> official-checked -> rest.
- **BEST (changed 2026-12-15)**: BEST = K-LONGEVITY official partner (contracted) clinics = the hand-checked `CURATED` list in `src/clinics.ts`, shown first on `/clinics`, home and the widget with a "BEST · Official partner" badge. CYL's own BEST pinning is no longer used; all CYL-only clinics stay in the directory below, grouped by neighbourhood. To add or remove a partner, edit `CURATED`.
- **Compliance**: CYL star ratings are NOT copied (medical-ad rules). CYL clinic pages carry only name, area, address, doctors, position/specialty and treatment fields, plus a "compiled from CYL, please confirm with the clinic" disclaimer.
- **Pages**: `/clinics` (search box, BEST, official-checked, then 500+ clinics grouped by neighbourhood), `/clinics/<slug>` for all 522 in 8 languages; sitemap now ~4,200 URLs.
- **Refresh**: re-download the JSON, then re-run the scripts above.
- **Contact channels** (`src/contact.ts`): WhatsApp +82 10-6735-5659, WeChat `wxid_vcqg4nhcdrjk12`, KakaoTalk open chat, phone, email. LINE ID still empty (hidden).

## 대표 병원 이미지 (카드/상세/홈)
- 대상: 대표 병원 20곳 (BEST 11 + 공식 홈페이지 확인 9) — `HOME` 목록과 동일. 나머지 병원은 이미지 없음(목록이 가볍게 유지됨).
- 파일: `public/static/clinics/<slug>.webp` (800x600, 약 8~11KB). 사이트 톤(ivory/paper/clay/pine, Cormorant Garamond)으로 통일한 자체 제작 워드마크 타일.
- 생성: `python3 scripts/make_tiles.py` (병원 실제 사진/로고를 받으면 같은 파일명으로 교체하면 자동 반영).
- 적용: `/clinics` 카드, 병원 상세 상단, 홈 "Partner clinics" 블록, og:image / JSON-LD image.
- 주의: CYL 사이트의 배너/로고는 모델 인물 광고 배너, 타 병원 로고 혼입 등 문제가 있어 사용하지 않음. 실제 병원 사진·로고는 병원(또는 CYL) 사용 허락 후 교체 권장.

## 브랜드 아이덴티티 · 등록 정보 (2026-12-15)
- **아이덴티티**: K-LONGEVITY 명함 로고 기준 — 토프(taupe) `#726055` + 화이트, 얇은 기하학 산세리프(Jost). CSS 변수 이름(`--clay`, `--pine`, `--ivory` 등)은 유지하고 값만 변경: `--clay` = 브랜드 토프, `--pine` = 다크 토프 `#3A312C`, `--ink` = `#2A2420`, `--paper` = `#F7F4F1`.
- **로고** (`public/static/brand/`): `mark.svg`/`mark-light.svg`(K 심볼), `logo.svg`/`logo-light.svg`(심볼+워드마크), `favicon.svg`. 명함 이미지에서 벡터로 추출한 것이므로 원본 AI/SVG 파일을 받으면 같은 파일명으로 교체.
- **사진·영상** (`public/static/brand/`): `hero.mp4`(8초, 무음, 데스크톱에서만 재생; 모바일·데이터 절약·모션 축소 설정에서는 `hero.webp` 포스터), `seoul-1..8`, `why-1..3`, `journey-0..4`, `prog-*`. 모두 Higgsfield 로 제작한 실사 톤 연출 이미지이며 실제 병원 시설·실제 촬영 사진이 아님(프로그램 섹션에 연출 이미지 안내 문구 표기). 실제 사진을 받으면 같은 파일명으로 교체.
- **등록 정보**: 외국인환자 유치사업자 등록번호 등은 `src/contact.ts` 의 `REG` 에서 관리 (홈 히어로·신뢰 섹션·모든 페이지 푸터·JSON-LD). 등록증 이미지는 `public/static/brand/registration-certificate.webp`. 유효기간(2029-09-22) 갱신 시 `REG` 와 `public/index.html` 의 등록번호·유효기간 문구를 함께 수정. 대표자 영문 표기는 Noah Yun.
- **홈 구성**: 히어로(영상) → 통계 띠 → BEST 클리닉(`<!--BEST_CLINICS-->`) → 등록·신뢰 → Why(사진) → Programs(사진) → 서울 갤러리 → Journey(사진) → …
- **병원 타일**: `python3 scripts/make_tiles.py`. 폰트 `/tmp/fonts/jost.ttf`(Jost), `/tmp/fonts/fg.ttf`(Figtree) 필요.

## 언어별 페이지 · 검색 최적화 (2026-12-15)
- **홈**: `/` = English, `/ko` `/ja` `/zh` `/mn` `/vi` `/ar` `/th`. 서버가 본문 글자를 채워서 내려주며(`renderHome`, `src/render.ts`), 언어별 `<title>`·설명·canonical·hreflang 이 붙습니다. 홈 문구 원본은 `public/index.html` 의 `const T`, 빌드 때 `scripts/extract_home_i18n.mjs` 가 `src/i18n/home.json` 으로 추출합니다(직접 수정 금지).
- **언어 선택**: 주소로 이동합니다. 처음 방문자는 브라우저 언어에 맞는 주소로 한 번 이동합니다.
- **아티클**: `/articles`, `/<lang>/articles`, `/<lang>/articles/<slug>`. 글에 `tr` 번역이 있는 언어만 해당 언어 주소가 생기고, 없으면 영어 원문으로 연결됩니다. 작성 규칙은 `docs/ARTICLE_PLAYBOOK.md`.
- **사이트맵**: 언어별 홈·글 목록·번역된 글이 hreflang 과 함께 들어갑니다.

## 문의 알림 (휴대폰 푸시)
- Cloudflare → Worker `k-longevity` → Settings → Runtime variables and secrets 에 Secret `NOTIFY_NTFY_TOPIC` (남이 추측하기 어려운 긴 영문·숫자) 를 넣고, 휴대폰 ntfy 앱에서 같은 이름의 주제를 구독하면 새 문의마다 푸시가 옵니다.
- 푸시에는 이름·이메일·상담 내용이 들어가지 않습니다(국가·관심 분야·언어만). 내용은 관리자 화면에서 확인합니다.
- Slack 을 쓰려면 기존 `NOTIFY_WEBHOOK_URL` 을 그대로 쓰면 됩니다.

## 이달의 추천 병원 · 병원 찾기 (2026-12-15)
- **이달의 추천 병원** (`featuredBlock`, `src/render.ts`): 제휴 병원을 매월 진료 분야 주제별로 최대 4곳 자동 소개(홈·`/clinics`). 월이 바뀌면 주제와 병원이 자동으로 바뀝니다. 특정 달을 직접 정하려면 `FEATURED_OVERRIDE` 에 `'YYYY-MM': { theme, slugs }` 를 추가. 순위가 아니라는 문구를 함께 표시합니다.
- **병원 찾기** (`finderBlock`): 질문 3개(고민 분야·체류 기간·수술 여부) → 맞는 제휴 병원 최대 4곳. 답변은 상담 폼 메시지에 자동 입력됩니다. 진단·가격 안내는 하지 않습니다.

## 여행 플래너 · 강남 지도 · 자주 묻는 질문 (2026-12-15)
- **여행 플래너** (`plannerBlock`): 입국일·숙박 일수·인원·호텔 등급을 넣으면 날짜 틀과 예산 합계를 보여줍니다. 호텔 1박(120/220/450 USD)과 1인 하루 경비(60/100/180 USD)는 **계획용 가정값**이며 방문자가 바꿀 수 있습니다. 진료비는 병원 견적을 직접 입력합니다. 날짜 틀은 의료 일정이 아니며 병원이 확정한다고 표시합니다.
- **강남 지도** (`mapBlock`): 구글 지도 임베드(키 없이 `output=embed`) + 병원·호텔·관광지 목록(이름으로 구글 지도 검색). 목록은 `src/content/questions.ts` 의 `HOTELS`, `SIGHTS`. 호텔·관광지는 제휴가 아니라고 표시합니다. 호텔 이름이 바뀌면 목록만 고치면 됩니다.
- **가장 많이 묻는 질문** (`questionsBlock`): `src/content/questions.ts` 의 `QUESTIONS` 5개. 주간 아티클 작업 때 함께 갱신합니다.
- 주의: 홈에 블록을 끼워 넣을 때는 `String.replace(자리, () => 블록)` 처럼 함수로 넣습니다(블록 안의 `$'` 가 특수 패턴으로 해석되는 문제 방지).

## K-LONGEVITY Crew · 파트너 모집 페이지 (2026-12-19)
- **경로**: `/partners` (영어), `/ko/partners` `/zh/partners` `/ja/partners` `/vi/partners` `/mn/partners` `/ar/partners` `/th/partners`. `/crew` → `/partners` 301. 사이트맵·llms.txt·모든 페이지 푸터에 연결.
- **mn·ar·th (2026-12-31 추가)**: AI 번역이며 원어민 검수를 받지 않았습니다(`PARTNER_AI_LANGS`). 이 세 언어 페이지 상단에는 "영어 원문을 번역했고 다르면 영어가 우선"이라는 안내가 붙습니다. 검수를 마친 언어는 `PARTNER_AI_LANGS` 에서 빼면 안내가 사라집니다. 아랍어는 RTL.
- **문구**: `src/partners.ts` (언어별 한 묶음). 언어를 추가하려면 같은 모양으로 한 묶음을 더하고 `PARTNER_LANGS` 에 넣습니다.
- **원칙(수정 시 유지)**: 수수료율·수익·환자 수를 약속하지 않음. 환자 상담·병원 소개·계약은 등록 유치사업자인 (주)아이디어퍼스트가 수행한다고 명시. 크루는 의료 상담·결과 약속·전후 사진·후기 게시를 하지 않음. 조건은 서면 계약으로만 정함.
- **지원서 저장**: `POST /api/partner-apply` → D1 `partner_applications` (첫 저장 시 자동 생성). 조회는 `GET /api/admin/partners` (관리자 인증). 관리자 화면의 **🤝 크루·모델 지원** 탭에서 목록 조회·유형 필터·CSV 내려받기(조회 전용, 2026-12-21 연결). 모델 지원(`/model`)도 같은 표에 `모델` 유형으로 함께 나옵니다.
- **알림**: `NOTIFY_NTFY_TOPIC` 이 있으면 유형·국가만 담은 푸시가 갑니다(이름·이메일·내용 제외).

## Goods: ELLA by K-LONGEVITY (added 2026-12-19)
- **Routes**: `/goods/ella` (en), `/ko/goods/ella` (ko). `/goods` and `/ella` redirect there; other languages fall back to English. If `goods.k-longevity.com` is attached to this Worker it redirects to `/goods/ella`.
- **Source**: `src/goods.ts` (copy, film IDs, CSS) + `ellaPage()` in `src/render.ts`. Copy follows the ELLA Brand Identity & Tone and Manner guide (Espresso `#241A15`, Ivory `#F4EADB`, Kraft `#B78B5A`, Amber `#C99864`; Playfair Display + Jost + script).
- **Films**: YouTube IDs in `FILMS` (`src/goods.ts`), loaded only on click (youtube-nocookie).
- **Images** (`public/static/goods/ella/`): `special-edition`, `gift-edition`, `poster`, `film-*` are supplied brand assets. `trust`, `belonging`, `memory`, `texture`, `story.mp4`/`story.webp` are staged visuals made with Higgsfield (noted on the page).
- **Not on the page on purpose**: fragrance notes, price, purchase flow, ingredients (not provided). The page is not linked from the main nav/footer yet.

### ELLA 8개 언어 · 향 노트 (2026-12-19 업데이트)
- **언어**: en, ko, ja, zh, mn, vi, ar(RTL), th. `ELLA_LANGS`(`src/goods.ts`)에 모두 등록, hreflang·사이트맵 포함. 상단 언어 선택 메뉴는 사이트 공통 `langSwitch`.
- **번역 구조**: 브랜드 고정 문구(로고, `A scent to remember.`, 캠페인 카피, 필름 제목, 에디션 이름, **향 노트**)는 `ELLA_FIX` 에 영어로 한 번만 두고, 번역이 필요한 문장만 언어별 `Copy` 객체에 둡니다. 언어 추가 = `Copy` 객체 하나 추가 + `ELLA_LANGS` 에 코드 추가.
- **향 노트**: Top = Black Pepper · Mint · Pine Sap / Heart = Spices · Smoky Balsam · Pine / Base = Guaiacwood · Labdanum · Glowing Embers. 모든 언어에서 영어 표기(병·패키지와 동일). 단계 이름(톱/하트/베이스)만 번역. Product JSON-LD 의 `additionalProperty` 로도 발행.
- **향 섹션**: `#scent` (`.escent`), 배경 이미지 `scent.webp` (Higgsfield 제작 연출 이미지).
- **헤더 겹침 주의**: `.ebar` 는 `z-index:20`. 히어로 본문(`.ehero .in`)과 같은 값으로 두면 본문이 헤더를 덮어 언어 선택과 헤더 링크가 눌리지 않습니다 (2026-12-19 수정).
- **RTL(ar)**: `<html dir="rtl">` + 논리 속성(`text-align:end`, `border-inline-start`, `padding-inline-start`). 영어 고정 문구와 `50 mL`, 향 노트 나열에는 `dir="ltr"` 을 넣어 문장부호 위치가 틀어지지 않게 했습니다.
- **서체**: 제목은 Playfair Display + 언어별 Noto Serif(ko/ja/zh/th/ar). vi·mn 은 Playfair Display 가 직접 지원.

## 프리미엄 전용 차량 섹션 (2026-12-23)
- **위치**: 홈 `#ride` (Programs → Journey → 차량 → 서울 갤러리·지도 순), 상단 메뉴 `nav_ride`, 첫 화면 한 줄 링크 `rd_hero`. 메뉴는 환자가 궁금해하는 순서(병원 → 프로그램 → 차량 → 절차). 문구는 `public/index.html` 의 `const T` 안 `rd_*` 키(8개 언어).
- **파일** (`public/static/ride/`): `ride.mp4`(무음, 화면에 들어올 때만 재생), `poster`, `airport`, `cabin`, `clinic`, `drive`. 모두 Higgsfield 연출 이미지·영상. 실제 차량 사진을 받으면 같은 파일명으로 교체.
- **문의 버튼**: 상담 폼(`#consult`)으로 이동하며 메시지가 비어 있을 때만 `rd_msg` 를 미리 입력.
- **요금(2026-12-23 결정)**: 프리미엄 서비스 이용 고객 전원에게 픽업·샌딩을 추가 요금 없이 제공(`rd_eyebrow`, `rd_book`). 운행 자격 확인 전에는 사이트에 "직접 운행"이라고 쓰지 않음.
- **원칙(수정 시 유지)**: 금액·상시 운행을 약속하지 않음(사전 예약). 구급·의료 이송이 아님을 명시. 토요타 제휴 아님을 명시. 유상 운송은 여객자동차운수사업법상 자격이 있는 방식으로만 운영.
