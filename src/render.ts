import type { Article, Clinic, Doctor } from './types'
import { CLINICS, TREATMENT_LABELS } from './clinics'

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
}

const CSS = `
:root{--ink:#16130E;--ivory:#FAF7F1;--paper:#F3EEE5;--clay:#C25A2B;--clay-deep:#9E4318;--stone:#8B8272;--line:#E2DACC;--pine:#2E3B33}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Figtree',system-ui,sans-serif;background:var(--ivory);color:var(--ink);line-height:1.75;-webkit-font-smoothing:antialiased}
a{color:var(--clay-deep)}a:hover{color:var(--clay)}
.wrap{max-width:760px;margin:0 auto;padding:0 24px}
.wide{max-width:1080px}
header.site{border-bottom:1px solid var(--line);background:rgba(250,247,241,.95)}
header.site .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;max-width:1080px}
.logo{font-weight:700;letter-spacing:.14em;font-size:15px;text-decoration:none;color:var(--ink)}
.logo span{color:var(--clay)}
header.site nav a{font-size:14px;margin-left:22px;text-decoration:none;color:var(--ink);opacity:.8}
.cta{background:var(--clay);color:#fff!important;padding:9px 18px;border-radius:99px;opacity:1!important;font-weight:600}
main{padding:44px 0 72px}
.crumbs{font-size:13px;color:var(--stone);margin-bottom:18px}
.crumbs a{color:var(--stone)}
.cat{display:inline-block;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--clay);font-weight:600}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-size:clamp(32px,5vw,46px);line-height:1.15;margin:8px 0 14px;font-weight:600}
.meta{font-size:13.5px;color:var(--stone);margin-bottom:26px}
.takeaways{background:var(--paper);border-left:4px solid var(--clay);padding:20px 24px;border-radius:6px;margin:0 0 34px}
.takeaways h2{font-size:15px;letter-spacing:.06em;text-transform:uppercase;margin:0 0 10px;color:var(--pine)}
.takeaways li{margin:0 0 8px 18px;font-size:15.5px}
article h2{font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;line-height:1.25;margin:40px 0 12px;font-weight:600}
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
.card h3{font-family:'Cormorant Garamond',Georgia,serif;font-size:24px;line-height:1.25;margin:6px 0 8px;font-weight:600}
.card p{font-size:15px;color:#4a443a;margin:0 0 8px}
.card .m{font-size:12.5px;color:var(--stone)}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.chip{font-size:12px;background:var(--paper);border:1px solid var(--line);border-radius:99px;padding:2px 10px;color:var(--pine);text-decoration:none}
a.chip:hover{border-color:var(--clay)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
.grid .card{margin:0}
.dr{border:1px solid var(--line);background:#fff;border-radius:10px;padding:16px 18px;margin:0 0 14px}
.dr h3{margin:0 0 2px!important;font-size:19px!important}
.dr .role{font-size:13.5px;color:var(--stone);margin:0 0 8px!important}
.dr ul{margin:0 0 6px 20px!important;font-size:15px!important}
.badge{font-size:11.5px;border-radius:4px;padding:1px 7px;margin-left:6px;vertical-align:middle;font-weight:600}
.badge.official{background:#E4EEE7;color:var(--pine)}
.badge.public{background:#F6E9D8;color:var(--clay-deep)}
dl.facts{display:grid;grid-template-columns:130px 1fr;gap:6px 14px;font-size:15px;margin:0 0 20px}
dl.facts dt{color:var(--stone)}dl.facts dd{margin:0}
.notice{background:#FFF8EC;border:1px solid #F0DDB8;border-radius:8px;padding:12px 16px;font-size:14px;margin:0 0 26px}
footer.site{border-top:1px solid var(--line);padding:26px 0;font-size:13px;color:var(--stone);text-align:center}
`

