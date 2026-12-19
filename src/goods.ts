// K-LONGEVITY Goods — ELLA (시그니처 향수) 브랜드 페이지
// 문구 출처: ELLA Brand Identity & Tone and Manner 가이드. 가이드에 없는 정보(향 노트, 가격, 판매 여부)는 쓰지 않습니다.
// 영상: FILMS 의 YouTube ID 를 바꾸면 됩니다. 언어 추가: ELLA_COPY 에 언어를 추가하고 ELLA_LANGS 에 넣습니다.
import type { Lang } from './i18n'

export const ELLA_UPDATED = '2026-12-19'
export const ELLA_LANGS: Lang[] = ['en', 'ko']
export const hasEllaTr = (l: Lang) => ELLA_LANGS.includes(l)
export const ELLA_IMG = '/static/goods/ella/'

/** 캠페인 필름 (YouTube). 순서: 제품 필름, 오리진 필름 */
export const FILMS = [
  { id: '551AQfHKgmc', key: 'product' },
  { id: 'LKQ8IAYtNqc', key: 'origin' },
] as const

type Copy = {
  title: string
  desc: string
  crumb: string
  navStory: string
  navFilms: string
  navEdition: string
  back: string
  kicker: string
  tagline: string
  taglineSub: string
  cta1: string
  cta2: string
  campaignK: string
  campaign: string
  campaignSub: string
  essenceK: string
  essenceH: string
  essenceP: string
  values: [string, string, string][]
  storyK: string
  storyH: string
  story: string[]
  storySign: string
  filmsK: string
  filmsH: string
  filmsP: string
  films: { product: [string, string, string]; origin: [string, string, string] }
  play: string
  editionK: string
  editionH: string
  editionP: string
  editions: [string, string][]
  specs: [string, string][]
  giftK: string
  giftH: string
  giftP: string
  giftCta: string
  giftCta2: string
  note: string
}

const en: Copy = {
  title: 'ELLA by K-LONGEVITY | A scent to remember',
  desc: 'ELLA is the signature fragrance of K-LONGEVITY: a gift edition that keeps the trust, belonging and memories made in Korea. Watch the product film and the origin film.',
  crumb: 'Goods',
  navStory: 'Story',
  navFilms: 'Films',
  navEdition: 'Edition',
  back: 'K-LONGEVITY',
  kicker: 'Special Edition · 50 mL',
  tagline: 'A scent to remember.',
  taglineSub: 'The signature fragrance of K-LONGEVITY.',
  cta1: 'Watch the films',
  cta2: 'Read the story',
  campaignK: 'Campaign message',
  campaign: 'Where memories become a fragrance.',
  campaignSub: 'Time spent together in Korea, kept in a bottle.',
  essenceK: 'Brand essence',
  essenceH: 'Memory and belonging, held in a scent.',
  essenceP: 'ELLA keeps what happens between people who meet far from home: trust, friendship and the warmth of a shared moment.',
  values: [
    ['Trust', 'Every relationship begins here.', 'trust'],
    ['Belonging', 'A place that feels like yours, even far from home.', 'belonging'],
    ['Memory', 'The moments worth keeping for a long time.', 'memory'],
  ],
  storyK: 'Origin',
  storyH: 'A place to belong.',
  story: [
    'Ella left China at seventeen and built her life in the United States on her own.',
    'After years of travelling from country to country, she found herself staying in Korea.',
    'Through K-LONGEVITY she met people who, like her, had arrived in an unfamiliar country. She wanted to keep those encounters. So she put them into a fragrance.',
  ],
  storySign: 'ella',
  filmsK: 'Films',
  filmsH: 'Two films, one memory.',
  filmsP: 'Shot with the warmth of 1980s 35mm film: natural light, a quiet piano, and the moments in between.',
  films: {
    product: ['Product film', 'I Love Ella', 'A memory of the senses.'],
    origin: ['Origin film', 'A Place to Belong', 'A story of people who met.'],
  },
  play: 'Play film',
  editionK: 'The edition',
  editionH: 'Glass, wood and kraft.',
  editionP: 'A clear glass bottle, a wooden cap and a paper label. Nothing added that does not need to be there.',
  editions: [
    ['Special Edition', 'Kraft label'],
    ['Gift Edition', 'Ivory label'],
  ],
  specs: [
    ['Volume', '50 mL'],
    ['Bottle', 'Clear glass, wooden cap'],
    ['Label', 'Kraft or ivory paper'],
    ['Made for', 'Guests and partners of K-LONGEVITY'],
  ],
  giftK: 'A gift',
  giftH: 'A way to give the time we shared.',
  giftP: 'ELLA is prepared as a gift for the overseas guests and partners who spend time with K-LONGEVITY in Korea. If you would like to know more, write to us.',
  giftCta: 'Ask about ELLA',
  giftCta2: 'About K-LONGEVITY',
  note: 'Lifestyle images on this page are staged brand visuals. ELLA is a fragrance and has no medical purpose.',
}

