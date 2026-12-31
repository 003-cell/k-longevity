import type { Article, ArticleTr, Clinic, Doctor, TreatmentKey } from './types'
import { CLINICS, BEST, CHECKED, TREATMENT_LABELS, isCurated } from './clinics'
import { REG } from './contact'
import { QUESTIONS, HOTELS, SIGHTS } from './content/questions'
import { HL, LANGS, LANG_NAMES, clinicTr, fmtDateL, isLang, langPath, t, widgetDict } from './i18n'
// @ts-ignore
import HOME_T from './i18n/home.json'
import { CONTACT } from './contact'
import type { Lang } from './i18n'
import { PARTNER_LANGS, PARTNER_TYPES, hasPartnerTr, partnerCopy } from './partners'
import { CREATOR_CATEGORY, PLAN_SLUG_HINTS, creatorCopy } from './creators'
import { ELLA_FIX, ELLA_IMG, ELLA_LANGS, ELLA_UPDATED, FILMS, ellaCopy, ellaCss, hasEllaTr } from './goods'
import { CASTINGS, MODEL_AREAS, MODEL_FACE, MODEL_FOLLOWERS, MODEL_LANGS, MODEL_PLATFORMS, MODEL_WHEN, hasModelTr, modelCopy, modelExtra } from './models'

export const SITE = 'https://www.k-longevity.com'
export const SITE_NAME = 'K-LONGEVITY'

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const jsonld = (o: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

const publisher = {
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE,
  legalName: 'IDEAFIRST Co., Ltd.',
  identifier: REG.no,
}

const CSS = `
:root{--ink:#2A2420;--ivory:#FFFFFF;--paper:#F7F4F1;--clay:#726055;--clay-deep:#574840;--stone:#8C7F77;--line:#E6DFD9;--pine:#3A312C}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Figtree',system-ui,sans-serif;background:var(--ivory);color:var(--ink);line-height:1.75;-webkit-font-smoothing:antialiased}
a{color:var(--clay-deep)}a:hover{color:var(--clay)}
.wrap{max-width:760px;margin:0 auto;padding:0 24px}
.wide{max-width:1080px}
header.site{border-bottom:1px solid var(--line);background:rgba(255,255,255,.96)}
header.site .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;max-width:1080px}
.logo{font-weight:700;letter-spacing:.14em;font-size:15px;text-decoration:none;color:var(--ink)}
.logo span{color:var(--clay)}
header.site nav a{font-size:14px;margin-left:22px;text-decoration:none;color:var(--ink);opacity:.8}
header.site nav{margin-inline-start:auto}
header.site .wrap>.cta{font-size:14px;line-height:1.25;margin-inline-start:22px;text-decoration:none;flex:0 0 auto}
.cta{background:var(--clay);color:#fff!important;padding:9px 18px;border-radius:99px;opacity:1!important;font-weight:600}
main{padding:44px 0 72px}
.crumbs{font-size:13px;color:var(--stone);margin-bottom:18px}
.crumbs a{color:var(--stone)}
.cat{display:inline-block;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--clay);font-weight:600}
h1{font-family:'Jost',Georgia,serif;font-size:clamp(32px,5vw,46px);line-height:1.15;margin:8px 0 14px;font-weight:600}
.meta{font-size:13.5px;color:var(--stone);margin-bottom:26px}
.takeaways{background:var(--paper);border-left:4px solid var(--clay);padding:20px 24px;border-radius:6px;margin:0 0 34px}
.takeaways h2{font-size:15px;letter-spacing:.06em;text-transform:uppercase;margin:0 0 10px;color:var(--pine)}
.takeaways li{margin:0 0 8px 18px;font-size:15.5px}
article h2{font-family:'Jost',Georgia,serif;font-size:30px;line-height:1.25;margin:40px 0 12px;font-weight:600}
article h3{font-size:18px;margin:24px 0 8px}
article p{margin:0 0 16px;font-size:17px}
article ul,article ol{margin:0 0 18px 24px;font-size:17px}
article li{margin-bottom:7px}
table{width:100%;border-collapse:collapse;margin:18px 0 24px;font-size:15px;display:block;overflow-x:auto}
th,td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
th{background:var(--paper)}
.faq details{border-bottom:1px solid var(--line);padding:14px 0}
.faq summary{cursor:pointer;font-weight:600;font-size:17px}
.faq p{margin:10px 0 0;font-size:16px}
.sources li{font-size:14.5px;margin-bottom:6px}
.disclaimer{font-size:13.5px;color:var(--stone);border-top:1px solid var(--line);margin-top:36px;padding-top:16px}
.cta-box{background:var(--pine);color:var(--ivory);border-radius:12px;padding:28px;margin:40px 0 0;text-align:center}
.cta-box p{margin:0 0 14px;font-size:17px;color:var(--ivory)}
.cta-box a{display:inline-block;background:var(--clay);color:#fff;padding:12px 26px;border-radius:99px;font-weight:600;text-decoration:none}
.more{margin-top:40px}
.more h2{font-size:24px;margin-top:0}
.card{display:block;border:1px solid var(--line);background:#fff;border-radius:12px;padding:22px;text-decoration:none;color:var(--ink);margin-bottom:16px;transition:.2s}
.card:hover{border-color:var(--clay);transform:translateY(-2px)}
.card h3{font-family:'Jost',Georgia,serif;font-size:24px;line-height:1.25;margin:6px 0 8px;font-weight:600}
.card p{font-size:15px;color:#4E4540;margin:0 0 8px}
.card .m{font-size:12.5px;color:var(--stone)}
.card .thumb{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:8px;background:var(--paper)}
.card.has-thumb{display:grid;grid-template-columns:230px 1fr;gap:22px;align-items:start}
@media(max-width:640px){.card.has-thumb{grid-template-columns:1fr;gap:14px}}
figure.cover{margin:0 0 30px}
figure.cover img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:12px;background:var(--paper)}
article figure.fig{margin:26px 0 30px;padding:18px 18px 14px;border:1px solid var(--line);border-radius:12px;background:#fff}
article figure.fig{overflow-x:auto}
article figure.fig svg,article figure.fig img{display:block;width:100%;height:auto;max-width:640px;margin:0 auto}
article figure.fig svg{min-width:440px}
article figure.fig figcaption{font-size:13.5px;color:var(--stone);margin-top:12px;line-height:1.5}
@media(max-width:640px){article figure.fig{padding:12px 10px 10px;margin-left:-6px;margin-right:-6px}}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.chip{font-size:12px;background:var(--paper);border:1px solid var(--line);border-radius:99px;padding:2px 10px;color:var(--pine);text-decoration:none}
a.chip:hover{border-color:var(--clay)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
.grid .card{margin:0}
.cimg{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border:1px solid var(--line);border-radius:8px;background:var(--paper);margin:0 0 14px}
.cimg.hero{max-width:420px;margin:6px 0 18px}
.dr{border:1px solid var(--line);background:#fff;border-radius:10px;padding:16px 18px;margin:0 0 14px}
.dr h3{margin:0 0 2px!important;font-size:19px!important}
.dr .role{font-size:13.5px;color:var(--stone);margin:0 0 8px!important}
.dr ul{margin:0 0 6px 20px!important;font-size:15px!important}
.badge{font-size:11.5px;border-radius:4px;padding:1px 7px;margin-left:6px;vertical-align:middle;font-weight:600}
.badge.official{background:#EFE9E4;color:var(--pine)}
.feat{border:1px solid var(--line);border-radius:14px;background:#fff;padding:22px 22px 16px;margin:34px 0 26px}
.feat-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:16px;font-size:16px;color:var(--ink)}
.feat-tag{background:var(--clay);color:#fff;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;border-radius:4px;padding:5px 10px}
.feat-grid,.fq-res{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.feat-card{display:flex;gap:12px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:10px;background:var(--paper);text-decoration:none;color:var(--ink);transition:.2s}
.feat-card:hover{border-color:var(--clay)}
.feat-card img{width:84px;height:63px;object-fit:cover;border-radius:6px;flex:0 0 auto;border:1px solid var(--line)}
.feat-card span{display:block;min-width:0}.feat-card i{display:block;font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--clay)}
.feat-card b{display:block;font-weight:600;font-size:15px;line-height:1.3;margin:2px 0}.feat-card small{display:block;font-size:12.5px;color:var(--stone);line-height:1.4}
.feat-note{font-size:12px;color:var(--stone);margin:12px 0 0}
.alangs{font-size:13px;color:var(--stone);margin:-14px 0 18px}.alangs a{color:var(--clay-deep)}
.badge.public{background:#F2EDE9;color:var(--clay-deep)}
.badge.best{background:var(--clay);color:#fff;margin-left:8px}
[hidden]{display:none!important}
.srch{margin:18px 0 4px}.srch input{width:100%;max-width:440px;padding:10px 18px;border:1px solid var(--line);border-radius:99px;font:inherit;font-size:15px;background:#fff;color:var(--ink)}
.cy-grp{margin:0 0 26px}.cy-grp h3{font-size:18px;margin:18px 0 8px}
.cy-list{list-style:none;margin:0 0 8px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:2px 22px}
.cy-list li{font-size:14.5px;border-bottom:1px dashed var(--line);padding:5px 0;line-height:1.45}
.cy-list .m{display:block;font-size:12px;color:var(--stone)}
.dr p.m{font-size:13.5px;color:#4E4540;margin:4px 0 6px}
[dir=rtl] .badge.best{margin-left:0;margin-right:8px}
dl.facts{display:grid;grid-template-columns:130px 1fr;gap:6px 14px;font-size:15px;margin:0 0 20px}
dl.facts dt{color:var(--stone)}dl.facts dd{margin:0}
.notice{background:#FFF8EC;border:1px solid #F0DDB8;border-radius:8px;padding:12px 16px;font-size:14px;margin:0 0 26px}
.lsw{margin-left:18px;border:1px solid var(--line);background:var(--ivory);border-radius:99px;padding:6px 12px;font-size:13px;color:var(--ink);font-family:inherit;cursor:pointer}
.alt{font-size:.55em;color:var(--stone);font-weight:500}
.ainote{font-size:13px;color:var(--stone);background:var(--paper);border-radius:6px;padding:8px 12px;margin:0 0 22px}
body.nl{font-family:'Figtree','Noto Sans KR','Noto Sans JP','Noto Sans SC','Noto Sans Thai','Noto Sans Arabic','Noto Sans',system-ui,sans-serif}
body.nl h1,body.nl article h2,body.nl .card h3,body.nl .more h2,body.nl .dr h3{font-family:inherit;font-weight:700}
body.nl h1{line-height:1.3}
[dir=rtl] .takeaways{border-left:0;border-right:4px solid var(--clay)}
[dir=rtl] .takeaways li{margin:0 18px 8px 0}
[dir=rtl] article ul,[dir=rtl] article ol{margin:0 24px 18px 0}
[dir=rtl] .dr ul{margin:0 20px 6px 0!important}
[dir=rtl] th,[dir=rtl] td{text-align:right}
[dir=rtl] .badge{margin-left:0;margin-right:6px}
[dir=rtl] .lsw{margin-left:0;margin-right:18px}
[dir=rtl] header.site nav a{margin-left:0;margin-right:22px}
@media(max-width:760px){
header.site .wrap{height:auto;flex-wrap:wrap;padding-top:10px;padding-bottom:0}
header.site nav{flex:1 1 0;min-width:0;margin-inline-start:0;display:flex;align-items:center;overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:9px 0 10px}
header.site nav::-webkit-scrollbar{display:none}
header.site nav{-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}
[dir=rtl] header.site nav{-webkit-mask-image:linear-gradient(270deg,#000 88%,transparent);mask-image:linear-gradient(270deg,#000 88%,transparent)}
header.site nav a{margin-left:0;margin-right:20px;flex:0 0 auto;opacity:.9}
[dir=rtl] header.site nav a{margin-right:0;margin-left:20px}
.lsw{margin-left:0;margin-right:14px;flex:0 0 auto}
header.site .logo{order:1}
header.site .lsw{order:2;margin:0;margin-inline-start:auto;flex:0 0 auto}
header.site .wrap::after{content:"";order:3;flex:0 0 100%;border-top:1px solid var(--line);margin-top:8px}
header.site .wrap>.cta{order:4;margin:9px 0 10px;margin-inline-end:16px;padding:9px 14px}
header.site nav{order:5}
dl.facts{grid-template-columns:1fr}
}
footer.site{border-top:1px solid var(--line);padding:30px 0 34px;font-size:13px;color:var(--stone);text-align:center;background:var(--paper)}
footer.site .reg{margin:0 0 10px;font-size:12.5px;line-height:1.7;color:var(--ink)}
footer.site .reg b{font-weight:600}
header.site{position:sticky;top:0;z-index:50;backdrop-filter:blur(10px)}
.logo span{color:var(--clay)}
.cta,.cta-box a{border-radius:6px}
.card{border-radius:10px;box-shadow:0 1px 2px rgba(42,36,32,.04)}
.card:hover{box-shadow:0 10px 28px rgba(42,36,32,.09)}
.badge.best{display:inline-block;white-space:nowrap;background:var(--pine);color:#fff;letter-spacing:.04em;padding:2px 8px;margin:4px 0 0 0}
.card .cat{display:block}
.card .badge.best{margin:6px 0 2px}
.partner{display:flex;gap:12px;align-items:flex-start;background:#F6F1EC;border:1px solid #DDD2C9;border-left:4px solid var(--clay);border-radius:8px;padding:14px 16px;font-size:15px;margin:0 0 24px;color:var(--ink)}
[dir=rtl] .partner{border-left:1px solid #DDD2C9;border-right:4px solid var(--clay)}
.partner a{font-weight:600;white-space:nowrap}
.best-sec{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:26px 24px 28px;margin:26px 0 34px}
.best-sec h2{margin-top:0}
h1,article h2,.card h3,.more h2{font-family:'Jost','Figtree',system-ui,sans-serif;font-weight:400;letter-spacing:.005em}
h1{font-weight:300}
.logo{display:flex;align-items:center;gap:12px}.logo img{display:block;height:34px;width:auto}
.logo span{font-family:'Jost','Figtree',sans-serif;font-weight:400;font-size:14px;letter-spacing:.4em;color:var(--clay);white-space:nowrap}
@media(max-width:420px){header.site .logo span{font-size:12px;letter-spacing:.3em}}
@media(max-width:340px){header.site .logo span{font-size:11px;letter-spacing:.16em}}

.cat{letter-spacing:.14em}
.takeaways{border-left-color:var(--clay)}
`

const FONT_FAM: Partial<Record<Lang, string>> = {
  ko: 'Noto+Sans+KR',
  ja: 'Noto+Sans+JP',
  zh: 'Noto+Sans+SC',
  th: 'Noto+Sans+Thai',
  ar: 'Noto+Sans+Arabic',
  mn: 'Noto+Sans',
  vi: 'Noto+Sans',
}

const head = (o: {
  title: string
  desc: string
  path: string
  type?: string
  extra?: string
  published?: string
  modified?: string
  lang?: Lang
  alts?: { hl: string; href: string }[]
  image?: string
}) => {
  const lang = o.lang || 'en'
  const font = FONT_FAM[lang]
  return `<!DOCTYPE html>
<html lang="${HL[lang]}"${lang === 'ar' ? ' dir="rtl"' : ''}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/svg+xml" href="/static/brand/favicon.svg">
<meta name="theme-color" content="#726055">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${SITE}${o.path}">
${(o.alts || []).map((a) => `<link rel="alternate" hreflang="${a.hl}" href="${SITE}${a.href}">`).join('\n')}
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${SITE}${o.path}">
${o.image ? `<meta property="og:image" content="${SITE}${o.image}">` : ''}
${o.published ? `<meta property="article:published_time" content="${o.published}T00:00:00+09:00">` : ''}
${o.modified ? `<meta property="article:modified_time" content="${o.modified}T00:00:00+09:00">` : ''}
<meta name="twitter:card" content="${o.image ? 'summary_large_image' : 'summary'}">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.desc)}">
<link rel="alternate" type="application/rss+xml" title="${SITE_NAME} Articles" href="${SITE}/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Figtree:wght@400;600;700&display=swap" rel="stylesheet">
${font ? `<link href="https://fonts.googleapis.com/css2?family=${font}:wght@400;600;700&display=swap" rel="stylesheet">` : ''}
<style>${CSS}</style>
${o.extra || ''}
</head>`
}

export const homePath = (lang: Lang) => (lang === 'en' ? '/' : '/' + lang)

const langSwitch = (lang: Lang, path: string) =>
  `<select class="lsw" aria-label="${esc(t(lang, 'lang_label'))}" onchange="var o=this.options[this.selectedIndex];try{localStorage.setItem('kl_lang',o.dataset.l)}catch(e){}location.href=o.value">${LANGS.map(
    (l) => `<option value="${langPath(l, path)}" data-l="${l}"${l === lang ? ' selected' : ''}>${LANG_NAMES[l]}</option>`,
  ).join('')}</select>`

const headerL = (lang: Lang, switchPath?: string) => `<header class="site"><div class="wrap">
<a class="logo" href="${homePath(lang)}" aria-label="K-LONGEVITY"><img src="/static/brand/mark.svg" width="292" height="356" alt=""><span>K - LONGEVITY</span></a>
<nav><a href="${langPath(lang, '/clinics')}">${esc(t(lang, 'nav_clinics'))}</a><a class="hide-m" href="${langPath(lang, '/articles')}">${esc(t(lang, 'nav_articles'))}</a><a class="hide-m" href="${homePath(lang)}#news">${esc(t(lang, 'nav_stats'))}</a></nav>${switchPath ? langSwitch(lang, switchPath) : ''}<a class="cta" href="${homePath(lang)}#consult">${esc(t(lang, 'nav_consult'))}</a>
</div></header>`

const footerL = (lang: Lang, ctx = '') => `<footer class="site"><div class="wrap wide">
<p class="reg"><b>${esc(t(lang, 'h_reg_short'))}</b> &middot; ${esc(t(lang, 'h_reg_no_l'))} ${REG.no} &middot; <a href="${REG.cert}" target="_blank" rel="noopener">${esc(t(lang, 'h_reg_cert'))}</a><br>${esc(t(lang, 'h_reg_co'))}${lang === 'ko' ? '' : ' ' + REG.companyKo} &middot; ${esc(t(lang, 'h_reg_rep_l'))} ${esc(t(lang, 'h_reg_rep'))} &middot; ${esc(t(lang, 'h_reg_addr'))}</p>
&copy; K-LONGEVITY by IDEAFIRST &middot; ${esc(t(lang, 'footer_note'))} &middot; <a href="${langPath(lang, '/clinics')}">${esc(t(lang, 'footer_partner'))}</a> &middot; <a href="${langPath(lang, '/articles')}">${esc(t(lang, 'footer_articles'))}</a> &middot; <a href="${partnersPath(lang)}">${esc(partnerCopy(lang).nav)}</a> &middot; <a href="${modelsPath(lang)}">${esc(modelCopy(lang).nav)}</a> &middot; <a href="${langPath(lang, '/creators')}">${esc(creatorCopy(lang).nav)}</a> &middot; <a href="/feed.xml">RSS</a></div></footer>
<script src="/kl-ui.js" defer${ctx ? ` data-ctx="${esc(ctx)}"` : ''}></script>`

const siteHeader = headerL('en')
const siteFooter = footerL('en')

// ── 아티클 다국어 ──
/** 해당 언어 번역이 있는지 (영어는 항상 있음) */
export const hasTr = (a: Article, lang: Lang) => lang === 'en' || !!(a.tr && a.tr[lang])
/** 번역이 있으면 번역본, 없으면 영어 원문 */
const aV = (a: Article, lang: Lang): ArticleTr => (lang !== 'en' && a.tr && a.tr[lang]) || { title: a.title, description: a.description, category: a.category, takeaways: a.takeaways, body: a.body, faq: a.faq }
const aPath = (a: Article, lang: Lang) => (hasTr(a, lang) ? langPath(lang, '/articles/' + a.slug) : '/articles/' + a.slug)
const aLangs = (a: Article) => LANGS.filter((l) => hasTr(a, l))

const coverAlt = (a: Article, lang: Lang) => (lang !== 'en' && a.tr && a.tr[lang] && a.tr[lang].coverAlt) || (a.cover ? a.cover.alt : '')
const coverImg = (a: Article, lang: Lang, cls: string, lazy = true, style = '') =>
  a.cover ? `<img class="${cls}" src="${esc(a.cover.src)}" alt="${esc(coverAlt(a, lang))}" width="1200" height="630"${lazy ? ' loading="lazy"' : ''} decoding="async"${style ? ` style="${style}"` : ''}>` : ''

const card = (a: Article, lang: Lang = 'en') => {
  const v = aV(a, lang)
  return `<a class="card${a.cover ? ' has-thumb' : ''}" href="${aPath(a, lang)}">
${coverImg(a, lang, 'thumb')}<div>
<span class="cat">${esc(v.category)}</span>${hasTr(a, lang) ? '' : ` <span class="badge public">${esc(t(lang, 'a_en_only'))}</span>`}
<h3>${esc(v.title)}</h3>
<p>${esc(v.description)}</p>
<span class="m">${esc(fmtDateL(a.date, lang))} &middot; ${esc(t(lang, 'a_min', { n: a.readMins }))}</span>
</div></a>`
}

export function articlePage(a: Article, others: Article[], lang: Lang = 'en'): string {
  const v = aV(a, lang)
  const path = langPath(lang, '/articles/' + a.slug)
  const url = SITE + path
  const listUrl = langPath(lang, '/articles')
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: v.title,
      description: v.description,
      datePublished: `${a.date}T00:00:00+09:00`,
      dateModified: `${a.updated}T00:00:00+09:00`,
      inLanguage: HL[lang],
      mainEntityOfPage: url,
      keywords: a.keywords.join(', '),
      ...(a.cover ? { image: SITE + a.cover.src } : {}),
      author: publisher,
      publisher,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: HL[lang],
      mainEntity: v.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(lang, 'crumb_home'), item: SITE + homePath(lang) },
        { '@type': 'ListItem', position: 2, name: t(lang, 'nav_articles'), item: SITE + listUrl },
        { '@type': 'ListItem', position: 3, name: v.title, item: url },
      ],
    },
  ]
  const langs = aLangs(a)
  const altLinks = [...langs.map((l) => ({ hl: HL[l], href: langPath(l, '/articles/' + a.slug) })), { hl: 'x-default', href: '/articles/' + a.slug }]
  const upd = fmtDateL(a.updated, lang)
  return `${head({ title: `${v.title} | ${SITE_NAME}`, desc: v.description, path, type: 'article', extra: ld.map(jsonld).join('\n'), published: a.date, modified: a.updated, lang, alts: altLinks, image: a.cover ? a.cover.src : undefined })}
<body${bodyCls(lang)}>
${headerL(lang, '/articles/' + a.slug)}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(lang)}">${esc(t(lang, 'crumb_home'))}</a> / <a href="${listUrl}">${esc(t(lang, 'nav_articles'))}</a> / ${esc(v.category)}</nav>
<article>
<span class="cat">${esc(v.category)}</span>
<h1>${esc(v.title)}</h1>
<p class="meta">${esc(t(lang, 'a_by'))} &middot; ${esc(t(lang, 'a_published'))} <time datetime="${a.date}">${esc(fmtDateL(a.date, lang))}</time> &middot; ${esc(t(lang, 'a_updated'))} <time datetime="${a.updated}">${esc(upd)}</time> &middot; ${esc(t(lang, 'a_min', { n: a.readMins }))}</p>
${langs.length > 1 ? `<p class="alangs">${langs.map((l) => (l === lang ? `<b>${LANG_NAMES[l]}</b>` : `<a href="${langPath(l, '/articles/' + a.slug)}" hreflang="${HL[l]}">${LANG_NAMES[l]}</a>`)).join(' &middot; ')}</p>` : ''}
${lang === 'en' ? '' : `<p class="ainote">${esc(t(lang, 'a_translated'))}</p>`}
${a.cover ? `<figure class="cover">${coverImg(a, lang, '', false)}</figure>` : ''}
<section class="takeaways" aria-label="${esc(t(lang, 'key_takeaways'))}"><h2>${esc(t(lang, 'key_takeaways'))}</h2><ul>${v.takeaways.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
${v.body}
<section class="faq" aria-label="${esc(t(lang, 'c_faq'))}"><h2>${esc(t(lang, 'c_faq'))}</h2>
${v.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>
<section class="sources" aria-label="${esc(t(lang, 'c_sources'))}"><h2>${esc(t(lang, 'c_sources'))}</h2><ul>${a.sources.map((x) => `<li><a href="${esc(x.url)}" rel="noopener nofollow" target="_blank">${esc(x.name)}</a></li>`).join('')}</ul></section>
<p class="disclaimer">${esc(t(lang, 'a_disc', { date: upd }))}</p>
</article>
<div class="cta-box"><p>${esc(t(lang, 'a_cta'))}</p><a href="${homePath(lang)}#consult">${esc(t(lang, 'btn_consult'))}</a></div>
${others.length ? `<section class="more"><h2>${esc(t(lang, 'a_more'))}</h2>${others.map((x) => card(x, lang)).join('')}</section>` : ''}
</div></main>
${footerL(lang, a.title)}
</body></html>`
}