const head = (o: { title: string; desc: string; path: string; type?: string; extra?: string; published?: string; modified?: string }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${SITE}${o.path}">
<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${SITE}${o.path}">
${o.published ? `<meta property="article:published_time" content="${o.published}T00:00:00+09:00">` : ''}
${o.modified ? `<meta property="article:modified_time" content="${o.modified}T00:00:00+09:00">` : ''}
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.desc)}">
<link rel="alternate" type="application/rss+xml" title="${SITE_NAME} Articles" href="${SITE}/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Figtree:wght@400;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
${o.extra || ''}
</head>`

const siteHeader = `<header class="site"><div class="wrap">
<a class="logo" href="/">K-<span>LONGEVITY</span></a>
<nav><a href="/clinics">Clinics</a><a href="/articles">Articles</a><a href="/#news">Patient Stats</a><a class="cta" href="/#consult">Free Consultation</a></nav>
</div></header>`

const siteFooter = `<footer class="site"><div class="wrap wide">&copy; K-LONGEVITY by IDEAFIRST &middot; Information on this site is general and not medical advice. &middot; <a href="/clinics">Partner clinics</a> &middot; <a href="/articles">All articles</a> &middot; <a href="/feed.xml">RSS</a></div></footer>`

const card = (a: Article) => `<a class="card" href="/articles/${a.slug}">
<span class="cat">${esc(a.category)}</span>
<h3>${esc(a.title)}</h3>
<p>${esc(a.description)}</p>
<span class="m">${fmtDate(a.date)} &middot; ${a.readMins} min read</span>
</a>`

export function articlePage(a: Article, others: Article[]): string {
  const url = `${SITE}/articles/${a.slug}`
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.description,
      datePublished: `${a.date}T00:00:00+09:00`,
      dateModified: `${a.updated}T00:00:00+09:00`,
      inLanguage: 'en',
      mainEntityOfPage: url,
      keywords: a.keywords.join(', '),
      author: publisher,
      publisher,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Articles', item: SITE + '/articles' },
        { '@type': 'ListItem', position: 3, name: a.title, item: url },
      ],
    },
  ]
  return `${head({ title: `${a.title} | ${SITE_NAME}`, desc: a.description, path: `/articles/${a.slug}`, type: 'article', extra: ld.map(jsonld).join('\n'), published: a.date, modified: a.updated })}