const ko: Copy = {
  title: 'ELLA by K-LONGEVITY | 기억하고 싶은 순간을 담은 향기',
  desc: 'ELLA(엘라)는 K-LONGEVITY의 시그니처 향수입니다. 한국에서 함께한 신뢰와 소속감, 추억을 담은 기프트 에디션. 제품 필름과 오리진 필름을 만나 보세요.',
  crumb: '굿즈',
  navStory: '이야기',
  navFilms: '필름',
  navEdition: '에디션',
  back: 'K-LONGEVITY',
  kicker: 'Special Edition · 50 mL',
  tagline: 'A scent to remember.',
  taglineSub: '기억하고 싶은 순간을 담은 향기.',
  cta1: '필름 보기',
  cta2: '이야기 읽기',
  campaignK: 'Campaign message',
  campaign: 'Where memories become a fragrance.',
  campaignSub: '추억이 향기가 되는 곳.',
  essenceK: 'Brand essence',
  essenceH: '기억과 소속감을 향기로.',
  essenceP: '낯선 곳에서 만난 사람들과의 신뢰, 우정, 따뜻한 기억을 간직하는 K-LONGEVITY의 시그니처 향수입니다.',
  values: [
    ['Trust', '신뢰에서 시작되는 관계', 'trust'],
    ['Belonging', '낯선 곳에서도 느끼는 소속감', 'belonging'],
    ['Memory', '오래도록 남는 소중한 순간', 'memory'],
  ],
  storyK: 'Origin',
  storyH: 'A place to belong.',
  story: [
    '열일곱에 중국을 떠나, 미국에서 홀로 삶을 일군 엘라.',
    '여러 나라를 여행하던 그녀는 한국에 머물게 되었습니다.',
    'K-LONGEVITY에서 자신처럼 낯선 나라에 온 사람들을 만났고, 그 인연을 오래 간직하고 싶었습니다. 그래서 향수에 담았습니다.',
  ],
  storySign: 'ella',
  filmsK: 'Films',
  filmsH: '두 편의 필름, 하나의 기억.',
  filmsP: '1980년대 35mm 필름의 온기로 담았습니다. 자연광, 잔잔한 피아노, 그리고 순간의 여운.',
  films: {
    product: ['Product film', 'I Love Ella', '감각의 기억'],
    origin: ['Origin film', 'A Place to Belong', '인연의 이야기'],
  },
  play: '필름 재생',
  editionK: 'The edition',
  editionH: '유리, 우드, 크래프트.',
  editionP: '투명한 유리병, 우드 캡, 종이 라벨. 필요하지 않은 것은 더하지 않았습니다.',
  editions: [
    ['Special Edition', '크래프트 라벨'],
    ['Gift Edition', '아이보리 라벨'],
  ],
  specs: [
    ['용량', '50 mL'],
    ['용기', '투명 유리병, 우드 캡'],
    ['라벨', '크래프트 또는 아이보리 종이'],
    ['대상', 'K-LONGEVITY의 고객과 파트너'],
  ],
  giftK: 'A gift',
  giftH: '함께한 시간을 선물합니다.',
  giftP: 'ELLA는 K-LONGEVITY를 찾은 해외 고객과 파트너에게, 한국에서 함께한 시간을 선물하기 위해 준비한 향수입니다. 더 알고 싶으시면 문의해 주세요.',
  giftCta: 'ELLA 문의하기',
  giftCta2: 'K-LONGEVITY 소개',
  note: '이 페이지의 라이프스타일 이미지는 연출된 브랜드 이미지입니다. ELLA는 향수이며 의료적 목적이 없습니다.',
}