export function listPage(list: Article[], lang: Lang = 'en'): string {
  const path = langPath(lang, '/articles')
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t(lang, 'a_list_h1'),
      url: SITE + path,
      inLanguage: HL[lang],
      hasPart: list.map((a) => ({ '@type': 'Article', headline: aV(a, lang).title, url: SITE + aPath(a, lang), datePublished: a.date })),
    },
  ]
  return `${head({
    title: `${t(lang, 'a_list_h1')} | ${SITE_NAME}`,
    desc: t(lang, 'a_list_desc'),
    path,
    lang,
    alts: alts('/articles'),
    extra: ld.map(jsonld).join('\n'),
  })}
<body${bodyCls(lang)}>
${headerL(lang, '/articles')}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(lang)}">${esc(t(lang, 'crumb_home'))}</a> / ${esc(t(lang, 'nav_articles'))}</nav>
<h1>${esc(t(lang, 'a_list_h1'))}</h1>
<p class="meta">${esc(t(lang, 'a_list_desc'))}</p>
${list.map((a) => card(a, lang)).join('')}
</div></main>
${footerL(lang, 'K-LONGEVITY guides')}
</body></html>`
}

export function notFoundPage(): string {
  return `${head({ title: `Page not found | ${SITE_NAME}`, desc: 'Page not found', path: '/404' }).replace('index,follow', 'noindex,follow')}
<body>${siteHeader}<main><div class="wrap"><h1>Page not found</h1><p>The page you are looking for does not exist. Go to the <a href="/">home page</a> or browse our <a href="/articles">guides</a>.</p></div></main>${siteFooter}</body></html>`
}

// 홈 화면에 삽입되는 최신 글 블록 (서버에서 렌더링 → 크롤러에도 보임)
export function homeBlock(list: Article[], lang: Lang = 'en'): string {
  if (!list.length) return ''
  return `<section id="guides" class="guides-home">
<div class="wrap">
<div class="sec-eyebrow" data-wi18n="h_g_eyebrow">${esc(t(lang, 'h_g_eyebrow'))}</div>
<h2 data-wi18n="h_g_h2">${esc(t(lang, 'h_g_h2'))}</h2>
<div class="guides-grid">
${list
  .slice(0, 3)
  .map((a) => {
    const v = aV(a, lang)
    return `<a class="guide-card" href="${aPath(a, lang)}">
${coverImg(a, lang, '', true, 'display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:8px;margin:0 0 16px')}
<span class="bc-type" style="margin:0">${esc(v.category)}</span>
<h3>${esc(v.title)}</h3>
<p>${esc(v.description)}</p>
<span class="bc-area" style="margin:0">${esc(fmtDateL(a.date, lang))} &middot; ${esc(t(lang, 'a_min', { n: a.readMins }))}</span></a>`
  })
  .join('')}
</div>
<p class="best-all"><a href="${langPath(lang, '/articles')}" data-wi18n="h_g_all">${esc(t(lang, 'h_g_all'))}</a></p>
</div></section>`
}