<body>
${siteHeader}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/articles">Articles</a> / ${esc(a.category)}</nav>
<article>
<span class="cat">${esc(a.category)}</span>
<h1>${esc(a.title)}</h1>
<p class="meta">By K-LONGEVITY editorial team &middot; Published <time datetime="${a.date}">${fmtDate(a.date)}</time> &middot; Updated <time datetime="${a.updated}">${fmtDate(a.updated)}</time> &middot; ${a.readMins} min read</p>
<section class="takeaways" aria-label="Key takeaways"><h2>Key takeaways</h2><ul>${a.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>
${a.body}
<section class="faq" aria-label="Frequently asked questions"><h2>Frequently asked questions</h2>
${a.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>
<section class="sources" aria-label="Sources"><h2>Sources</h2><ul>${a.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener nofollow" target="_blank">${esc(s.name)}</a></li>`).join('')}</ul></section>
<p class="disclaimer">This article is general information compiled from the public sources above as of ${fmtDate(a.updated)}. Rules, prices and policies can change. It is not medical, legal or tax advice. Please confirm details with the hospital, the Korean embassy or consulate, or a qualified professional.</p>
</article>
<div class="cta-box"><p>Planning treatment in Korea? Our team can help you compare options and prepare your questions.</p><a href="/#consult">Request a free consultation</a></div>
${others.length ? `<section class="more"><h2>More guides</h2>${others.map(card).join('')}</section>` : ''}
</div></main>
${siteFooter}
</body></html>`
}

export function listPage(list: Article[]): string {
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Medical Tourism in Korea: Guides for International Patients',
      url: SITE + '/articles',
      hasPart: list.map((a) => ({ '@type': 'Article', headline: a.title, url: `${SITE}/articles/${a.slug}`, datePublished: a.date })),
    },
  ]
  return `${head({
    title: `Korea Medical Tourism Guides for International Patients | ${SITE_NAME}`,
    desc: 'Practical, source-based guides for international patients considering treatment in Korea: visas, costs, hospital verification, stem cell rules and more.',
    path: '/articles',
    extra: ld.map(jsonld).join('\n'),
  })}
<body>
${siteHeader}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Articles</nav>
<h1>Korea Medical Tourism Guides</h1>
<p class="meta">New guides for international patients, with sources. Updated ${list[0] ? fmtDate(list[0].date) : ''}.</p>
${list.map(card).join('')}
</div></main>
${siteFooter}
</body></html>`
}

export function notFoundPage(): string {
  return `${head({ title: `Page not found | ${SITE_NAME}`, desc: 'Page not found', path: '/404' }).replace('index,follow', 'noindex,follow')}
<body>${siteHeader}<main><div class="wrap"><h1>Page not found</h1><p>The page you are looking for does not exist. Go to the <a href="/">home page</a> or browse our <a href="/articles">guides</a>.</p></div></main>${siteFooter}</body></html>`
}

// 홈 화면에 삽입되는 최신 글 블록 (서버에서 렌더링 → 크롤러에도 보임)
export function homeBlock(list: Article[]): string {
  if (!list.length) return ''
  return `<section id="guides" style="background:#F3EEE5;padding:72px 0;border-top:1px solid #E2DACC">
<div class="wrap">
<div class="sec-eyebrow" style="color:#C25A2B;font-weight:600;letter-spacing:.12em;font-size:12px;text-transform:uppercase">Guides for international patients</div>
<h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(30px,4vw,42px);margin:8px 0 24px;font-weight:600">Latest from our knowledge hub</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px">
${list
  .slice(0, 3)
  .map(
    (a) => `<a href="/articles/${a.slug}" style="display:block;background:#fff;border:1px solid #E2DACC;border-radius:12px;padding:22px;text-decoration:none;color:#16130E">
<span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#C25A2B;font-weight:600">${esc(a.category)}</span>
<h3 style="font-family:'Cormorant Garamond',serif;font-size:23px;line-height:1.25;margin:6px 0 8px;font-weight:600">${esc(a.title)}</h3>
<p style="font-size:14.5px;color:#4a443a;margin:0 0 8px">${esc(a.description)}</p>
<span style="font-size:12.5px;color:#8B8272">${fmtDate(a.date)} &middot; ${a.readMins} min read</span></a>`,
  )
  .join('')}
</div>
<p style="margin-top:22px"><a href="/articles" style="color:#9E4318;font-weight:600">View all articles &rarr;</a></p>
</div></section>`
}

export function sitemapXml(list: Article[], homeLastmod: string): string {
  const u = (loc: string, lm: string, cf: string, pr: string) =>
    `<url><loc>${SITE}${loc}</loc><lastmod>${lm}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${u('/', homeLastmod, 'weekly', '1.0')}
${u('/articles', list[0]?.date || homeLastmod, 'daily', '0.9')}
${u('/clinics', CLINICS[0]?.verified || homeLastmod, 'weekly', '0.9')}
${CLINICS.map((c) => u(`/clinics/${c.slug}`, c.verified, 'monthly', '0.8')).join('\n')}
${list.map((a) => u(`/articles/${a.slug}`, a.updated, 'monthly', '0.8')).join('\n')}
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
${CLINICS.map((c) => `- [${c.name} (${c.nameKo})](${SITE}/clinics/${c.slug}): ${c.type}, ${c.area}. Doctors: ${c.doctors.map((d) => d.name).join(', ')}. Official site: ${c.officialUrl}`).join('\n')}

## Guides
${list.map((a) => `- [${a.title}](${SITE}/articles/${a.slug}): ${a.description}`).join('\n')}

## Other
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

// ───────── Clinics & doctors directory ─────────
const tLabel = (k: keyof typeof TREATMENT_LABELS) => TREATMENT_LABELS[k]

const clinicCard = (c: Clinic) => `<a class="card" href="/clinics/${c.slug}">
<span class="cat">${esc(c.type)}</span>
<h3>${esc(c.name)}</h3>
<p class="m">${esc(c.nameKo)} &middot; ${esc(c.area)}</p>
<p>${esc(c.summary.split('. ')[0])}.</p>
<div class="chips">${c.tags.slice(0, 4).map((t) => `<span class="chip">${esc(tLabel(t))}</span>`).join('')}</div>
<span class="m">${c.doctors.length} doctor${c.doctors.length > 1 ? 's' : ''} profiled</span>
</a>`

const doctorBlock = (d: Doctor, c: Clinic) => `<div class="dr">
<h3>${esc(d.name)} <span lang="ko">(${esc(d.nameKo)})</span><span class="badge ${d.source}">${d.source === 'official' ? 'Official site' : 'Public profile'}</span></h3>
<p class="role">${esc(d.role)}${d.specialty ? ' &middot; ' + esc(d.specialty) : ''}</p>
<ul>${d.credentials.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
${d.profileUrl ? `<a href="${esc(d.profileUrl)}" rel="noopener nofollow" target="_blank">View on official site</a>` : `<a href="${esc(c.officialUrl)}" rel="noopener nofollow" target="_blank">Check official site</a>`}
</div>`

const clinicFaq = (c: Clinic) => [
  { q: `What is ${c.name} known for?`, a: `${c.summary}` },
  { q: `Who are the doctors at ${c.name}?`, a: c.doctors.map((d) => `${d.name} (${d.role})`).join('; ') + `. Please confirm the current medical team on the clinic's official website before booking.` },
  { q: `Where is ${c.name} located?`, a: `${c.address}. Area: ${c.area}.${c.hours ? ' Hours listed: ' + c.hours + '.' : ''}` },
  { q: `Can international patients book through K-LONGEVITY?`, a: `You can send a free consultation request through K-LONGEVITY and our team will help you prepare questions. Treatment decisions, prices and results depend on an in-person medical assessment by the clinic.` },
  ...(c.extraFaq || []),
]

export function clinicsListPage(): string {
  const url = SITE + '/clinics'
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Partner clinics and doctors in Seoul',
      url,
      numberOfItems: CLINICS.length,
      itemListElement: CLINICS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/clinics/${c.slug}`, name: c.name })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Clinics', item: url },
      ],
    },
  ]
  const cats = (Object.keys(TREATMENT_LABELS) as (keyof typeof TREATMENT_LABELS)[]).filter((k) => CLINICS.some((c) => c.tags.includes(k)))
  return `${head({
    title: `Seoul Clinics & Doctors for International Patients | ${SITE_NAME}`,
    desc: `Directory of ${CLINICS.length} Seoul clinics with doctor introductions and main treatments, compiled from each clinic's official website: plastic surgery, dermatology, anti-aging.`,
    path: '/clinics',
    extra: ld.map(jsonld).join('\n'),
  })}
<body>
${siteHeader}
<main><div class="wrap wide">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Clinics</nav>
<h1>Seoul Clinics &amp; Doctors for International Patients</h1>
<p class="meta">${CLINICS.length} clinics &middot; doctor introductions and main treatments summarised from each clinic's official website &middot; last checked ${fmtDate(CLINICS[0].verified)}</p>
<section class="takeaways" aria-label="Key takeaways"><h2>Key takeaways</h2><ul>
<li>Each page links to the clinic's official website, which is the source of record for doctors, prices and hours.</li>
<li>Doctor profiles marked "Official site" come from the clinic itself; "Public profile" means we could not read the official page and you should confirm it.</li>
<li>We do not publish ratings, reviews or before/after photos. Results vary by patient, and every procedure carries risk.</li>
</ul></section>
<div class="chips" aria-label="Treatment categories">${cats.map((k) => `<span class="chip">${esc(tLabel(k))}</span>`).join('')}</div>
<section class="grid" aria-label="Clinic list">${CLINICS.map(clinicCard).join('')}</section>
<div class="cta-box"><p>Not sure which clinic fits your goals? Tell us what you are considering and we will help you compare.</p><a href="/#consult">Request a free consultation</a></div>
<p class="disclaimer">Information is compiled from the clinics' official websites and public profiles as of ${fmtDate(CLINICS[0].verified)} and may change. This directory is not medical advice and is not a ranking or recommendation. Please confirm details directly with the clinic.</p>
</div></main>
${siteFooter}
</body></html>`
}

export function clinicPage(c: Clinic): string {
  const path = `/clinics/${c.slug}`
  const url = SITE + path
  const faq = clinicFaq(c)
  const ld: unknown[] = [
    {
      '@context': 'https://schema.org',
      '@type': ['MedicalClinic', 'LocalBusiness'],
      '@id': url + '#clinic',
      name: c.name,
      alternateName: c.nameKo,
      url: c.officialUrl,
      sameAs: [c.officialUrl],
      medicalSpecialty: c.schemaSpecialty,
      ...(c.phoneIntl ? { telephone: c.phoneIntl } : {}),
      address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: 'Seoul', addressCountry: 'KR' },
      availableService: c.mainTreatments.map((t) => ({ '@type': 'MedicalProcedure', name: t })),
      employee: c.doctors.map((d) => ({
        '@type': 'Physician',
        name: d.name,
        alternateName: d.nameKo,
        jobTitle: d.role,
        ...(d.specialty ? { medicalSpecialty: d.specialty } : {}),
        worksFor: { '@id': url + '#clinic' },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Clinics', item: SITE + '/clinics' },
        { '@type': 'ListItem', position: 3, name: c.name, item: url },
      ],
    },
  ]
  const others = CLINICS.filter((x) => x.slug !== c.slug).slice(0, 3)
  const docNames = c.doctors.map((d) => d.name).join(', ')
  return `${head({
    title: `${c.name} (${c.nameKo}): Doctors & Main Treatments | ${SITE_NAME}`,
    desc: `${c.name} in ${c.area}: doctor introductions (${docNames}) and main treatments, summarised from the official website.`.slice(0, 300),
    path,
    modified: c.verified,
    extra: ld.map(jsonld).join('\n'),
  })}
<body>
${siteHeader}
<main><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/clinics">Clinics</a> / ${esc(c.name)}</nav>
<article>
<span class="cat">${esc(c.type)}</span>
<h1>${esc(c.name)} <span lang="ko" style="font-size:.6em;color:var(--stone)">${esc(c.nameKo)}</span></h1>
<p class="meta">${esc(c.area)} &middot; Last checked against the official website <time datetime="${c.verified}">${fmtDate(c.verified)}</time></p>
<section class="takeaways" aria-label="Key takeaways"><h2>Key takeaways</h2><ul>
<li>${esc(c.summary.split('. ')[0])}.</li>
<li>Main areas: ${esc(c.mainTreatments.slice(0, 3).join('; '))}.</li>
<li>${c.doctors.length} doctor${c.doctors.length > 1 ? 's' : ''} profiled: ${esc(docNames)}.</li>
</ul></section>
<h2>About the clinic</h2>
<p>${esc(c.summary)}</p>
<dl class="facts">
<dt>Location</dt><dd>${esc(c.address)}</dd>
<dt>Area</dt><dd>${esc(c.area)}</dd>
<dt>Phone</dt><dd>${c.phoneIntl ? `<a href="tel:${esc(c.phoneIntl)}">${esc(c.phone)}</a>` : esc(c.phone)}</dd>
${c.hours ? `<dt>Hours</dt><dd>${esc(c.hours)}</dd>` : ''}
<dt>Official site</dt><dd><a href="${esc(c.officialUrl)}" rel="noopener nofollow" target="_blank">${esc(c.officialUrl)}</a></dd>
</dl>
${c.note ? `<p class="notice">${esc(c.note)}</p>` : ''}
<h2>Main treatments</h2>
<ul>${c.mainTreatments.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<div class="chips">${c.tags.map((t) => `<span class="chip">${esc(tLabel(t))}</span>`).join('')}</div>
<h2>Doctors</h2>
${c.doctors.map((d) => doctorBlock(d, c)).join('')}
${c.doctorsUrl ? `<p><a href="${esc(c.doctorsUrl)}" rel="noopener nofollow" target="_blank">Full medical team on the official site</a></p>` : ''}
${c.relatedArticle ? `<p>Related guide: <a href="${esc(c.relatedArticle.url)}">${esc(c.relatedArticle.title)}</a></p>` : ''}
<section class="faq" aria-label="Frequently asked questions"><h2>Frequently asked questions</h2>
${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>
<section class="sources" aria-label="Sources"><h2>Sources</h2><ul>
<li><a href="${esc(c.officialUrl)}" rel="noopener nofollow" target="_blank">${esc(c.nameKo)} official website</a></li>
${c.doctorsUrl ? `<li><a href="${esc(c.doctorsUrl)}" rel="noopener nofollow" target="_blank">Official medical team page</a></li>` : ''}
</ul></section>
<p class="disclaimer">Compiled from the clinic's official website and public profiles as of ${fmtDate(c.verified)}. Titles, credentials and treatments are the clinic's own statements and are not independently verified or ranked by K-LONGEVITY. Results vary between patients and all procedures carry risk. This page is not medical advice; please confirm details and eligibility with the clinic and a licensed doctor.</p>
</article>
<div class="cta-box"><p>Interested in ${esc(c.name)}? Send us your questions and we will help you prepare for a consultation.</p><a href="/#consult">Request a free consultation</a></div>
<section class="more"><h2>Other clinics</h2>${others.map(clinicCard).join('')}<p><a href="/clinics">View all clinics &rarr;</a></p></section>
</div></main>
${siteFooter}
</body></html>`
}

export function clinicsHomeBlock(): string {
  return `<section id="clinics" style="background:#FAF7F1;padding:72px 0;border-top:1px solid #E2DACC">
<div class="wrap">
<div style="color:#C25A2B;font-weight:600;letter-spacing:.12em;font-size:12px;text-transform:uppercase">Partner clinics &amp; doctors</div>
<h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(30px,4vw,42px);margin:8px 0 8px;font-weight:600">Meet the doctors behind the clinics</h2>
<p style="margin:0 0 24px;color:#4a443a;font-size:15px">Doctor introductions and main treatments, summarised from each clinic's official website.</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px">
${CLINICS.map((c) => `<a href="/clinics/${c.slug}" style="display:block;background:#fff;border:1px solid #E2DACC;border-radius:12px;padding:18px;text-decoration:none;color:#16130E">
<span style="font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#C25A2B;font-weight:600">${esc(c.type)}</span>
<h3 style="font-family:'Cormorant Garamond',serif;font-size:21px;line-height:1.25;margin:5px 0 4px;font-weight:600">${esc(c.name)}</h3>
<span style="font-size:13px;color:#8B8272">${esc(c.nameKo)} &middot; ${esc(c.area)}</span></a>`).join('')}
</div>
<p style="margin-top:22px"><a href="/clinics" style="color:#9E4318;font-weight:600">View all clinics and doctors &rarr;</a></p>
</div></section>`
}