const ELLA_COPY: Partial<Record<Lang, Copy>> = { en, ko }
export const ellaCopy = (l: Lang): Copy => ELLA_COPY[l] ?? en

// 브랜드 가이드 팔레트: Espresso #241A15 · Ivory #F4EADB · Kraft #B78B5A · Amber #C99864
export const ELLA_CSS = `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Mrs+Saint+Delafield&family=Noto+Serif+KR:wght@400;500&display=swap" rel="stylesheet">
<meta name="theme-color" content="#241A15">
<style>
body.ella{--es:#241A15;--iv:#F4EADB;--kr:#B78B5A;--am:#C99864;--es2:#33261F;--mut:#8A7566;background:var(--iv);color:var(--es);font-family:'Jost','Noto Sans KR',system-ui,sans-serif;font-weight:400;line-height:1.7}
.ella main{padding:0}
.ella .pf{font-family:'Playfair Display','Noto Serif KR',Georgia,serif}
.ella .ek{font-family:'Jost',sans-serif;font-size:12px;letter-spacing:.32em;text-transform:uppercase;color:var(--kr);font-weight:500;margin:0 0 18px}
.ella h1,.ella h2,.ella h3{font-family:'Playfair Display','Noto Serif KR',Georgia,serif;font-weight:400;margin:0}
.ella h2{font-size:clamp(30px,4.4vw,52px);line-height:1.18;letter-spacing:-.005em}
.ella .in{max-width:1180px;margin:0 auto;padding:0 28px}
.ebar{position:absolute;top:0;left:0;right:0;z-index:5;color:var(--iv)}
.ebar .in{display:flex;align-items:center;justify-content:space-between;height:76px}
.ebar a{color:var(--iv);text-decoration:none;font-size:12.5px;letter-spacing:.2em;text-transform:uppercase;opacity:.82}
.ebar a:hover{opacity:1;color:var(--am)}
.ebar .wm{display:flex;flex-direction:column;line-height:1;opacity:1}
.ebar .wm b{font-family:'Playfair Display',serif;font-weight:400;font-size:28px;letter-spacing:0;text-transform:none}
.ebar .wm i{font-style:normal;font-size:8.5px;letter-spacing:.34em;margin-top:5px}
.ebar nav{display:flex;gap:30px;align-items:center}
.ebar .lg{border:1px solid rgba(244,234,219,.4);padding:6px 12px;border-radius:99px;letter-spacing:.14em}
.ehero{position:relative;background:var(--es);color:var(--iv);overflow:hidden}
.ehero .in{display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center;min-height:min(100vh,900px);padding-top:96px;padding-bottom:56px}
.ehero h1{font-size:clamp(96px,15vw,208px);line-height:.86;letter-spacing:-.02em;margin:0}
.ehero .by{font-size:clamp(11px,1.1vw,14px);letter-spacing:.46em;margin:22px 0 40px 6px;text-transform:uppercase}
.ehero .tg{font-family:'Playfair Display','Noto Serif KR',serif;font-style:italic;font-size:clamp(24px,2.9vw,38px);line-height:1.25;margin:0 0 10px}
.ehero .ts{color:rgba(244,234,219,.72);font-size:16px;margin:0 0 38px}
.ebtns{display:flex;gap:14px;flex-wrap:wrap}
.ebtn{display:inline-block;padding:14px 28px;border-radius:99px;background:var(--iv);color:var(--es)!important;text-decoration:none;font-size:12.5px;letter-spacing:.2em;text-transform:uppercase;font-weight:500;border:1px solid var(--iv);transition:background .25s,color .25s}
.ebtn:hover{background:var(--am);border-color:var(--am)}
.ebtn.gh{background:transparent;color:var(--iv)!important;border-color:rgba(244,234,219,.45)}
.ebtn.gh:hover{background:transparent;border-color:var(--am);color:var(--am)!important}
.ebtn.dk{background:var(--es);border-color:var(--es);color:var(--iv)!important}
.ebtn.dk:hover{background:var(--es2)}
.ebtn.ln{background:transparent;border-color:rgba(36,26,21,.35);color:var(--es)!important}
.eshot{position:relative;border-radius:4px;overflow:hidden;aspect-ratio:4/5;max-height:76vh;justify-self:end;width:100%;max-width:520px;box-shadow:0 40px 90px rgba(0,0,0,.45)}
.eshot img{width:100%;height:100%;object-fit:cover;display:block;animation:ezoom 18s ease-in-out infinite alternate}
.eshot::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,236,200,.22) 50%,transparent 65%);background-size:300% 100%;animation:esweep 9s ease-in-out infinite;mix-blend-mode:screen;pointer-events:none}
@keyframes ezoom{from{transform:scale(1)}to{transform:scale(1.06)}}
@keyframes esweep{0%{background-position:120% 0}60%,100%{background-position:-60% 0}}
.egrain::before{content:"";position:absolute;inset:0;opacity:.11;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");mix-blend-mode:overlay;z-index:1}
.ehero .in,.ebar{z-index:2}.ehero .in{position:relative}
.ecamp{text-align:center;padding:clamp(84px,11vw,150px) 0}
.ecamp .sc{font-family:'Mrs Saint Delafield',cursive;font-size:clamp(46px,6vw,78px);color:var(--kr);line-height:1;margin:0 0 6px}
.ecamp h2{font-style:italic;font-size:clamp(34px,5.6vw,72px);max-width:13em;margin:0 auto}
.ecamp p.s{margin:22px 0 0;color:var(--mut);font-size:17px}
.esec{padding:clamp(64px,8vw,116px) 0}
.ehead{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:end;margin-bottom:48px}
.ehead p{margin:0;font-size:17px;color:#5B4A3F;max-width:34em}
.evals{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.evals figure{margin:0;position:relative;overflow:hidden;border-radius:4px;aspect-ratio:4/5;background:var(--es)}
.evals img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.4s ease}
.evals figure:hover img{transform:scale(1.04)}
.evals figcaption{position:absolute;left:0;right:0;bottom:0;padding:80px 24px 24px;color:var(--iv);background:linear-gradient(transparent,rgba(36,26,21,.86))}
.evals figcaption b{display:block;font-family:'Playfair Display',serif;font-weight:400;font-style:italic;font-size:32px;line-height:1.1}
.evals figcaption span{font-size:15px;opacity:.86}
.evals figure:nth-child(2){transform:translateY(34px)}
.estory{position:relative;background:var(--es);color:var(--iv);overflow:hidden}
.estory video,.estory .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5}
.estory::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(36,26,21,.94) 0%,rgba(36,26,21,.72) 48%,rgba(36,26,21,.28) 100%)}
.estory .in{position:relative;z-index:2;padding-top:clamp(84px,11vw,160px);padding-bottom:clamp(84px,11vw,160px)}
.estory .tx{max-width:560px}
.estory h2{font-style:italic;margin-bottom:30px}
.estory p{font-size:18px;line-height:1.85;margin:0 0 18px;color:rgba(244,234,219,.9)}
.estory .sg{font-family:'Mrs Saint Delafield',cursive;font-size:74px;color:var(--am);line-height:1;margin:22px 0 0}
.efilms{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.efilm{margin:0}
.eyt{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;cursor:pointer;background:var(--es) center/cover no-repeat;border-radius:4px;overflow:hidden}
.eyt::before{content:"";position:absolute;inset:0;background:rgba(36,26,21,.18);transition:background .3s}
.eyt:hover::before{background:rgba(36,26,21,0)}
.eyt .pl{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;border:1px solid rgba(244,234,219,.9);background:rgba(36,26,21,.35);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.eyt .pl::after{content:"";position:absolute;left:31px;top:25px;border-left:19px solid var(--iv);border-top:13px solid transparent;border-bottom:13px solid transparent}
.eyt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.efilm figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:16px 2px 0;border-top:0}
.efilm figcaption em{font-style:normal;font-size:11.5px;letter-spacing:.26em;text-transform:uppercase;color:var(--kr);font-weight:500}
.efilm figcaption b{font-family:'Playfair Display',serif;font-style:italic;font-weight:400;font-size:24px;display:block}
.efilm figcaption span{font-size:14.5px;color:var(--mut)}
.efilm figcaption a{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--es);white-space:nowrap}
.eed{background:#EDE0CD}
.eedg{display:grid;grid-template-columns:1fr 1fr .9fr;gap:22px;align-items:start}
.eedg figure{margin:0}
.eedg img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:4px;display:block}
.eedg figcaption{padding-top:12px;font-size:12px;letter-spacing:.24em;text-transform:uppercase}
.eedg figcaption span{display:block;color:var(--mut);letter-spacing:.04em;text-transform:none;font-size:14px;margin-top:2px}
.especs{margin:0;padding:6px 0 0}
.especs div{display:flex;justify-content:space-between;gap:18px;padding:16px 0;border-bottom:1px solid rgba(36,26,21,.16);font-size:15.5px}
.especs dt{font-size:11.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--mut);padding-top:3px}
.especs dd{margin:0;text-align:right}
.eband{position:relative;overflow:hidden;background:var(--es)}
.eband img{width:100%;height:clamp(260px,42vw,560px);object-fit:cover;display:block;opacity:.92}
.egift .in{display:grid;grid-template-columns:.8fr 1.2fr;gap:56px;align-items:center}
.egift img{width:100%;height:auto;border-radius:4px;display:block}
.egift p{font-size:17.5px;color:#5B4A3F;margin:20px 0 30px;max-width:32em}
.enote{font-size:12.5px;color:var(--mut);text-align:center;padding:0 28px 44px;margin:0}
.ella footer.site{background:var(--es);color:rgba(244,234,219,.6);border-top:0}
.ella footer.site .reg{color:rgba(244,234,219,.82)}
.ella footer.site a{color:var(--am)}
.erv{opacity:0;transform:translateY(22px);transition:opacity 1s ease,transform 1s ease}
.erv.on{opacity:1;transform:none}
@media(max-width:860px){
.ebar nav a.hm{display:none}.ebar nav{gap:14px}
.ehero .in{grid-template-columns:1fr;gap:34px;min-height:0;padding-top:104px;padding-bottom:44px}
.eshot{justify-self:center;max-height:none;max-width:440px}
.ehead{grid-template-columns:1fr;gap:16px;margin-bottom:30px}
.evals{grid-template-columns:1fr;gap:14px}.evals figure{aspect-ratio:5/4}.evals figure:nth-child(2){transform:none}
.efilms{grid-template-columns:1fr;gap:34px}
.eedg{grid-template-columns:1fr 1fr}.eedg .especs{grid-column:1/-1}
.egift .in{grid-template-columns:1fr;gap:28px}
.estory::after{background:rgba(36,26,21,.78)}
}
@media(prefers-reduced-motion:reduce){.eshot img,.eshot::after{animation:none}.erv{opacity:1;transform:none;transition:none}}
</style>`