// ── 언어별 홈 (/ = en, /ko, /ja ...): 본문 글자를 서버에서 채워 검색엔진·AI 크롤러가 그대로 읽을 수 있게 함 ──
const HT = HOME_T as Record<string, Record<string, string>>
const strip = (x: string) => x.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
export function renderHome(indexHtml: string, lang: Lang, list: Article[]): string {
  const T = { ...HT.en, ...(HT[lang] || {}) }
  // 치환 문자열 안의 `$'` 같은 특수 패턴이 해석되지 않도록 함수로 넣습니다
  let s = indexHtml.replace('<!--BEST_CLINICS-->', () => clinicsHomeBlock(lang)).replace('<!--LATEST_ARTICLES-->', () => questionsBlock(list, lang) + homeBlock(list, lang)).replace('<!--SEOUL_MAP-->', () => mapBlock(lang))
  const cut = s.indexOf('const T = {')
  const scriptAt = cut > 0 ? s.lastIndexOf('<script', cut) : s.length
  let body = s.slice(0, scriptAt)
  const rest = s.slice(scriptAt)
  body = body
    .replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="(\w+)"[^>]*>)(<\/\2>)/g, (m, o, _t, k, c) => (T[k] != null ? o + esc(T[k]) + c : m))
    .replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n-html="(\w+)"[^>]*>)(<\/\2>)/g, (m, o, _t, k, c) => (T[k] != null ? o + T[k] + c : m))
    .replace(/(<([a-z0-9]+)\b[^>]*\bdata-wi18n="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g, (_m, o, _t, k, _i, c) => o + esc(t(lang, k)) + c)
  const title = `K-LONGEVITY | ${strip(T.hero_h1 || '')}`
  const desc = strip(`${T.hero_lead || ''} ${T.hero_eyebrow || ''} · ${t(lang, 'h_reg_short')}`).slice(0, 300)
  const url = SITE + homePath(lang)
  const altTags = [...LANGS.map((l) => `<link rel="alternate" hreflang="${HL[l]}" href="${SITE}${homePath(l)}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}/">`].join('\n')
  body = body
    .replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${HL[lang]}"${lang === 'ar' ? ' dir="rtl"' : ''}>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace('</head>', `${altTags}\n<script>window.KL_LANG=${JSON.stringify(lang)}</script>\n</head>`)
  return body + rest
}

export function sitemapXml(list: Article[], homeLastmod: string): string {
  const u = (loc: string, lm: string, cf: string, pr: string) =>
    `<url><loc>${SITE}${loc}</loc><lastmod>${lm}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`
  const multi = (path: string, lm: string, pr: string) =>
    LANGS.map((l) => {
      const alts = [...LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${HL[x]}" href="${SITE}${langPath(x, path)}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${path}"/>`].join('')
      return `<url><loc>${SITE}${langPath(l, path)}</loc><lastmod>${lm}</lastmod><changefreq>weekly</changefreq><priority>${l === 'en' ? pr : '0.6'}</priority>${alts}</url>`
    }).join('\n')
  const latest = CLINICS.map((c) => c.verified).sort().pop() || homeLastmod
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `<url><loc>${SITE}${homePath(l)}</loc><lastmod>${homeLastmod}</lastmod><changefreq>weekly</changefreq><priority>${l === 'en' ? '1.0' : '0.8'}</priority>${[...LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${HL[x]}" href="${SITE}${homePath(x)}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`].join('')}</url>`).join('\n')}
${multi('/articles', list[0]?.date || homeLastmod, '0.9')}
${multi('/clinics', latest, '0.9')}
${partnersSitemap()}
${modelsSitemap()}
${ellaSitemap()}
${creatorsSitemap()}
${CLINICS.map((c) => multi('/clinics/' + c.slug, c.verified, '0.8')).join('\n')}
${list.map((a) => { const ls = aLangs(a); const al = [...ls.map((x) => `<xhtml:link rel="alternate" hreflang="${HL[x]}" href="${SITE}${langPath(x, '/articles/' + a.slug)}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/articles/${a.slug}"/>`].join(''); return ls.map((l) => `<url><loc>${SITE}${langPath(l, '/articles/' + a.slug)}</loc><lastmod>${a.updated}</lastmod><changefreq>monthly</changefreq><priority>${l === 'en' ? '0.8' : '0.6'}</priority>${al}</url>`).join('\n') }).join('\n')}
</urlset>`
}

export function rssXml(list: Article[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${SITE_NAME} - Korea Medical Tourism Guides</title>
<link>${SITE}/articles</link>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<description>Source-based guides for international patients considering treatment in Korea.</description>
<language>en</language>
${list
  .map(
    (a) => `<item><title>${esc(a.title)}</title><link>${SITE}/articles/${a.slug}</link><guid isPermaLink="true">${SITE}/articles/${a.slug}</guid><pubDate>${new Date(a.date + 'T00:00:00+09:00').toUTCString()}</pubDate><description>${esc(a.description)}</description></item>`,
  )
  .join('\n')}
</channel></rss>`
}

export function llmsTxt(list: Article[]): string {
  return `# ${SITE_NAME}

> ${SITE_NAME} (by IDEAFIRST) is a Korea medical and longevity travel platform for international patients, available in 8 languages (KO, EN, JA, ZH, MN, VI, AR, TH). The articles below are source-based guides written in English. Each article lists its sources and the date it was last updated; policies and prices can change.

## Partner clinics and doctors (Seoul)
Pages are available in 8 languages: English at /clinics, and /ko/clinics, /ja/clinics, /zh/clinics, /mn/clinics, /vi/clinics, /ar/clinics, /th/clinics (AI-translated from the English source; each clinic's official website is the source of record).
${[...BEST, ...CHECKED].map((c) => `- [${c.name}${c.nameKo ? ` (${c.nameKo})` : ''}](${SITE}/clinics/${c.slug}): ${c.type}, ${c.area}. Doctors: ${c.doctors.map((d) => d.name).join(', ')}.${c.officialUrl ? ` Official site: ${c.officialUrl}` : ''}`).join('\n')}
- The full directory lists ${CLINICS.length} Seoul clinics and ${CLINICS.reduce((n, c) => n + c.doctors.length, 0)} doctors grouped by neighbourhood: [${SITE}/clinics](${SITE}/clinics). Every clinic has its own page at ${SITE}/clinics/<slug> (see the sitemap).

## Guides
${list.map((a) => `- [${a.title}](${SITE}/articles/${a.slug}): ${a.description}`).join('\n')}

## Other
- [K-LONGEVITY Crew (partner programme)](${SITE}/partners): How creators, agencies, travel companies, interpreters and overseas clinics apply to work with K-LONGEVITY. No income is promised; terms are set by written agreement.
- [Seoul for Creators](${SITE}/creators): Guides for creators visiting Seoul: timing a clinic visit around a concert, festival or shoot, disclosing sponsored treatment, and what Korean medical advertising law allows.
- [K-LONGEVITY Model Casting](${SITE}/model): Open casting for creators and influencers. Selected models receive a sponsored programme at partner clinics in Seoul and a contracted fee; scope and fee are set only in a written agreement, treatment depends on a doctor's assessment, and all content must be disclosed as sponsored.
- [ELLA by K-LONGEVITY (goods)](${SITE}/goods/ella): The signature fragrance of K-LONGEVITY, a 50 mL gift edition for overseas guests and partners, with its product film and origin film. A fragrance with no medical purpose.
- [Patient statistics (official annual data)](${SITE}/#news): Foreign patient statistics from Korea's Ministry of Health and Welfare and KHIDI.
- [RSS feed](${SITE}/feed.xml)
- [Sitemap](${SITE}/sitemap.xml)
`
}

export const robotsTxt = `User-agent: *
Allow: /

# AI search / answer engines are welcome to cite our articles
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
`

// ───────── Clinics & doctors directory (8 languages) ─────────
const LATEST = CLINICS.map((c) => c.verified).sort().pop() || '2026-12-14'
// 홈 화면/위젯에 노출하는 클리닉: BEST → 공식 홈페이지 확인 클리닉
const HOME = [...BEST, ...CHECKED]
// 대표 병원(HOME)만 카드 이미지 보유: /static/clinics/<slug>.webp (800x600, 사이트 톤 통일 타일)
const IMG_SET = new Set(HOME.map((c) => c.slug))
const imgUrl = (c: Clinic) => (IMG_SET.has(c.slug) ? `/static/clinics/${c.slug}.webp` : '')
const imgTag = (c: Clinic, lang: Lang, cls = 'cimg') => {
  const u = imgUrl(c)
  return u ? `<img class="${cls}" src="${u}" width="800" height="600" loading="lazy" decoding="async" alt="${esc(cName(c, lang))}">` : ''
}

const cName = (c: Clinic, lang: Lang) => (lang === 'ko' ? c.nameKo || c.name : c.name)
const cAlt = (c: Clinic, lang: Lang) => (lang === 'ko' ? (c.nameKo ? c.name : '') : c.nameKo)
const dName = (d: Doctor, lang: Lang) => (lang === 'ko' ? d.nameKo || d.name : d.name)
const dAlt = (d: Doctor, lang: Lang) => (lang === 'ko' ? (d.nameKo ? d.name : '') : d.nameKo)

// "Dr." 같은 약어에서 끊기지 않도록 첫 문장을 추출
const firstSentence = (s: string) => {
  const p = s.replace(/Dr\. /g, 'Dr.\u0001')
  const m = p.match(/^[\s\S]+?[.。．!?？！](?=\s|$)/)
  const r = (m ? m[0] : p).replace(/\u0001/g, ' ')
  return r.length > 260 ? r.slice(0, 257) + '…' : r
}

type DocView = { d: Doctor; role: string; specialty: string; credentials: string[] }
type View = {
  type: string
  area: string
  hours: string
  summary: string
  mainTreatments: string[]
  highlights: string[]
  note: string
  doctors: DocView[]
  extraFaq: { q: string; a: string }[]
  relatedTitle: string
}

const cyLabel = (lang: Lang, p: string, k: string) => t(lang, p + k)
function cylView(c: Clinic, lang: Lang): View {
  const r = c.rk || ''
  const area = r ? t(lang, 'cy_area', { r: t(lang, 'r_' + r) }) : t(lang, 'r_x')
  const type = t(lang, 'cy_c_' + (c.cyl?.c || 'plastic'))
  const main = (c.cyl?.m || []).map((k) => cyLabel(lang, 'cy_t_', k))
  const vars = { nm: cName(c, lang), type: lang === 'en' ? type.toLowerCase() : type, area, n: c.doctors.length, list: main.join(', ') }
  return {
    type,
    area,
    hours: '',
    summary: main.length ? t(lang, 'cy_summary', vars) : t(lang, 'cy_summary2', vars),
    mainTreatments: main,
    highlights: [],
    note: '',
    doctors: c.doctors.map((d) => ({
      d,
      role: t(lang, 'cy_p_' + (d.cy?.pos || 'director')),
      specialty: d.cy?.spec ? t(lang, 'cy_s_' + d.cy.spec) : '',
      credentials: (d.cy?.f || []).map((k) => cyLabel(lang, 'cy_t_', k)),
    })),
    extraFaq: [],
    relatedTitle: '',
  }
}

function view(c: Clinic, lang: Lang): View {
  if (!isCurated(c)) return cylView(c, lang)
  const x = clinicTr(lang, c.slug)
  if (!x) {
    return {
      type: c.type,
      area: c.area,
      hours: c.hours || '',
      summary: c.summary,
      mainTreatments: c.mainTreatments,
      highlights: c.highlights,
      note: c.note || '',
      doctors: c.doctors.map((d) => ({ d, role: d.role, specialty: d.specialty || '', credentials: d.credentials })),
      extraFaq: c.extraFaq || [],
      relatedTitle: c.relatedArticle?.title || '',
    }
  }
  return {
    type: x.type,
    area: x.area,
    hours: x.hours || '',
    summary: x.summary,
    mainTreatments: x.mainTreatments,
    highlights: x.highlights,
    note: x.note || '',
    doctors: c.doctors.map((d, i) => ({
      d,
      role: x.doctors[i]?.role || d.role,
      specialty: x.doctors[i]?.specialty || '',
      credentials: x.doctors[i]?.credentials || d.credentials,
    })),
    extraFaq: x.extraFaq || [],
    relatedTitle: x.relatedTitle || c.relatedArticle?.title || '',
  }
}

const tLabel = (lang: Lang, k: string) => t(lang, 't_' + k)
const alts = (path: string) => [...LANGS.map((l) => ({ hl: HL[l], href: langPath(l, path) })), { hl: 'x-default', href: path }]
const bodyCls = (lang: Lang) => (lang === 'en' ? '' : ' class="nl"')
const aiNote = (lang: Lang) => (lang === 'en' ? '' : `<p class="ainote">${esc(t(lang, 'ai_note'))}</p>`)

const bestBadge = (c: Clinic, lang: Lang) => (isCurated(c) ? `<span class="badge best">${esc(t(lang, 'cy_best_badge'))}</span>` : '')
const areaLabel = (c: Clinic, lang: Lang) => t(lang, 'r_' + (c.rk || 'x'))
const qAttr = (c: Clinic, lang: Lang) =>
  esc([c.name, c.nameKo, areaLabel(c, 'en'), areaLabel(c, lang), c.rk || '', ...c.doctors.flatMap((d) => [d.name, d.nameKo])].join(' ').toLowerCase())
const nDocs = (c: Clinic, lang: Lang) => {
  const n = t(lang, 'l_doctors_n', { n: c.doctors.length })
  return lang === 'en' && c.doctors.length === 1 ? n.replace('1 doctors', '1 doctor') : n
}

const clinicCard = (c: Clinic, lang: Lang, withQ = false) => {
  const v = view(c, lang)
  let n = t(lang, 'l_doctors_n', { n: c.doctors.length })
  if (lang === 'en' && c.doctors.length === 1) n = n.replace('1 doctors', '1 doctor')
  return `<a class="card" href="${langPath(lang, '/clinics/' + c.slug)}"${withQ ? ` data-q="${qAttr(c, lang)}"` : ''}>
${imgTag(c, lang)}<span class="cat">${esc(v.type)}</span>${bestBadge(c, lang)}
<h3>${esc(cName(c, lang))}</h3>
<p class="m">${[cAlt(c, lang), v.area].filter(Boolean).map(esc).join(' &middot; ')}</p>
<p>${esc(firstSentence(v.summary))}</p>
<div class="chips">${c.tags.slice(0, 4).map((k) => `<span class="chip">${esc(tLabel(lang, k))}</span>`).join('')}</div>
<span class="m">${esc(n)}</span>
</a>`
}

const doctorBlock = (dv: DocView, c: Clinic, lang: Lang) => {
  const d = dv.d
  const alt = dAlt(d, lang)
  const cyl = d.source === 'cyl'
  const badge = cyl ? '' : `<span class="badge ${d.source}">${esc(t(lang, d.source === 'official' ? 'd_official' : 'd_public'))}</span>`
  const body = cyl
    ? dv.credentials.length
      ? `<p class="m"><b>${esc(t(lang, 'cy_fields'))}</b> ${esc(dv.credentials.join(' · '))}</p>`
      : ''
    : `<ul>${dv.credentials.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
  const link = cyl
    ? ''
    : d.profileUrl
      ? `<a href="${esc(d.profileUrl)}" rel="noopener nofollow" target="_blank">${esc(t(lang, 'd_view'))}</a>`
      : c.officialUrl
        ? `<a href="${esc(c.officialUrl)}" rel="noopener nofollow" target="_blank">${esc(t(lang, 'd_check'))}</a>`
        : ''
  return `<div class="dr">
<h3>${esc(dName(d, lang))}${alt ? ` <span lang="${lang === 'ko' ? 'en' : 'ko'}">(${esc(alt)})</span>` : ''}${badge}</h3>
<p class="role">${esc(dv.role)}${dv.specialty ? ' &middot; ' + esc(dv.specialty) : ''}</p>
${body}
${link}
</div>`
}

const clinicFaq = (c: Clinic, v: View, lang: Lang) => {
  const name = cName(c, lang)
  const address = lang === 'ko' ? c.addressKo : c.address
  if (!isCurated(c))
    return [
      { q: t(lang, 'faq_q2', { name }), a: t(lang, 'faq_a2', { docs: v.doctors.map((x) => `${dName(x.d, lang)} (${x.role})`).join('; ') }) },
      { q: t(lang, 'faq_q3', { name }), a: t(lang, 'faq_a3', { address, area: v.area }) },
      { q: t(lang, 'faq_q4'), a: t(lang, 'faq_a4') },
    ]
  return [
    { q: t(lang, 'faq_q1', { name }), a: v.summary },
    { q: t(lang, 'faq_q2', { name }), a: t(lang, 'faq_a2', { docs: v.doctors.map((x) => `${dName(x.d, lang)} (${x.role})`).join('; ') }) },
    { q: t(lang, 'faq_q3', { name }), a: t(lang, 'faq_a3', { address, area: v.area }) + (v.hours ? ' ' + t(lang, 'faq_hours', { hours: v.hours }) : '') },
    { q: t(lang, 'faq_q4'), a: t(lang, 'faq_a4') },
    ...v.extraFaq,
  ]
}

const SEARCH_JS = `<script>(function(){var i=document.getElementById('cy-q');if(!i)return;var n=document.getElementById('cy-none');i.addEventListener('input',function(){var q=i.value.trim().toLowerCase(),c=0;document.querySelectorAll('[data-q]').forEach(function(e){var h=q&&e.getAttribute('data-q').indexOf(q)<0;e.hidden=!!h;if(!h)c++});document.querySelectorAll('.cy-grp').forEach(function(g){g.hidden=!g.querySelector('[data-q]:not([hidden])')});if(n)n.hidden=!q||c>0})})();</script>`

const groupedAll = (lang: Lang) => {
  const groups = new Map<string, Clinic[]>()
  for (const c of CLINICS) {
    if (isCurated(c)) continue
    const k = c.rk || ''
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k)!.push(c)
  }
  const order = [...groups.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
  return order
    .map(([k, list]) => {
      const label = t(lang, 'r_' + (k || 'x'))
      return `<section class="cy-grp"><h3>${esc(label)} (${list.length})</h3><ul class="cy-list">${list
        .map(
          (c) =>
            `<li data-q="${qAttr(c, lang)}"><a href="${langPath(lang, '/clinics/' + c.slug)}">${esc(cName(c, lang))}</a><span class="m">${[cAlt(c, lang), nDocs(c, lang)].filter(Boolean).map(esc).join(' &middot; ')}</span></li>`,
        )
        .join('')}</ul></section>`
    })
    .join('\n')
}

export function clinicsListPage(lang: Lang = 'en'): string {
  const path = langPath(lang, '/clinics')
  const url = SITE + path
  const featured = [...BEST, ...CHECKED]
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t(lang, 'l_title'),
      url,
      inLanguage: HL[lang],
      numberOfItems: CLINICS.length,
      itemListElement: featured.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${langPath(lang, '/clinics/' + c.slug)}`, name: cName(c, lang) })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(lang, 'crumb_home'), item: SITE + homePath(lang) },
        { '@type': 'ListItem', position: 2, name: t(lang, 'nav_clinics'), item: url },
      ],
    },
  ]
  const cats = Object.keys(TREATMENT_LABELS).filter((k) => CLINICS.some((c) => (c.tags as string[]).includes(k)))
  const date = fmtDateL(LATEST, lang)
  const rest = CLINICS.length - featured.length
  return `${head({
    title: `${t(lang, 'l_title')} | ${SITE_NAME}`,
    desc: t(lang, 'cy_l_desc', { n: CLINICS.length }),
    path,
    lang,
    alts: alts('/clinics'),
    extra: ld.map(jsonld).join('\n'),
  })}
<body${bodyCls(lang)}>
${headerL(lang, '/clinics')}
<main><div class="wrap wide">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(lang)}">${esc(t(lang, 'crumb_home'))}</a> / ${esc(t(lang, 'nav_clinics'))}</nav>
<h1>${esc(t(lang, 'l_title'))}</h1>
<p class="meta">${esc(t(lang, 'cy_l_meta', { n: CLINICS.length, date }))}</p>
${aiNote(lang)}
<section class="takeaways" aria-label="${esc(t(lang, 'key_takeaways'))}"><h2>${esc(t(lang, 'key_takeaways'))}</h2><ul>
<li>${esc(t(lang, 'cy_l_k1'))}</li>
<li>${esc(t(lang, 'cy_l_k2'))}</li>
<li>${esc(t(lang, 'cy_l_k3'))}</li>
</ul></section>
<div class="srch"><input id="cy-q" type="search" placeholder="${esc(t(lang, 'cy_search_ph'))}" aria-label="${esc(t(lang, 'cy_search_ph'))}"></div>
<p id="cy-none" hidden>${esc(t(lang, 'cy_no_result'))}</p>
${featuredBlock(lang)}
<section id="best-clinics" class="best-sec" aria-label="${esc(t(lang, 'cy_best_title'))}"><h2>${esc(t(lang, 'cy_best_title'))}</h2>
<p class="meta">${esc(t(lang, 'cy_best_sub'))}</p>
<div class="chips">${cats.map((k) => `<span class="chip">${esc(tLabel(lang, k))}</span>`).join('')}</div>
<div class="grid">${BEST.map((c) => clinicCard(c, lang, true)).join('')}</div></section>
${CHECKED.length ? `<section id="checked-clinics" aria-label="${esc(t(lang, 'cy_ver_title'))}"><h2>${esc(t(lang, 'cy_ver_title'))}</h2>
<p class="meta">${esc(t(lang, 'cy_ver_sub'))}</p>
<div class="grid">${CHECKED.map((c) => clinicCard(c, lang, true)).join('')}</div></section>` : ''}
<section id="all-clinics" aria-label="${esc(t(lang, 'cy_all_title', { n: rest }))}"><h2>${esc(t(lang, 'cy_all_title', { n: rest }))}</h2>
<p class="meta">${esc(t(lang, 'cy_all_sub'))}</p>
${groupedAll(lang)}</section>
<div class="cta-box"><p>${esc(t(lang, 'l_cta'))}</p><a href="${homePath(lang)}#consult">${esc(t(lang, 'btn_consult'))}</a></div>
<section class="klw-quick" data-quick></section>
<p class="disclaimer">${esc(t(lang, 'cy_l_disc', { date }))}</p>
</div></main>
${footerL(lang, 'K-LONGEVITY clinics directory')}
${SEARCH_JS}
</body></html>`
}

export function clinicPage(c: Clinic, lang: Lang = 'en'): string {
  const path = langPath(lang, '/clinics/' + c.slug)
  const url = SITE + path
  const v = view(c, lang)
  const faq = clinicFaq(c, v, lang)
  const name = cName(c, lang)
  const docNames = v.doctors.map((x) => dName(x.d, lang)).join(', ')
  const date = fmtDateL(c.verified, lang)
  const ld: unknown[] = [
    {
      '@context': 'https://schema.org',
      '@type': ['MedicalClinic', 'LocalBusiness'],
      '@id': url + '#clinic',
      name: c.name,
      ...(c.nameKo ? { alternateName: c.nameKo } : {}),
      description: firstSentence(v.summary),
      inLanguage: HL[lang],
      ...(imgUrl(c) ? { image: SITE + imgUrl(c) } : {}),
      ...(c.officialUrl ? { url: c.officialUrl, sameAs: [c.officialUrl] } : { url }),
      medicalSpecialty: c.schemaSpecialty,
      ...(c.phoneIntl ? { telephone: c.phoneIntl } : {}),
      address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: 'Seoul', addressCountry: 'KR' },
      ...(v.mainTreatments.length ? { availableService: v.mainTreatments.map((x) => ({ '@type': 'MedicalProcedure', name: x })) } : {}),
      employee: v.doctors.map((x) => ({
        '@type': 'Physician',
        name: x.d.name,
        ...(x.d.nameKo ? { alternateName: x.d.nameKo } : {}),
        jobTitle: x.role,
        worksFor: { '@id': url + '#clinic' },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: HL[lang],
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(lang, 'crumb_home'), item: SITE + homePath(lang) },
        { '@type': 'ListItem', position: 2, name: t(lang, 'nav_clinics'), item: SITE + langPath(lang, '/clinics') },
        { '@type': 'ListItem', position: 3, name, item: url },
      ],
    },
  ]
const sameArea = CLINICS.filter((x) => x.slug !== c.slug && (x.rk || '') === (c.rk || '') && isCurated(x) === isCurated(c))
  const others = [...sameArea, ...CLINICS.filter((x) => x.slug !== c.slug && !sameArea.includes(x))].slice(0, 3)
  const phone = c.phoneIntl ? `<a href="tel:${esc(c.phoneIntl)}">${esc(c.phone)}</a>` : esc(t(lang, 'see_official'))
  const addr = lang === 'ko' ? esc(c.addressKo) : `${esc(c.address)}<br><span lang="ko">${esc(c.addressKo)}</span>`
  return `${head({
    title: `${c.nameKo ? t(lang, 'c_title', { name: c.name, nameKo: c.nameKo }) : t(lang, 'cy_title', { nm: c.name })} | ${SITE_NAME}`,
    desc: (isCurated(c) ? t(lang, 'c_desc', { name, area: v.area, docs: docNames }) : t(lang, 'cy_desc', { name, area: v.area, n: c.doctors.length })).slice(0, 300),
    path,
    lang,
    alts: alts('/clinics/' + c.slug),
    modified: c.verified,
    image: imgUrl(c),
    extra: ld.map(jsonld).join('\n'),
  })}
<body${bodyCls(lang)}>
${headerL(lang, '/clinics/' + c.slug)}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(lang)}">${esc(t(lang, 'crumb_home'))}</a> / <a href="${langPath(lang, '/clinics')}">${esc(t(lang, 'nav_clinics'))}</a> / ${esc(name)}</nav>
<article>
<span class="cat">${esc(v.type)}</span>${bestBadge(c, lang)}
<h1>${esc(name)}${cAlt(c, lang) ? ` <span lang="${lang === 'ko' ? 'en' : 'ko'}" class="alt">${esc(cAlt(c, lang))}</span>` : ''}</h1>
<p class="meta">${esc(v.area)} &middot; ${esc(t(lang, isCurated(c) ? 'c_checked' : 'cy_checked'))} <time datetime="${c.verified}">${esc(date)}</time></p>
${imgTag(c, lang, 'cimg hero')}
${aiNote(lang)}
${isCurated(c) ? `<p class="partner"><span>${esc(t(lang, 'c_partner_note'))} <a href="${homePath(lang)}#consult">${esc(t(lang, 'btn_consult'))} &rarr;</a></span></p>` : ''}
<section class="takeaways" aria-label="${esc(t(lang, 'key_takeaways'))}"><h2>${esc(t(lang, 'key_takeaways'))}</h2><ul>
<li>${esc(firstSentence(v.summary))}</li>
${v.mainTreatments.length ? `<li>${esc(t(lang, 'c_k2', { list: v.mainTreatments.slice(0, 3).join('; ') }))}</li>` : ''}
<li>${esc(t(lang, 'c_k3', { n: c.doctors.length, docs: docNames }))}</li>
</ul></section>
<h2>${esc(t(lang, 'c_about'))}</h2>
<p>${esc(v.summary)}</p>
<dl class="facts">
<dt>${esc(t(lang, 'f_location'))}</dt><dd>${addr}</dd>
<dt>${esc(t(lang, 'f_area'))}</dt><dd>${esc(v.area)}</dd>
${c.phoneIntl || isCurated(c) ? `<dt>${esc(t(lang, 'f_phone'))}</dt><dd>${phone}</dd>` : ''}
${v.hours ? `<dt>${esc(t(lang, 'f_hours'))}</dt><dd>${esc(v.hours)}</dd>` : ''}
${c.officialUrl ? `<dt>${esc(t(lang, 'f_official'))}</dt><dd><a href="${esc(c.officialUrl)}" rel="noopener nofollow" target="_blank">${esc(c.officialUrl)}</a></dd>` : ''}
</dl>
${v.note ? `<p class="notice">${esc(v.note)}</p>` : ''}
${v.mainTreatments.length ? `<h2>${esc(t(lang, 'c_main'))}</h2>
<ul>${v.mainTreatments.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${isCurated(c) ? `<div class="chips">${c.tags.map((k) => `<span class="chip">${esc(tLabel(lang, k))}</span>`).join('')}</div>` : ''}
<h2>${esc(isCurated(c) ? t(lang, 'c_doctors') : t(lang, 'cy_doctors_h', { n: c.doctors.length }))}</h2>
${v.doctors.map((x) => doctorBlock(x, c, lang)).join('')}
${c.doctorsUrl ? `<p><a href="${esc(c.doctorsUrl)}" rel="noopener nofollow" target="_blank">${esc(t(lang, 'c_fullteam'))}</a></p>` : ''}
${c.relatedArticle ? `<p>${esc(t(lang, 'c_related'))}: <a href="${esc(c.relatedArticle.url)}">${esc(v.relatedTitle)}</a></p>` : ''}
<section class="faq" aria-label="${esc(t(lang, 'c_faq'))}"><h2>${esc(t(lang, 'c_faq'))}</h2>
${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>
<section class="sources" aria-label="${esc(t(lang, 'c_sources'))}"><h2>${esc(t(lang, 'c_sources'))}</h2><ul>
${c.officialUrl ? `<li><a href="${esc(c.officialUrl)}" rel="noopener nofollow" target="_blank">${esc(t(lang, 'c_official_src', { nameKo: c.nameKo }))}</a></li>` : `<li>${esc(t(lang, 'cy_src'))}</li>`}
${c.doctorsUrl ? `<li><a href="${esc(c.doctorsUrl)}" rel="noopener nofollow" target="_blank">${esc(t(lang, 'c_team_src'))}</a></li>` : ''}
${(c.extraSources || []).map((s) => `<li><a href="${esc(s.url)}" rel="noopener nofollow" target="_blank">${esc(s.name)}</a></li>`).join('')}
</ul></section>
<p class="disclaimer">${esc(t(lang, isCurated(c) ? 'c_disc' : 'cy_disc', { date }))}</p>
</article>
<div class="cta-box"><p>${esc(t(lang, 'c_cta', { name }))}</p><a href="${homePath(lang)}#consult">${esc(t(lang, 'btn_consult'))}</a></div>
<section class="klw-quick" data-quick></section>
<section class="more"><h2>${esc(t(lang, 'c_other'))}</h2>${others.map((x) => clinicCard(x, lang)).join('')}<p><a href="${langPath(lang, '/clinics')}">${esc(t(lang, 'c_all'))} &rarr;</a></p></section>
</div></main>
${footerL(lang, c.name)}
</body></html>`
}

// 홈 화면 파트너 클리닉 블록 (서버 렌더링=영문, 이후 kl-ui.js가 선택 언어로 치환)
export function clinicsHomeBlock(lang: Lang = 'en'): string {
  return `<section id="clinics" class="best-home">
<div class="wrap">
<div class="sec-eyebrow" data-wi18n="h_eyebrow">${esc(t(lang, 'h_eyebrow'))}</div>
<h2 data-wi18n="h_h2">${esc(t(lang, 'h_h2'))}</h2>
<p class="sec-sub" data-wi18n="h_p">${esc(t(lang, 'h_p'))}</p>
${featuredBlock(lang)}
<div class="best-grid">
${HOME.map((c) => {
  const v = view(c, lang)
  return `<a class="best-card" href="${langPath(lang, '/clinics/' + c.slug)}" data-lp="/clinics/${c.slug}">
<img src="${imgUrl(c)}" width="800" height="600" loading="lazy" decoding="async" alt="${esc(cName(c, lang))}">
<span class="bc-badge" data-wi18n="cy_best_badge">${esc(t(lang, 'cy_best_badge'))}</span>
<span class="bc-type" data-ct="${c.slug}">${esc(v.type)}</span>
<h3 data-cn="${c.slug}">${esc(cName(c, lang))}</h3>
<span class="bc-area" data-ca="${c.slug}">${[cAlt(c, lang), v.area].filter(Boolean).map(esc).join(' &middot; ')}</span></a>`
}).join('')}
</div>
<p class="best-all"><a href="${langPath(lang, '/clinics')}" data-lp="/clinics" data-wi18n="h_all">${esc(t(lang, 'h_all'))}</a></p>
</div></section>
${finderBlock(lang)}
${plannerBlock(lang)}
${trustHomeBlock()}`
}

// ── 이달의 추천 병원: 제휴 병원을 매월 주제(진료 분야)별로 돌아가며 소개. 순위가 아님. 수동 지정은 FEATURED_OVERRIDE 에 'YYYY-MM' 로 추가 ──
const FEATURE_THEMES: TreatmentKey[] = ['skin', 'lifting', 'eyes', 'injectables', 'contouring', 'regen', 'nose', 'body', 'eye-care']
const FEATURED_OVERRIDE: Record<string, { theme: TreatmentKey; slugs: string[] }> = {}
export function featuredNow(now = new Date()): { ym: string; theme: TreatmentKey; clinics: Clinic[] } {
  const k = new Date(now.getTime() + 9 * 3600 * 1000) // KST
  const y = k.getUTCFullYear()
  const m = k.getUTCMonth()
  const ym = `${y}-${String(m + 1).padStart(2, '0')}`
  const ov = FEATURED_OVERRIDE[ym]
  if (ov) return { ym, theme: ov.theme, clinics: ov.slugs.map((x) => HOME.find((c) => c.slug === x)).filter(Boolean) as Clinic[] }
  const idx = y * 12 + m
  const theme = FEATURE_THEMES[idx % FEATURE_THEMES.length]
  const pool = HOME.filter((c) => (c.tags as string[]).includes(theme))
  const start = pool.length ? idx % pool.length : 0
  return { ym, theme, clinics: [...pool.slice(start), ...pool.slice(0, start)].slice(0, 4) }
}
const monthLabel = (ym: string, lang: Lang) => {
  try {
    return new Date(ym + '-01T00:00:00Z').toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang === 'th' ? 'th-TH-u-ca-gregory' : lang, { year: 'numeric', month: 'long', timeZone: 'UTC' })
  } catch {
    return ym
  }
}
export function featuredBlock(lang: Lang = 'en'): string {
  const f = featuredNow()
  if (!f.clinics.length) return ''
  return `<div class="feat" id="featured">
<div class="feat-head"><span class="feat-tag">${esc(t(lang, 'h_feat_eyebrow'))}</span><b>${esc(monthLabel(f.ym, lang))} &middot; ${esc(tLabel(lang, f.theme))}</b></div>
<div class="feat-grid">
${f.clinics.map((c) => {
  const v = view(c, lang)
  return `<a class="feat-card" href="${langPath(lang, '/clinics/' + c.slug)}">
<img src="${imgUrl(c)}" width="800" height="600" loading="lazy" decoding="async" alt="${esc(cName(c, lang))}">
<span><i>${esc(v.type)}</i><b>${esc(cName(c, lang))}</b><small>${esc(firstSentence(v.summary))}</small></span></a>`
}).join('')}
</div>
<p class="feat-note">${esc(t(lang, 'h_feat_note'))}</p>
</div>`
}

// ── 병원 찾기: 질문 3개 → 맞는 제휴 병원. 진단이 아니라 상담 준비용 ──
export function finderBlock(lang: Lang = 'en'): string {
  const data = HOME.map((c) => {
    const v = view(c, lang)
    return { s: c.slug, n: cName(c, lang), t: v.type, a: v.area, g: c.tags, k: c.schemaSpecialty === 'PlasticSurgery' ? 'ps' : 'ns', u: langPath(lang, '/clinics/' + c.slug), i: imgUrl(c) }
  })
  const focus = (Object.keys(TREATMENT_LABELS) as TreatmentKey[]).filter((k) => HOME.some((c) => (c.tags as string[]).includes(k)))
  const opt = (q: number, v: string, label: string) => `<button type="button" class="fq-opt" data-q="${q}" data-v="${v}">${esc(label)}</button>`
  const L = { res: t(lang, 'h_q_res'), none: t(lang, 'h_q_none'), short: t(lang, 'h_q_short'), msg: t(lang, 'h_q_msg') }
  return `<section id="finder" class="finder">
<div class="wrap">
<div class="sec-eyebrow">${esc(t(lang, 'h_q_eyebrow'))}</div>
<h2>${esc(t(lang, 'h_q_title'))}</h2>
<p class="sec-sub">${esc(t(lang, 'h_q_sub'))}</p>
<div class="fq-box">
<div class="fq-bar"><i id="fqBar"></i></div>
<div class="fq-step" data-step="1"><h3><span>1/3</span> ${esc(t(lang, 'h_q1'))}</h3><div class="fq-opts">${focus.map((k) => opt(1, k, tLabel(lang, k))).join('')}</div></div>
<div class="fq-step" data-step="2" hidden><h3><span>2/3</span> ${esc(t(lang, 'h_q2'))}</h3><div class="fq-opts">${opt(2, 'a', t(lang, 'h_q2a'))}${opt(2, 'b', t(lang, 'h_q2b'))}${opt(2, 'c', t(lang, 'h_q2c'))}${opt(2, 'd', t(lang, 'h_q2d'))}</div></div>
<div class="fq-step" data-step="3" hidden><h3><span>3/3</span> ${esc(t(lang, 'h_q3'))}</h3><div class="fq-opts">${opt(3, 'ns', t(lang, 'h_q3a'))}${opt(3, 'ps', t(lang, 'h_q3b'))}${opt(3, 'any', t(lang, 'h_q3c'))}</div></div>
<div class="fq-step" data-step="4" hidden><h3 id="fqTitle"></h3><p class="fq-note" id="fqNote" hidden></p><div class="fq-res" id="fqRes"></div>
<div class="fq-act"><a class="btn solid" href="#consult" id="fqSend">${esc(t(lang, 'h_q_send'))}</a><button type="button" class="fq-again" id="fqAgain">${esc(t(lang, 'h_q_again'))}</button></div></div>
</div>
</div>
<script type="application/json" id="fqData">${JSON.stringify({ c: data, L }).replace(/</g, '\\u003c')}</script>
<script>
(function(){try{
var D=JSON.parse(document.getElementById('fqData').textContent),A={},T={};
var box=document.querySelector('.fq-box'),bar=document.getElementById('fqBar');
function show(n){box.querySelectorAll('.fq-step').forEach(function(s){s.hidden=s.getAttribute('data-step')!=String(n)});bar.style.width=((n-1)/3*100)+'%';}
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML;}
function result(){
  var list=D.c.filter(function(c){return c.g.indexOf(A[1])>=0});
  if(A[3]!=='any')list.sort(function(x,y){return (y.k===A[3])-(x.k===A[3])});
  list=list.slice(0,4);
  document.getElementById('fqTitle').textContent=list.length?D.L.res:D.L.none;
  var note=document.getElementById('fqNote');note.hidden=A[2]!=='a';note.textContent=D.L.short;
  document.getElementById('fqRes').innerHTML=list.map(function(c){return '<a class="feat-card" href="'+c.u+'"><img src="'+c.i+'" width="800" height="600" alt=""><span><i>'+esc(c.t)+'</i><b>'+esc(c.n)+'</b><small>'+esc(c.a)+'</small></span></a>'}).join('');
  show(4);bar.style.width='100%';
}
box.addEventListener('click',function(e){var b=e.target.closest('.fq-opt');if(!b)return;var q=+b.getAttribute('data-q');A[q]=b.getAttribute('data-v');T[q]=b.textContent;if(q<3)show(q+1);else result();});
document.getElementById('fqAgain').addEventListener('click',function(){A={};T={};show(1)});
document.getElementById('fqSend').addEventListener('click',function(){var m=document.getElementById('f_msg');if(m&&!m.value)m.value=D.L.msg+': '+[T[1],T[2],T[3]].filter(Boolean).join(' / ');});
}catch(e){}})();
</script>
</section>`
}

// ── 여행 플래너: 날짜 틀 + 예산 계산 (진료비는 병원 견적을 직접 입력, 호텔·경비는 바꿀 수 있는 가정값) ──
const JS_LOCALE: Record<string, string> = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', mn: 'mn-MN', vi: 'vi-VN', ar: 'ar', th: 'th-TH-u-ca-gregory' }
export function plannerBlock(lang: Lang = 'en'): string {
  const L = { loc: JS_LOCALE[lang] || 'en-US', t: [1, 2, 3, 4, 5, 6].map((i) => t(lang, 'h_p_t' + i)) }
  const f = (id: string, label: string, inner: string) => `<label class="pl-f" for="${id}"><span>${esc(label)}</span>${inner}</label>`
  return `<section id="planner" class="planner">
<div class="wrap">
<div class="sec-eyebrow">${esc(t(lang, 'h_p_eyebrow'))}</div>
<h2>${esc(t(lang, 'h_p_title'))}</h2>
<p class="sec-sub">${esc(t(lang, 'h_p_sub'))}</p>
<div class="pl-grid">
<form class="pl-form" id="plForm" onsubmit="return false">
${f('plArr', t(lang, 'h_p_arr'), '<input type="date" id="plArr">')}
${f('plN', t(lang, 'h_p_nights'), '<input type="number" id="plN" min="1" max="60" value="7" inputmode="numeric">')}
${f('plP', t(lang, 'h_p_people'), '<input type="number" id="plP" min="1" max="8" value="1" inputmode="numeric">')}
${f('plH', t(lang, 'h_p_hotel'), `<select id="plH"><option value="120,60">${esc(t(lang, 'h_p_h1'))}</option><option value="220,100" selected>${esc(t(lang, 'h_p_h2'))}</option><option value="450,180">${esc(t(lang, 'h_p_h3'))}</option></select>`)}
${f('plR', t(lang, 'h_p_night'), '<input type="number" id="plR" min="0" step="10" value="220" inputmode="numeric">')}
${f('plD', t(lang, 'h_p_daily'), '<input type="number" id="plD" min="0" step="10" value="100" inputmode="numeric">')}
${f('plF', t(lang, 'h_p_flight'), '<input type="number" id="plF" min="0" step="50" value="" placeholder="0" inputmode="numeric">')}
${f('plT', t(lang, 'h_p_treat'), '<input type="number" id="plT" min="0" step="100" value="" placeholder="0" inputmode="numeric">')}
</form>
<div class="pl-out">
<ol class="pl-time" id="plTime"></ol>
<dl class="pl-bud">
<div><dt>${esc(t(lang, 'h_p_bh'))}</dt><dd id="plBh"></dd></div>
<div><dt>${esc(t(lang, 'h_p_bd'))}</dt><dd id="plBd"></dd></div>
<div><dt>${esc(t(lang, 'h_p_bf'))}</dt><dd id="plBf"></dd></div>
<div><dt>${esc(t(lang, 'h_p_bt'))}</dt><dd id="plBt"></dd></div>
<div class="tot"><dt>${esc(t(lang, 'h_p_total'))}</dt><dd id="plTot"></dd></div>
</dl>
<p class="pl-note">${esc(t(lang, 'h_p_note'))}</p>
</div>
</div>
</div>
<script type="application/json" id="plData">${JSON.stringify(L).replace(/</g, '\\u003c')}</script>
<script>
(function(){try{
var L=JSON.parse(document.getElementById('plData').textContent),$=function(i){return document.getElementById(i)};
var arr=$('plArr'),d0=new Date(Date.now()+30*864e5);arr.value=d0.toISOString().slice(0,10);
function num(i,min,max){var v=parseFloat($(i).value);if(isNaN(v))v=0;return Math.max(min,Math.min(max,v));}
function money(v){try{return new Intl.NumberFormat(L.loc,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v)}catch(e){return '$'+Math.round(v)}}
function day(base,n){var d=new Date(base.getTime()+n*864e5);try{return d.toLocaleDateString(L.loc,{month:'short',day:'numeric',weekday:'short',timeZone:'UTC'})}catch(e){return d.toISOString().slice(0,10)}}
function calc(){
  var n=Math.round(num('plN',1,60)),p=Math.round(num('plP',1,8)),r=num('plR',0,1e5),dd=num('plD',0,1e5),f=num('plF',0,1e6),tr=num('plT',0,1e8);
  var base=new Date((arr.value||d0.toISOString().slice(0,10))+'T00:00:00Z');if(isNaN(base))base=d0;
  var rows=[[0,L.t[0]],[1,L.t[1]]],treat=n<=3?1:2;
  rows.push([treat,L.t[2]]);
  if(n>=5)rows.push([treat+1,L.t[3]]);
  if(n>=4)rows.push([n-1,L.t[4]]);
  rows.push([n,L.t[5]]);
  $('plTime').innerHTML=rows.map(function(x){return '<li><b>'+day(base,x[0])+'</b><span>'+x[1].replace(/</g,'&lt;')+'</span></li>'}).join('');
  var h=r*n*Math.ceil(p/2),e=dd*p*(n+1),fl=f*p;
  $('plBh').textContent=money(h);$('plBd').textContent=money(e);$('plBf').textContent=money(fl);$('plBt').textContent=money(tr);$('plTot').textContent=money(h+e+fl+tr);
}
$('plH').addEventListener('change',function(){var v=this.value.split(',');$('plR').value=v[0];$('plD').value=v[1];calc()});
$('plForm').addEventListener('input',calc);calc();
}catch(e){}})();
</script>
</section>`
}

// ── 강남 중심 지도: 병원 지역·호텔·관광지 (구글 지도 임베드 + 이름 목록). 위치 참고용, 제휴 아님 ──
export function mapBlock(lang: Lang = 'en'): string {
  const hl = lang === 'zh' ? 'zh-CN' : lang
  const emb = (q: string, z = 13) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&hl=${hl}&output=embed`
  const link = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  const tabs = [
    { k: 'c', label: t(lang, 'h_m_c'), src: emb('Apgujeong Rodeo Station, Gangnam-gu, Seoul', 14), items: HOME.map((c) => ({ n: cName(c, lang), q: `${c.nameKo || c.name} ${c.addressKo || c.address}` })) },
    { k: 'h', label: t(lang, 'h_m_h'), src: emb('5 star hotels in Gangnam-gu, Seoul'), items: HOTELS.map((n) => ({ n, q: n + ' Seoul' })) },
    { k: 's', label: t(lang, 'h_m_s'), src: emb('tourist attractions in Gangnam-gu, Seoul'), items: SIGHTS.map((n) => ({ n, q: n + ' Seoul' })) },
  ]
  return `<section id="map" class="map-sec">
<div class="wrap">
<div class="sec-eyebrow">${esc(t(lang, 'h_m_eyebrow'))}</div>
<h2>${esc(t(lang, 'h_m_title'))}</h2>
<p class="sec-sub">${esc(t(lang, 'h_m_sub'))}</p>
<div class="map-tabs" role="tablist">${tabs.map((x, i) => `<button type="button" class="map-tab${i ? '' : ' on'}" data-k="${x.k}" data-src="${esc(x.src)}">${esc(x.label)}</button>`).join('')}</div>
<div class="map-grid">
<div class="map-frame"><iframe id="mapFrame" title="${esc(t(lang, 'h_m_eyebrow'))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" data-src="${esc(tabs[0].src)}" allowfullscreen></iframe></div>
<div class="map-lists">${tabs.map((x, i) => `<ul class="map-list" data-k="${x.k}"${i ? ' hidden' : ''}>${x.items.map((it) => `<li><a href="${esc(link(it.q))}" target="_blank" rel="noopener nofollow">${esc(it.n)}<small>${esc(t(lang, 'h_m_open'))} &#8599;</small></a></li>`).join('')}</ul>`).join('')}</div>
</div>
</div>
<script>
(function(){try{
var fr=document.getElementById('mapFrame'),sec=document.getElementById('map');
function load(){if(!fr.src)fr.src=fr.getAttribute('data-src')}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){load();io.disconnect()}},{rootMargin:'300px'});io.observe(sec)}else load();
sec.querySelectorAll('.map-tab').forEach(function(b){b.addEventListener('click',function(){
  sec.querySelectorAll('.map-tab').forEach(function(x){x.classList.toggle('on',x===b)});
  var k=b.getAttribute('data-k');sec.querySelectorAll('.map-list').forEach(function(u){u.hidden=u.getAttribute('data-k')!==k});
  fr.setAttribute('data-src',b.getAttribute('data-src'));fr.src=b.getAttribute('data-src');
})});
}catch(e){}})();
</script>
</section>`
}

// ── 해외 환자가 가장 많이 묻는 질문 (src/content/questions.ts) ──
export function questionsBlock(list: Article[], lang: Lang = 'en'): string {
  const items = QUESTIONS.map((x) => {
    let href = x.href
    if (href.startsWith('/articles/')) {
      const a = list.find((y) => '/articles/' + y.slug === href)
      if (!a) return ''
      href = aPath(a, lang)
    }
    return `<li><a href="${esc(href)}"><span>${esc(x.q[lang] || x.q.en)}</span><i aria-hidden="true">&rarr;</i></a></li>`
  }).filter(Boolean)
  if (!items.length) return ''
  return `<section id="questions" class="qa-sec">
<div class="wrap">
<div class="sec-eyebrow">${esc(t(lang, 'h_qa_eyebrow'))}</div>
<h2>${esc(t(lang, 'h_qa_title'))}</h2>
<ol class="qa-list">${items.join('')}</ol>
</div></section>`
}

// 홈 화면 등록·신뢰 블록 (서버 렌더링=영문, 이후 kl-ui.js가 선택 언어로 치환)
export function trustHomeBlock(): string {
  const row = (lk: string, l: string, v: string, vk = '') => `<div><dt data-wi18n="${lk}">${l}</dt><dd${vk ? ` data-wi18n="${vk}"` : ''}>${v}</dd></div>`
  return `<section id="trust" class="trust-sec">
<div class="wrap trust-grid">
<div>
<div class="sec-eyebrow" data-wi18n="h_reg_eyebrow">Registration &amp; trust</div>
<h2 data-wi18n="h_reg_title">A registered, accountable partner in Korea</h2>
<p class="sec-sub" data-wi18n="h_reg_lead">K-LONGEVITY is operated by IDEAFIRST Co., Ltd., registered with the Seoul Metropolitan Government to attract international patients under Korean law.</p>
<p class="trust-cert"><a href="${REG.cert}" target="_blank" rel="noopener" data-wi18n="h_reg_cert">View registration certificate</a></p>
</div>
<dl class="trust-facts">
${row('h_reg_type_l', 'Status', 'Registered Foreign Patient Attraction Agency', 'h_reg_type')}
${row('h_reg_no_l', 'Registration No.', REG.no)}
${row('h_reg_auth_l', 'Issued by', 'Seoul Metropolitan Government', 'h_reg_auth')}
${row('h_reg_valid_l', 'Valid', REG.validFrom + ' – ' + REG.validTo)}
${row('h_reg_co_l', 'Operator', 'IDEAFIRST Co., Ltd.', 'h_reg_co')}
${row('h_reg_rep_l', 'Representative', 'Noah Yun', 'h_reg_rep')}
${row('h_reg_addr_l', 'Address', '6F, 602 Yeongdong-daero, Gangnam-gu, Seoul, Republic of Korea', 'h_reg_addr')}
</dl>
</div></section>`
}

// 클라이언트 위젯(kl-ui.js)에 주입되는 데이터: 언어별 UI 문구, 클리닉 카드 텍스트, 공개 연락처
export function klBootstrap(): string {
  const cards = Object.fromEntries(
    LANGS.map((l) => [
      l,
      Object.fromEntries(
        HOME.map((c) => {
          const v = view(c, l)
          return [c.slug, { n: cName(c, l), t: v.type, a: [cAlt(c, l), v.area].filter(Boolean).join(' · ') }]
        }),
      ),
    ]),
  )
  return 'window.KL=' + JSON.stringify({ ui: widgetDict(), cards, contact: CONTACT }) + ';\n'
}

// ───────── K-LONGEVITY Crew (파트너 모집) ─────────
// 번역이 있는 언어(PARTNER_LANGS)만 해당 언어 주소가 있고, 나머지는 영어(/partners)로 연결됩니다.
export const PARTNERS_UPDATED = '2026-12-19'
// function 선언(호이스팅): 모듈 초기화 때 footerL 이 먼저 호출됩니다.
export function partnersPath(lang: Lang): string {
  return hasPartnerTr(lang) ? langPath(lang, '/partners') : '/partners'
}
const partnerAlts = () => [...PARTNER_LANGS.map((l) => ({ hl: HL[l], href: langPath(l, '/partners') })), { hl: 'x-default', href: '/partners' }]
const partnersSitemap = () =>
  PARTNER_LANGS.map(
    (l) =>
      `<url><loc>${SITE}${langPath(l, '/partners')}</loc><lastmod>${PARTNERS_UPDATED}</lastmod><changefreq>monthly</changefreq><priority>${l === 'en' ? '0.8' : '0.6'}</priority>${partnerAlts()
        .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hl}" href="${SITE}${a.href}"/>`)
        .join('')}</url>`,
  ).join('\n')

const PARTNER_CSS = `<style>
h1,.plead,.pwho span{word-break:keep-all}
.pk{font-size:12px;letter-spacing:.18em;font-weight:600;color:var(--clay)}
.plead{font-size:18px;color:#4E4540;margin:0 0 30px;max-width:640px}
.pbtn{display:inline-block;background:var(--clay);color:#fff!important;padding:13px 28px;border-radius:99px;font-weight:600;text-decoration:none;border:0;font:inherit;font-weight:600;cursor:pointer}
.pbtn:hover{background:var(--clay-deep)}
.psec{margin:52px 0 0}
.psec h2{font-family:'Jost',Georgia,serif;font-size:28px;line-height:1.25;font-weight:600;margin:0 0 16px}
.pwho{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.pwho div{border:1px solid var(--line);border-radius:10px;padding:16px 18px;background:#fff}
.pwho b{display:block;font-size:16px;margin-bottom:4px}
.pwho span{font-size:14.5px;color:#4E4540;line-height:1.55;display:block}
.ptwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:28px}
.psec ul,.psec ol{margin:0 0 0 20px;font-size:16px}
.psec li{margin-bottom:8px}
.prule{background:var(--paper);border-left:4px solid var(--clay);border-radius:6px;padding:22px 24px}
.prule h2{font-size:15px;letter-spacing:.06em;text-transform:uppercase;font-family:inherit;color:var(--pine)}
.prule li{font-size:15px}
.pform{border:1px solid var(--line);border-radius:14px;padding:28px;background:#fff}
.pform label{display:block;font-size:13px;font-weight:600;color:var(--pine);margin:16px 0 6px}
.pform input,.pform select,.pform textarea{width:100%;border:1px solid var(--line);border-radius:8px;padding:11px 13px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}
.pform input:focus,.pform select:focus,.pform textarea:focus{outline:2px solid var(--clay);outline-offset:1px}
.pform .row{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
.pform .chk{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:14.5px;margin:18px 0}
.pform .chk input{width:auto;margin-top:5px}
.pform .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.pmsg{margin:16px 0 0;font-size:15.5px;font-weight:600}
.pmsg.err{color:#9A3324}
[dir=rtl] .prule{border-left:0;border-right:4px solid var(--clay)}
@media(max-width:600px){.pform{padding:20px}.pform .row{grid-template-columns:1fr}}
</style>`

export function partnersPage(lang: Lang = 'en'): string {
  const L: Lang = hasPartnerTr(lang) ? lang : 'en'
  const c = partnerCopy(L)
  const path = langPath(L, '/partners')
  const rules = c.rules.map((r) => r.split('{no}').join(REG.no))
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: c.h1,
      description: c.desc,
      url: SITE + path,
      inLanguage: HL[L],
      dateModified: PARTNERS_UPDATED,
      publisher,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(L, 'crumb_home'), item: SITE + homePath(L) },
        { '@type': 'ListItem', position: 2, name: c.nav, item: SITE + path },
      ],
    },
  ]
  const js = `(function(){var f=document.getElementById('pform');if(!f)return;var m=document.getElementById('pmsg');var OK=${JSON.stringify(c.ok)},FAIL=${JSON.stringify(c.fail.split('{email}').join(CONTACT.email))};
f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;var d={};new FormData(f).forEach(function(v,k){d[k]=v});d.lang=${JSON.stringify(L)};d.page=location.pathname;
fetch('/api/partner-apply',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json().then(function(j){return r.ok&&j.ok})}).catch(function(){return false}).then(function(ok){m.hidden=false;m.className='pmsg'+(ok?'':' err');m.textContent=ok?OK:FAIL;if(ok){f.reset();f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true})}else{b.disabled=false}})})})();`
  return `${head({ title: c.title, desc: c.desc, path, lang: L, alts: partnerAlts(), extra: ld.map(jsonld).join('\n') + PARTNER_CSS })}
<body${bodyCls(L)}>
${headerL(L)}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(L)}">${esc(t(L, 'crumb_home'))}</a> / ${esc(c.nav)}</nav>
<p class="pk">${esc(c.kicker)}</p>
<h1>${esc(c.h1)}</h1>
<p class="plead">${esc(c.lead)}</p>
<a class="pbtn" href="#apply">${esc(c.formH)}</a>
<section class="psec"><h2>${esc(c.whoH)}</h2><div class="pwho">${c.who.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div></section>
<section class="psec ptwo"><div><h2>${esc(c.doH)}</h2><ul>${c.doL.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h2>${esc(c.weH)}</h2><ul>${c.weL.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
<section class="psec"><h2>${esc(c.stepH)}</h2><ol>${c.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></section>
<section class="psec prule"><h2>${esc(c.ruleH)}</h2><ul>${rules.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
<section class="psec" id="apply"><h2>${esc(c.formH)}</h2><p class="meta">${esc(c.formP)}</p>
<form class="pform" id="pform">
<div class="row"><div><label for="p-name">${esc(c.fName)}</label><input id="p-name" name="name" required maxlength="120" autocomplete="name"></div>
<div><label for="p-email">${esc(c.fEmail)}</label><input id="p-email" name="email" type="email" required maxlength="200" autocomplete="email"></div></div>
<div class="row"><div><label for="p-country">${esc(c.fCountry)}</label><input id="p-country" name="country" maxlength="120"></div>
<div><label for="p-type">${esc(c.fType)}</label><select id="p-type" name="ptype" required>${PARTNER_TYPES.map((v, i) => `<option value="${v}">${esc(c.types[i])}</option>`).join('')}</select></div></div>
<label for="p-channel">${esc(c.fChannel)}</label><input id="p-channel" name="channel" maxlength="300" placeholder="${esc(c.fChannelPh)}">
<label for="p-market">${esc(c.fMarket)}</label><input id="p-market" name="market" maxlength="200">
<label for="p-msg">${esc(c.fMsg)}</label><textarea id="p-msg" name="msg" rows="4" maxlength="3000"></textarea>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk"><input type="checkbox" name="agree" value="1" required><span>${esc(c.agree)}</span></label>
<button class="pbtn" type="submit">${esc(c.submit)}</button>
<p class="pmsg" id="pmsg" role="status" hidden></p>
</form></section>
</div></main>
${footerL(L, 'K-LONGEVITY Crew')}
<script>${js}</script>
</body></html>`
}


// ── K-LONGEVITY Model Casting (인플루언서 대상 모델 선발 랜딩) ──
export const MODELS_UPDATED = '2026-12-19'
// function 선언(호이스팅): 모듈 초기화 때 footerL 이 먼저 호출됩니다.
export function modelsPath(lang: Lang): string {
  return hasModelTr(lang) ? langPath(lang, '/model') : '/model'
}
function modelAlts() {
  return [...MODEL_LANGS.map((l) => ({ hl: HL[l], href: langPath(l, '/model') })), { hl: 'x-default', href: '/model' }]
}
function modelsSitemap() {
  return MODEL_LANGS.map(
    (l) =>
      `<url><loc>${SITE}${langPath(l, '/model')}</loc><lastmod>${MODELS_UPDATED}</lastmod><changefreq>monthly</changefreq><priority>${l === 'en' ? '0.8' : '0.6'}</priority>${modelAlts()
        .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hl}" href="${SITE}${a.href}"/>`)
        .join('')}</url>`,
  ).join('\n')
}

const MODEL_CSS = `<style>
.mc:lang(ko) h1,.mc:lang(ko) h2,.mc:lang(ko) h3,.mc:lang(ko) p,.mc:lang(ko) li,.mc:lang(ko) span{word-break:keep-all}
.mc h1,.mc h2,.mc p,.mc li,.mc span,.mc b{overflow-wrap:anywhere}
.mc{--gold:#C9A87C;padding:0!important;margin:0;max-width:none}
.mhero{position:relative;min-height:min(88vh,760px);display:flex;align-items:flex-end;color:#fff;background:#2A2420;overflow:hidden}
.mhero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.mhero:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(42,36,32,.15) 0%,rgba(42,36,32,.35) 45%,rgba(42,36,32,.92) 100%)}
.mhero .in{position:relative;z-index:1;width:100%;max-width:1120px;margin:0 auto;padding:120px 24px 56px}
.mk{font-size:12px;letter-spacing:.22em;font-weight:600;color:var(--gold);margin:0 0 14px}
.mhero h1{font-family:'Jost',Georgia,serif;font-weight:400;font-size:clamp(34px,6.2vw,68px);line-height:1.08;letter-spacing:-.01em;margin:0 0 20px;max-width:15em;color:#fff}
.nl .mhero h1{font-family:inherit;font-weight:700;line-height:1.2}
.mhero p.ld{font-size:clamp(16px,1.6vw,19px);line-height:1.65;max-width:620px;margin:0 0 28px;color:rgba(255,255,255,.9)}
.mbtns{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.mbtn{display:inline-block;background:#fff;color:var(--ink)!important;padding:15px 32px;border-radius:99px;font-weight:700;text-decoration:none;border:0;font:inherit;font-weight:700;cursor:pointer;transition:.2s}
.mbtn:hover{background:var(--gold);transform:translateY(-1px)}
.mbtn.ghost{background:transparent;color:#fff!important;border:1px solid rgba(255,255,255,.55);font-weight:600}
.mbtn.ghost:hover{background:rgba(255,255,255,.12)}
.mbtn.dark{background:var(--clay);color:#fff!important}
.mbtn.dark:hover{background:var(--clay-deep)}
.mchips{display:flex;flex-wrap:wrap;gap:8px;margin:30px 0 0;padding:0;list-style:none}
.mchips li{font-size:13px;border:1px solid rgba(255,255,255,.35);border-radius:99px;padding:6px 14px;color:rgba(255,255,255,.92);backdrop-filter:blur(4px)}
.msec{max-width:1120px;margin:0 auto;padding:76px 24px 0}
.msec h2{font-family:'Jost',Georgia,serif;font-weight:400;font-size:clamp(28px,3.6vw,42px);line-height:1.15;margin:0 0 12px}
.nl .msec h2{font-family:inherit;font-weight:700}
.msec .sub{font-size:17px;color:#4E4540;margin:0 0 34px;max-width:640px}
.moffer{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.moffer div{background:#fff;padding:30px 24px}
.moffer div:first-child{background:var(--pine);color:#fff}
.moffer i{display:block;font-style:normal;font-family:'Jost',serif;font-size:13px;letter-spacing:.14em;color:var(--clay);margin-bottom:22px}
.moffer div:first-child i{color:var(--gold)}
.moffer b{display:block;font-size:19px;line-height:1.3;margin-bottom:10px}
.moffer span{display:block;font-size:14.5px;line-height:1.6;color:#4E4540}
.moffer div:first-child span{color:rgba(255,255,255,.82)}
.mwho{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.mwho figure{margin:0;position:relative;border-radius:16px;overflow:hidden;background:var(--paper)}
.mwho img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}
.mwho figcaption{position:absolute;left:0;right:0;bottom:0;padding:70px 20px 20px;color:#fff;background:linear-gradient(180deg,rgba(42,36,32,0),rgba(42,36,32,.88))}
.mwho figcaption b{display:block;font-size:18px;margin-bottom:4px}
.mwho figcaption span{display:block;font-size:14px;line-height:1.5;color:rgba(255,255,255,.88)}
.msplit{display:grid;grid-template-columns:1.05fr 1fr;gap:44px;align-items:center}
.msplit img{display:block;width:100%;height:auto;border-radius:16px;aspect-ratio:3/2;object-fit:cover}
.mareas{display:grid;gap:0;margin:0;padding:0;list-style:none}
.mareas li{padding:20px 0;border-top:1px solid var(--line)}
.mareas li:last-child{border-bottom:1px solid var(--line)}
.mareas b{display:block;font-family:'Jost',serif;font-weight:500;font-size:22px;letter-spacing:.02em;margin-bottom:4px}
.mareas span{font-size:15.5px;color:#4E4540;line-height:1.6;display:block}
.msteps{display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin:0;padding:0;list-style:none;counter-reset:s}
.msteps li{counter-increment:s;padding:22px 18px 0 0;border-top:2px solid var(--ink);margin-right:14px}
.msteps li:before{content:'0' counter(s);font-family:'Jost',serif;font-size:13px;letter-spacing:.14em;color:var(--clay)}
.msteps b{display:block;font-size:17px;margin:10px 0 6px}
.msteps span{display:block;font-size:14.5px;line-height:1.55;color:#4E4540}
.mband{position:relative;margin:76px 0 0;color:#fff;background:#2A2420}
.mband img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.38}
.mband .in{position:relative;max-width:1120px;margin:0 auto;padding:70px 24px}
.mband h2{font-family:'Jost',Georgia,serif;font-weight:400;font-size:clamp(26px,3.2vw,36px);margin:0 0 22px;color:#fff}
.nl .mband h2{font-family:inherit;font-weight:700}
.mband ul{margin:0;padding:0;list-style:none;columns:2;column-gap:44px}
.mband li{font-size:15px;line-height:1.65;color:rgba(255,255,255,.9);padding-left:18px;position:relative;break-inside:avoid;margin:0 0 14px}
.mband li:before{content:'';position:absolute;left:0;top:.72em;width:7px;height:1px;background:var(--gold)}
.mfaq details{border-bottom:1px solid var(--line);padding:18px 0}
.mfaq summary{font-weight:600;font-size:17px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px}
.mfaq summary::-webkit-details-marker{display:none}
.mfaq summary:after{content:'+';font-family:'Jost',serif;font-size:22px;line-height:1;color:var(--clay)}
.mfaq details[open] summary:after{content:'–'}
.mfaq p{margin:10px 0 0;font-size:15.5px;color:#4E4540;max-width:720px}
.mapply{display:grid;grid-template-columns:.8fr 1.2fr;gap:44px;align-items:start}
.mform{border:1px solid var(--line);border-radius:16px;padding:30px;background:#fff;box-shadow:0 20px 50px -30px rgba(42,36,32,.35)}
.mform label{display:block;font-size:13px;font-weight:600;color:var(--pine);margin:16px 0 6px}
.mform input,.mform select,.mform textarea{width:100%;border:1px solid var(--line);border-radius:8px;padding:12px 13px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}
.mform input:focus,.mform select:focus,.mform textarea:focus{outline:2px solid var(--clay);outline-offset:1px}
.mform .row{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
.mform .chk{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:14px;line-height:1.55;margin:18px 0}
.mform .chk input{width:auto;margin-top:4px}
.mform{position:relative}.mform .hp{position:absolute;top:0;inset-inline-start:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;clip:rect(0 0 0 0);overflow:hidden}
.mform .mbtn{width:100%}
.mmsg{margin:16px 0 0;font-size:15.5px;font-weight:600}
.mmsg.err{color:#9A3324}
.mcast{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.mcast article{border:1px solid var(--line);border-radius:16px;padding:26px 24px;background:#fff;display:flex;flex-direction:column}
.mcast em{font-style:normal;font-size:12px;font-weight:600;color:#2F6B4F;background:#E8F2EC;border-radius:99px;padding:4px 11px;align-self:flex-start}
.mcast em:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#2F6B4F;margin-right:7px;vertical-align:middle}
.mcast h3{font-family:'Jost',serif;font-weight:500;font-size:26px;margin:16px 0 8px}
.mcast p{font-size:15px;line-height:1.6;color:#4E4540;margin:0 0 6px;flex:1}
.mcast small{display:block;font-size:13px;color:var(--stone);margin:6px 0 0}
.mcast a.go{margin-top:18px;font-weight:700;text-decoration:none;color:var(--clay-deep);border-top:1px solid var(--line);padding-top:14px}
.mcast a.go:after{content:' →'}
.mplan{display:grid;grid-template-columns:1fr 1fr;gap:44px;background:var(--paper);border-radius:20px;padding:44px}
.mplan h2{margin-bottom:14px}.mplan p{font-size:16px;color:#4E4540;margin:0}
.mplan ul{margin:0;padding:0;list-style:none}
.mplan li{padding:14px 0 14px 30px;border-bottom:1px solid var(--line);position:relative;font-size:16px}
.mplan li:before{content:'✓';position:absolute;left:0;color:#2F6B4F;font-weight:700}
.mtrust{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:0 0 20px;padding:0;list-style:none}
.mtrust li{border-top:2px solid var(--ink);padding-top:16px;font-size:15.5px;line-height:1.6}
.mlinks a{display:inline-block;margin:0 18px 8px 0;font-weight:600;font-size:15px}
.mask{margin-top:26px;padding-top:22px;border-top:1px solid var(--line)}
.mask b{display:block;font-size:17px;margin-bottom:4px}.mask p{font-size:14.5px;color:#4E4540;margin:0 0 14px}
.mask a,.mask button{display:inline-block;border:1px solid var(--line);background:#fff;border-radius:99px;padding:9px 16px;margin:0 8px 8px 0;font:inherit;font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;cursor:pointer}
.mask a:hover,.mask button:hover{border-color:var(--clay)}
.mguides{margin-top:26px}.nl .mcast h3{font-family:inherit;font-weight:700;font-size:21px}
.mclin{max-width:1120px;margin:56px auto 0;padding:0 24px;font-size:15px;color:#4E4540}
@media(max-width:900px){.mcast,.mtrust{grid-template-columns:1fr}.mplan{grid-template-columns:1fr;gap:20px;padding:28px 22px}}
.mnote{max-width:1120px;margin:40px auto 0;padding:0 24px 64px;font-size:12.5px;color:var(--stone)}
.msticky{display:none}
[dir=rtl] .mband li{padding-left:0;padding-right:18px}
[dir=rtl] .mband li:before{left:auto;right:0}[dir=rtl] .mplan li{padding:14px 30px 14px 0}[dir=rtl] .mplan li:before{left:auto;right:0}[dir=rtl] .msteps li{padding:22px 0 0 18px;margin-right:0;margin-left:14px}[dir=rtl] .mcast a.go:after{content:' ←'}[dir=rtl] .mlinks a{margin:0 0 8px 18px}[dir=rtl] .mask a,[dir=rtl] .mask button{margin:0 0 8px 8px}
@media(max-width:900px){.moffer{grid-template-columns:1fr 1fr}.msteps{grid-template-columns:1fr 1fr}.msteps li{margin-bottom:26px}.msplit,.mapply{grid-template-columns:1fr;gap:28px}.mband ul{columns:1}}
@media(max-width:600px){.mhero{display:block;min-height:0}.mhero img.bg{position:relative;display:block;height:auto;aspect-ratio:5/4;object-position:50% 25%}.mhero:after{inset:auto 0 auto 0;top:0;height:calc(100vw*.8);background:linear-gradient(180deg,rgba(42,36,32,0) 60%,#2A2420 100%)}.mhero .in{padding:6px 20px 40px}.msec{padding:56px 20px 0}.moffer{grid-template-columns:1fr}.mwho{grid-template-columns:1fr;gap:14px}.mwho img{aspect-ratio:5/4;object-position:50% 20%}.msteps{grid-template-columns:1fr}.msteps li{margin-right:0}.mform{padding:20px}.mform .row{grid-template-columns:1fr}.mband .in{padding:52px 20px}
.msticky{display:block;transform:translateY(110%);transition:transform .25s;position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);border-top:1px solid var(--line)}
.msticky a{display:block;text-align:center;background:var(--clay);color:#fff;padding:13px;border-radius:99px;font-weight:700;text-decoration:none}
.msticky.on{transform:none}.mnote{padding-bottom:110px}}
</style>`

export function modelsPage(lang: Lang = 'en', list: Article[] = []): string {
  const L: Lang = hasModelTr(lang) ? lang : 'en'
  const c = modelCopy(L)
  const path = langPath(L, '/model')
  const rules = c.rules.map((r) => r.split('{no}').join(REG.no))
  const img = '/static/model/'
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: c.h1,
      description: c.desc,
      url: SITE + path,
      inLanguage: HL[L],
      dateModified: MODELS_UPDATED,
      publisher,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [...c.faq, ...modelExtra(L).faq2].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(L, 'crumb_home'), item: SITE + homePath(L) },
        { '@type': 'ListItem', position: 2, name: c.nav, item: SITE + path },
      ],
    },
  ]
  const opt = (vals: readonly string[], labels: readonly string[]) => vals.map((v, i) => `<option value="${esc(v)}">${esc(labels[i] ?? v)}</option>`).join('')
  const js = `(function(){var f=document.getElementById('mform');if(!f)return;var m=document.getElementById('mmsg');var OK=${JSON.stringify(c.ok)},FAIL=${JSON.stringify(c.fail.split('{email}').join(CONTACT.email))};
document.querySelectorAll('[data-track]').forEach(function(a){a.addEventListener('click',function(){var s=document.getElementById('m-area');if(s)s.value=a.getAttribute('data-track')})});document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-copy');try{navigator.clipboard.writeText(v);b.textContent=v+' ✓'}catch(e){}})});var st=document.querySelector('.msticky');if(st){var tick=function(){var a=f.getBoundingClientRect();st.classList.toggle('on',window.scrollY>500&&a.top>window.innerHeight)};window.addEventListener('scroll',tick,{passive:true});tick()}
f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.disabled=true;var d={};new FormData(f).forEach(function(v,k){d[k]=v});d.lang=${JSON.stringify(L)};d.page=location.pathname;
fetch('/api/model-apply',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json().then(function(j){return r.ok&&j.ok})}).catch(function(){return false}).then(function(ok){m.hidden=false;m.className='mmsg'+(ok?'':' err');m.textContent=ok?OK:FAIL;if(ok){f.reset();f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true})}else{b.disabled=false}})})})();`
  const whoImg = ['p-en', 'p-vi', 'p-zh']
  const cc = creatorCopy(L)
  const cList = creatorArticles(list).slice(0, 3)
  const seoulHtml = `<section class="msec" id="seoul"><h2>${esc(cc.mH)}</h2><p class="sub">${esc(cc.mP)}</p>
<div class="mcast">${(
    [
      [cc.b1, homePath(L) + '#planner'],
      [cc.b2, langPath(L, '/creators')],
      [cc.b3, homePath(L) + '#map'],
    ] as [[string, string, string], string][]
  )
    .map(([b, href]) => `<article><h3 style="margin-top:0">${esc(b[0])}</h3><p>${esc(b[1])}</p><a class="go" href="${href}">${esc(b[2])}</a></article>`)
    .join('')}</div>
${cList.length ? `<div class="mguides">${cList.map((a) => card(a, L)).join('')}</div>` : ''}</section>`
  const x = modelExtra(L)
  const faqAll = [...c.faq, ...x.faq2]
  // 모집 공고: 확정된 공고(CASTINGS)가 있으면 그것을, 없으면 트랙별 상시 접수 3건을 보여 줍니다.
  const tracks = ['skin', 'aesthetic', 'longevity'] as const
  const slots = CASTINGS.length ? CASTINGS.filter((k) => k.track !== 'open') : tracks.map((tk) => ({ track: tk } as { track: (typeof tracks)[number]; clinic?: string; deadline?: string }))
  const castHtml = slots
    .map((k) => {
      const i = tracks.indexOf(k.track as (typeof tracks)[number])
      const [name, blurb] = c.areas[i < 0 ? 0 : i]
      const cl = k.clinic ? CLINICS.find((q) => q.slug === k.clinic) : undefined
      return `<article><em>${esc(x.castOpen)}</em><h3>${esc(name)}</h3><p>${esc(blurb)}</p>${cl ? `<small>${esc(x.castClinic)}: <a href="${langPath(L, '/clinics/' + cl.slug)}">${esc(cl.name)}</a></small>` : ''}${k.deadline ? `<small>${esc(x.castDeadline.split('{d}').join(fmtDateL(k.deadline, L)))}</small>` : ''}<a class="go" href="#apply" data-track="${k.track}">${esc(x.castBtn)}</a></article>`
    })
    .join('')
  const wa = CONTACT.whatsapp ? `<a href="https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hi K-LONGEVITY, I have a question about Model Casting.')}" target="_blank" rel="noopener">WhatsApp</a>` : ''
  const wc = CONTACT.wechatId ? `<button type="button" data-copy="${esc(CONTACT.wechatId)}">WeChat: ${esc(CONTACT.wechatId)}</button>` : ''
  const askHtml = `<div class="mask"><b>${esc(x.askH)}</b><p>${esc(x.askP)}</p>${wa}${wc}<a href="mailto:${CONTACT.email}?subject=${encodeURIComponent('Model Casting')}">${esc(CONTACT.email)}</a></div>`
  return `${head({ title: c.title, desc: c.desc, path, lang: L, alts: modelAlts(), image: img + 'hero.webp', extra: ld.map(jsonld).join('\n') + MODEL_CSS })}
<body${bodyCls(L)}>
${headerL(L, '/model')}
<main class="mc">
<section class="mhero"><img class="bg" src="${img}hero.webp" width="1600" height="900" alt="" fetchpriority="high">
<div class="in"><p class="mk">${esc(c.kicker)}</p><h1>${esc(c.h1)}</h1><p class="ld">${esc(c.lead)}</p>
<div class="mbtns"><a class="mbtn" href="#apply">${esc(c.cta)}</a><a class="mbtn ghost" href="#how">${esc(c.cta2)}</a></div>
<ul class="mchips">${c.chips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
<section class="msec"><h2>${esc(c.offerH)}</h2><p class="sub">${esc(c.offerP)}</p>
<div class="moffer">${c.offer.map(([b, s], i) => `<div><i>0${i + 1}</i><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div></section>
<section class="msec"><h2>${esc(c.whoH)}</h2><p class="sub">${esc(c.whoP)}</p>
<div class="mwho">${c.who.map(([b, s], i) => `<figure><img src="${img}${whoImg[i]}.webp" width="800" height="1000" alt="" loading="lazy"><figcaption><b>${esc(b)}</b><span>${esc(s)}</span></figcaption></figure>`).join('')}</div></section>
<section class="msec" id="castings"><h2>${esc(x.castH)}</h2><p class="sub">${esc(x.castP)}</p><div class="mcast">${castHtml}</div></section>
<section class="msec" id="how"><h2>${esc(c.stepH)}</h2><p class="sub"></p>
<ol class="msteps">${c.steps.map(([b, s]) => `<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ol></section>
<section class="mband"><img src="${img}seoul.webp" width="1200" height="800" alt="" loading="lazy">
<div class="in"><h2>${esc(c.ruleH)}</h2><ul>${rules.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
<section class="msec"><div class="mplan"><div><h2>${esc(x.planH)}</h2><p>${esc(x.planP)}</p></div><ul>${x.planL.map((v) => `<li>${esc(v)}</li>`).join('')}</ul></div></section>
<section class="msec"><div class="msplit"><img src="${img}creator.webp" width="1200" height="800" alt="" loading="lazy">
<div><h2>${esc(x.trustH)}</h2><ul class="mareas">${x.trustL.map((v) => `<li><span>${esc(v.split('{no}').join(REG.no))}</span></li>`).join('')}</ul>
<p class="mlinks" style="margin-top:18px"><a href="${REG.cert}" target="_blank" rel="noopener">${esc(x.trustCert)}</a><a href="${langPath(L, '/clinics')}">${esc(x.trustClinics)}</a></p></div></div></section>
<section class="msec mfaq"><h2>${esc(c.faqH)}</h2>${faqAll.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section class="msec" id="apply"><div class="mapply"><div><p class="mk" style="color:var(--clay)">${esc(c.kicker)}</p><h2>${esc(c.formH)}</h2><p class="sub">${esc(c.formP)}</p>${askHtml}</div>
<form class="mform" id="mform">
<div class="row"><div><label for="m-name">${esc(c.fName)}</label><input id="m-name" name="name" required maxlength="120" autocomplete="name"></div>
<div><label for="m-email">${esc(c.fEmail)}</label><input id="m-email" name="email" type="email" required maxlength="200" autocomplete="email"></div></div>
<div class="row"><div><label for="m-country">${esc(c.fCountry)}</label><input id="m-country" name="country" maxlength="120" autocomplete="country-name"></div>
<div><label for="m-platform">${esc(c.fPlatform)}</label><select id="m-platform" name="platform" required>${opt(MODEL_PLATFORMS, MODEL_PLATFORMS)}</select></div></div>
<label for="m-handle">${esc(c.fHandle)}</label><input id="m-handle" name="handle" required maxlength="250" placeholder="${esc(c.fHandlePh)}">
<div class="row"><div><label for="m-fol">${esc(c.fFollowers)}</label><select id="m-fol" name="followers" required>${opt(MODEL_FOLLOWERS, c.followers)}</select></div>
<div><label for="m-area">${esc(c.fArea)}</label><select id="m-area" name="area" required>${opt(MODEL_AREAS, c.areaOpts)}</select></div></div>
<div class="row"><div><label for="m-when">${esc(x.fWhen)}</label><select id="m-when" name="when">${opt(MODEL_WHEN, x.whenOpts)}</select></div>
<div><label for="m-face">${esc(x.fFace)}</label><select id="m-face" name="face">${opt(MODEL_FACE, x.faceOpts)}</select></div></div>
<label for="m-contact">${esc(x.fContact)}</label><input id="m-contact" name="contact" maxlength="120" placeholder="${esc(x.fContactPh)}">
<label for="m-msg">${esc(c.fMsg)}</label><textarea id="m-msg" name="msg" rows="4" maxlength="2500" placeholder="${esc(c.fMsgPh)}"></textarea>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk" style="margin-bottom:0"><input type="checkbox" name="consult" value="1" checked><span>${esc(x.fConsult)}</span></label>
<label class="chk"><input type="checkbox" name="agree" value="1" required><span>${esc(c.agree)}</span></label>
<button class="mbtn dark" type="submit">${esc(c.submit)}</button>
<p class="mmsg" id="mmsg" role="status" hidden></p>
</form></div></section>
${seoulHtml}
<p class="mclin">${esc(x.clinicLine)} <a href="${partnersPath(L)}">${esc(x.clinicLink)}</a></p>
<p class="mnote">${esc(c.imgNote)}</p>
<div class="msticky"><a href="#apply">${esc(c.cta)}</a></div>
</main>
${footerL(L, 'K-LONGEVITY Model Casting')}
<script>${js}</script>
</body></html>`
}


// ── Seoul for Creators (/creators) — 크리에이터 묶음 글 허브 ──
export const creatorArticles = (list: Article[]) => list.filter((a) => a.category === CREATOR_CATEGORY)
const planArticles = (list: Article[]) => list.filter((a) => a.category !== CREATOR_CATEGORY && PLAN_SLUG_HINTS.some((h) => a.slug.includes(h)))
function creatorsSitemap() {
  return LANGS.map(
    (l) =>
      `<url><loc>${SITE}${langPath(l, '/creators')}</loc><lastmod>${MODELS_UPDATED}</lastmod><changefreq>weekly</changefreq><priority>${l === 'en' ? '0.7' : '0.5'}</priority>${alts('/creators')
        .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hl}" href="${SITE}${a.href}"/>`)
        .join('')}</url>`,
  ).join('\n')
}
export function creatorsPage(list: Article[], lang: Lang = 'en'): string {
  const c = creatorCopy(lang)
  const path = langPath(lang, '/creators')
  const mine = creatorArticles(list)
  const plan = planArticles(list)
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: c.h1,
      description: c.desc,
      url: SITE + path,
      inLanguage: HL[lang],
      publisher,
      hasPart: [...mine, ...plan].map((a) => ({ '@type': 'Article', headline: aV(a, lang).title, url: SITE + aPath(a, lang), datePublished: a.date })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(lang, 'crumb_home'), item: SITE + homePath(lang) },
        { '@type': 'ListItem', position: 2, name: c.h1, item: SITE + path },
      ],
    },
  ]
  return `${head({ title: c.title, desc: c.desc, path, lang, alts: alts('/creators'), image: '/static/model/seoul.webp', extra: ld.map(jsonld).join('\n') })}
<body${bodyCls(lang)}>
${headerL(lang, '/creators')}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${homePath(lang)}">${esc(t(lang, 'crumb_home'))}</a> / ${esc(c.h1)}</nav>
<h1>${esc(c.h1)}</h1>
<p class="meta" style="max-width:720px">${esc(c.lead)}</p>
<h2 style="margin-top:36px">${esc(c.secNew)}</h2>
${mine.length ? mine.map((a) => card(a, lang)).join('') : `<p class="meta">${esc(c.empty)}</p>`}
${plan.length ? `<h2 style="margin-top:36px">${esc(c.secPlan)}</h2>${plan.map((a) => card(a, lang)).join('')}` : ''}
<div style="margin:44px 0 0;padding:30px 26px;border-radius:16px;background:var(--paper)">
<h2 style="margin:0 0 8px">${esc(c.ctaH)}</h2><p style="margin:0 0 18px;max-width:640px">${esc(c.ctaP)}</p>
<a href="${modelsPath(lang)}" style="display:inline-block;background:var(--clay);color:#fff;padding:13px 26px;border-radius:99px;font-weight:700;text-decoration:none">${esc(c.cta)}</a></div>
</div></main>
${footerL(lang, 'Seoul for Creators')}
</body></html>`
}

// ── K-LONGEVITY Goods: ELLA (시그니처 향수) ──
// function 선언(호이스팅): 사이트맵에서 먼저 호출됩니다.
function ellaAlts() {
  return [...ELLA_LANGS.map((l) => ({ hl: HL[l], href: langPath(l, '/goods/ella') })), { hl: 'x-default', href: '/goods/ella' }]
}
function ellaSitemap() {
  return ELLA_LANGS.map(
    (l) =>
      `<url><loc>${SITE}${langPath(l, '/goods/ella')}</loc><lastmod>${ELLA_UPDATED}</lastmod><changefreq>monthly</changefreq><priority>${l === 'en' ? '0.7' : '0.5'}</priority>${ellaAlts()
        .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hl}" href="${SITE}${a.href}"/>`)
        .join('')}</url>`,
  ).join('\n')
}

export function ellaPage(lang: Lang = 'en'): string {
  const L: Lang = hasEllaTr(lang) ? lang : 'en'
  const c = ellaCopy(L)
  const F = ELLA_FIX
  const path = langPath(L, '/goods/ella')
  const img = ELLA_IMG
  const allNotes = F.notes.flat()
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: c.title, description: c.desc, url: SITE + path, inLanguage: HL[L], dateModified: ELLA_UPDATED, publisher },
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'ELLA by K-LONGEVITY',
      category: 'Fragrance',
      description: c.desc,
      image: [SITE + img + 'special-edition.webp', SITE + img + 'gift-edition.webp'],
      brand: { '@type': 'Brand', name: 'ELLA by K-LONGEVITY' },
      size: F.volume,
      url: SITE + path,
      additionalProperty: F.notes.map((n, i) => ({ '@type': 'PropertyValue', name: c.tiers[i], value: n.join(', ') })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(L, 'crumb_home'), item: SITE + homePath(L) },
        { '@type': 'ListItem', position: 2, name: c.crumb + ' · ELLA', item: SITE + path },
      ],
    },
  ]
  const films = FILMS.map((f, i) => {
    const label = F.filmLabel[f.key]
    const name = F.filmName[f.key]
    return `<figure class="efilm erv"><button type="button" class="eyt" data-yt="${f.id}" aria-label="${esc(c.play + ': ' + name)}" style="background-image:url(https://i.ytimg.com/vi/${f.id}/hqdefault.jpg),url(${img}film-${f.key}.webp)"><span class="pl"></span></button>
<figcaption><div><em>${esc(label)}</em><b>${esc(name)}</b><span>${esc(c.filmSubs[i])}</span></div><a href="https://youtu.be/${f.id}" target="_blank" rel="noopener">YouTube &#8599;</a></figcaption></figure>`
  }).join('')
  const js = `(function(){document.querySelectorAll('.eyt').forEach(function(b){var id=b.getAttribute('data-yt');var im=new Image();im.onload=function(){if(im.naturalWidth>320)b.style.backgroundImage='url('+im.src+'),'+b.style.backgroundImage};im.src='https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg';b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';f.title=b.getAttribute('aria-label');f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.innerHTML='';b.appendChild(f)},{once:true})});
var r=document.querySelectorAll('.erv');if(!('IntersectionObserver' in window)){r.forEach(function(e){e.classList.add('on')});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});r.forEach(function(e){io.observe(e)});
var v=document.querySelector('.estory video');if(v&&(window.matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData))){v.removeAttribute('autoplay');v.pause()}})();`
  return `${head({ title: c.title, desc: c.desc, path, lang: L, alts: ellaAlts(), image: img + 'film-origin.webp', type: 'product', extra: ld.map(jsonld).join('\n') + ellaCss(L) })}
<body class="ella">
<header class="ebar"><div class="in">
<a class="wm" href="${path}" aria-label="ELLA by K-LONGEVITY"><b>ella</b><i>BY K-LONGEVITY</i></a>
<nav><a class="hm" href="#story">${esc(c.nav[0])}</a><a class="hm" href="#films">${esc(c.nav[1])}</a><a class="hm" href="#edition">${esc(c.nav[2])}</a>${langSwitch(L, '/goods/ella')}<a class="hm" href="${homePath(L)}">${esc(c.back)} &#8599;</a></nav>
</div></header>
<main>
<section class="ehero egrain"><div class="in">
<div><p class="ek">${esc(F.kicker)}</p><h1>ella</h1><p class="by">By K-Longevity</p>
<p class="tg" dir="ltr">${esc(F.tagline)}</p><p class="ts">${esc(c.taglineSub)}</p>
<div class="ebtns"><a class="ebtn" href="#films">${esc(c.cta1)}</a><a class="ebtn gh" href="#story">${esc(c.cta2)}</a></div></div>
<div class="eshot"><img src="${img}special-edition.webp" width="1122" height="1402" alt="ELLA by K-LONGEVITY Special Edition, ${F.volume}" fetchpriority="high"></div>
</div></section>
<section class="ecamp"><div class="in erv"><p class="ek">${esc(F.eyebrow.campaign)}</p><p class="sc" aria-hidden="true">${esc(F.script)}</p><h2 dir="ltr">${esc(F.campaign)}</h2><p class="s">${esc(c.campaignSub)}</p></div></section>
<section class="esec" style="padding-top:0"><div class="in">
<div class="ehead erv"><div><p class="ek">${esc(F.eyebrow.essence)}</p><h2>${esc(c.essenceH)}</h2></div><p>${esc(c.essenceP)}</p></div>
<div class="evals">${F.values.map((b, i) => `<figure class="erv"><img src="${img}${F.valueImg[i]}.webp" width="960" height="1200" alt="" loading="lazy"><figcaption><b>${esc(b)}</b><span>${esc(c.valueSubs[i])}</span></figcaption></figure>`).join('')}</div>
</div></section>
<section class="estory egrain" id="story" style="margin-top:34px"><video autoplay muted loop playsinline preload="metadata" poster="${img}story.webp" aria-hidden="true"><source src="${img}story.mp4" type="video/mp4"></video>
<div class="in"><div class="tx erv"><p class="ek">${esc(F.eyebrow.story)}</p><h2 dir="ltr">${esc(F.storyH)}</h2>${c.story.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="sg" aria-hidden="true">${esc(F.sign)}</p></div></div></section>
<section class="escent egrain" id="scent"><img class="bg" src="${img}scent.webp" width="1600" height="900" alt="" loading="lazy">
<div class="in erv"><p class="ek">${esc(F.eyebrow.scent)}</p><h2>${esc(c.scentH)}</h2><p class="sub">${esc(c.scentP)}</p>
<dl class="enotes">${F.notes.map((n, i) => `<div><dt>${esc(c.tiers[i])}</dt>${n.map((x) => `<dd>${esc(x)}</dd>`).join('')}</div>`).join('')}</dl></div></section>
<section class="esec" id="films"><div class="in">
<div class="ehead erv"><div><p class="ek">${esc(F.eyebrow.films)}</p><h2>${esc(c.filmsH)}</h2></div><p>${esc(c.filmsP)}</p></div>
<div class="efilms">${films}</div>
</div></section>
<section class="esec eed" id="edition"><div class="in">
<div class="ehead erv"><div><p class="ek">${esc(F.eyebrow.edition)}</p><h2>${esc(c.editionH)}</h2></div><p>${esc(c.editionP)}</p></div>
<div class="eedg">
<figure class="erv"><img src="${img}special-edition.webp" width="1122" height="1402" alt="ELLA Special Edition" loading="lazy"><figcaption>${esc(F.editions[0])}<span>${esc(c.editionSubs[0])}</span></figcaption></figure>
<figure class="erv"><img src="${img}gift-edition.webp" width="1122" height="1402" alt="ELLA Gift Edition" loading="lazy"><figcaption>${esc(F.editions[1])}<span>${esc(c.editionSubs[1])}</span></figcaption></figure>
<dl class="especs erv"><div><dt>${esc(c.specKeys[0])}</dt><dd dir="ltr">${esc(F.volume)}</dd></div>${c.specVals.map((v, i) => `<div><dt>${esc(c.specKeys[i + 1])}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>${esc(F.eyebrow.scent)}</dt><dd dir="ltr">${esc(allNotes.join(' · '))}</dd></div></dl>
</div></div></section>
<section class="eband"><img src="${img}texture.webp" width="1600" height="900" alt="" loading="lazy"></section>
<section class="esec egift"><div class="in">
<img class="erv" src="${img}poster.webp" width="1122" height="1402" alt="ELLA by K-LONGEVITY campaign poster" loading="lazy">
<div class="erv"><p class="ek">${esc(F.eyebrow.gift)}</p><h2>${esc(c.giftH)}</h2><p>${esc(c.giftP)}</p>
<div class="ebtns"><a class="ebtn dk" href="mailto:${CONTACT.email}?subject=${encodeURIComponent('ELLA by K-LONGEVITY')}">${esc(c.giftCta)}</a><a class="ebtn ln" href="${homePath(L)}">${esc(c.giftCta2)}</a></div></div>
</div></section>
<p class="enote">${esc(c.note)}</p>
</main>
${footerL(L, 'ELLA by K-LONGEVITY')}
<script>${js}</script>
</body></html>`
}
