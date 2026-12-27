import { Hono } from 'hono'
import { cors } from 'hono/cors'

// @ts-ignore
import indexHtml from '../public/index.html?raw'
import { publishedArticles } from './content'
import { getClinic } from './clinics'
import { isLang } from './i18n'
import { hasModelTr } from './models'
import { hasEllaTr } from './goods'
import { hasPartnerTr } from './partners'
import type { Lang } from './i18n'
// @ts-ignore
import uiJs from './client/ui.js?raw'
import { inquiries } from './inquiries'
import { ellaPage, partnersPage, modelsPage, creatorsPage, clinicsListPage, clinicPage, klBootstrap, articlePage, listPage, notFoundPage, renderHome, hasTr, sitemapXml, rssXml, llmsTxt, robotsTxt } from './render'

const app = new Hono()

// CORS는 공개 읽기 전용 API에만 허용 (문의 저장·관리자 API는 동일 출처 전용)
app.use('/api/reddit-news', cors())

// 상담 문의 저장 + 관리자 조회 API
app.route('/api', inquiries)

// Reddit 뉴스 프록시 API
// 한국 의료관광 관련 서브레딧에서 최신 글을 가져옴
app.get('/api/reddit-news', async (c) => {
  const subreddits = [
    'koreatravel',
    'korea',
    'medicaltravel',
    'PlasticSurgery',
  ]
  const keywords = [
    'korea medical', 'korea hospital', 'korea clinic', 'korea health',
    'seoul medical', 'korea plastic surgery', 'korea stem cell',
    'korea dermatology', 'korea longevity', 'medical tourism korea',
    'korea healthcare', 'visiting korea hospital', 'korean doctor',
  ]

  type RedditPost = {
    id: string
    title: string
    url: string
    subreddit: string
    score: number
    num_comments: number
    created_utc: number
    selftext: string
    permalink: string
    thumbnail: string
    author: string
  }

  const allPosts: RedditPost[] = []

  // Reddit JSON API 호출 헬퍼
  const fetchReddit = async (url: string): Promise<RedditPost[]> => {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'K-LONGEVITY:medical-news:v1.0 (by /u/klongevity)',
          'Accept': 'application/json',
        },
        redirect: 'follow',
      })
      if (!res.ok) return []
      const text = await res.text()
      // HTML 응답 감지 (봇 차단 시 HTML 반환)
      if (text.startsWith('<') || text.includes('<!DOCTYPE')) return []
      const data = JSON.parse(text)
      const posts = data?.data?.children || []
      return posts.map((p: any) => ({
        id: p.data.id,
        title: p.data.title,
        url: p.data.url,
        subreddit: p.data.subreddit,
        score: p.data.score || 0,
        num_comments: p.data.num_comments || 0,
        created_utc: p.data.created_utc,
        selftext: (p.data.selftext || '').slice(0, 200),
        permalink: `https://www.reddit.com${p.data.permalink}`,
        thumbnail: p.data.thumbnail || '',
        author: p.data.author || '',
      }))
    } catch {
      return []
    }
  }

  // 각 서브레딧 최신 글 + 키워드 검색
  const fetchTasks = [
    // 서브레딧 최신 글
    ...subreddits.map(sub =>
      fetchReddit(`https://www.reddit.com/r/${sub}/new.json?limit=10`)
    ),
    // 서브레딧 내 키워드 검색
    fetchReddit(`https://www.reddit.com/r/koreatravel+korea+PlasticSurgery+medicaltravel/search.json?q=korea+medical+hospital+clinic+health&sort=new&restrict_sr=1&limit=20&t=month`),
    // 전체 Reddit 키워드 검색
    fetchReddit(`https://www.reddit.com/search.json?q=korea+medical+travel+hospital+patient&sort=new&limit=15&t=week`),
  ]

  const results = await Promise.all(fetchTasks)
  for (const posts of results) {
    allPosts.push(...posts)
  }

  // 관련도 필터 (korea/seoul/korean/medical 포함)
  const relevantTerms = ['korea', 'korean', 'seoul', 'gangnam', 'medical', 'clinic', 'hospital', 'stem cell', 'dermatolog', 'longevity', 'health screen']
  const filtered = allPosts.filter(p => {
    const t = (p.title + ' ' + p.selftext).toLowerCase()
    return relevantTerms.some(term => t.includes(term))
  })

  // 중복 제거 (id 기준)
  const seen = new Set<string>()
  const unique = (filtered.length > 0 ? filtered : allPosts).filter(p => {
    if (seen.has(p.id)) return false
    seen.add(p.id)
    return true
  })

  // 최신순 정렬, 최대 12개
  unique.sort((a, b) => b.created_utc - a.created_utc)
  const top = unique.slice(0, 12)

  // 실제 데이터를 가져오지 못하면 가짜 데이터를 만들지 않고 빈 결과를 반환한다
  if (top.length === 0) {
    return c.json({ posts: [], fetched_at: new Date().toISOString(), total: 0, source: 'unavailable' })
  }

  return c.json({
    posts: top,
    fetched_at: new Date().toISOString(),
    total: top.length,
    source: 'live',
  })
})

// 네이버 서치어드바이저 사이트 소유 확인 파일
app.get('/naverfc7fc983d5795dbe9fac3db667e4de87.html', (c) => {
  return c.text('naver-site-verification: naverfc7fc983d5795dbe9fac3db667e4de87.html', 200, {
    'Content-Type': 'text/html; charset=UTF-8',
  })
})
app.get('/navera8b61a82891f5b206513eb4c392bb350.html', (c) => {
  return c.text('naver-site-verification: navera8b61a82891f5b206513eb4c392bb350.html', 200, {
    'Content-Type': 'text/html; charset=UTF-8',
  })
})

const CACHE = 'public, max-age=300, s-maxage=600'

// ── SEO / GEO ──
app.get('/robots.txt', (c) => c.body(robotsTxt, 200, { 'Content-Type': 'text/plain; charset=UTF-8', 'Cache-Control': CACHE }))

app.get('/sitemap.xml', (c) =>
  c.body(sitemapXml(publishedArticles(), '2026-11-30'), 200, { 'Content-Type': 'application/xml; charset=UTF-8', 'Cache-Control': CACHE }),
)

app.get('/feed.xml', (c) =>
  c.body(rssXml(publishedArticles()), 200, { 'Content-Type': 'application/rss+xml; charset=UTF-8', 'Cache-Control': CACHE }),
)

app.get('/llms.txt', (c) => c.body(llmsTxt(publishedArticles()), 200, { 'Content-Type': 'text/plain; charset=UTF-8', 'Cache-Control': CACHE }))

app.get('/articles', (c) => c.html(listPage(publishedArticles()), 200, { 'Cache-Control': CACHE }))

app.get('/articles/:slug', (c) => {
  const list = publishedArticles()
  const a = list.find((x) => x.slug === c.req.param('slug'))
  if (!a) return c.html(notFoundPage(), 404)
  const others = list.filter((x) => x.slug !== a.slug).slice(0, 3)
  return c.html(articlePage(a, others), 200, { 'Cache-Control': CACHE })
})

app.get('/clinics', (c) => c.html(clinicsListPage('en'), 200, { 'Cache-Control': CACHE }))
app.get('/clinics/:slug', (c) => {
  const cl = getClinic(c.req.param('slug'))
  if (!cl) return c.html(notFoundPage(), 404)
  return c.html(clinicPage(cl, 'en'), 200, { 'Cache-Control': CACHE })
})

// 다국어 클리닉 페이지: /ko/clinics, /ja/clinics/... (en 은 기본 경로로 301)
app.get('/:lang/clinics', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/clinics', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  return c.html(clinicsListPage(l), 200, { 'Cache-Control': CACHE })
})
app.get('/:lang/clinics/:slug', (c) => {
  const l = c.req.param('lang')
  const cl = getClinic(c.req.param('slug'))
  if (l === 'en' && cl) return c.redirect('/clinics/' + cl.slug, 301)
  if (!isLang(l) || !cl) return c.html(notFoundPage(), 404)
  return c.html(clinicPage(cl, l), 200, { 'Cache-Control': CACHE })
})

// K-LONGEVITY Crew (파트너 모집): 번역이 있는 언어만 해당 언어 주소, 나머지는 영어로 연결
app.get('/partners', (c) => c.html(partnersPage('en'), 200, { 'Cache-Control': CACHE }))
app.get('/crew', (c) => c.redirect('/partners', 301))
app.get('/:lang/partners', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/partners', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  if (!hasPartnerTr(l)) return c.redirect('/partners', 302)
  return c.html(partnersPage(l), 200, { 'Cache-Control': CACHE })
})

// Seoul for Creators: 크리에이터 묶음 글 허브 (8개 언어)
app.get('/creators', (c) => c.html(creatorsPage(publishedArticles(), 'en'), 200, { 'Cache-Control': CACHE }))
app.get('/:lang/creators', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/creators', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  return c.html(creatorsPage(publishedArticles(), l), 200, { 'Cache-Control': CACHE })
})

// K-LONGEVITY Model Casting (인플루언서 모델 선발): 번역이 있는 언어만 해당 언어 주소, 나머지는 영어로 연결
app.get('/model', (c) => c.html(modelsPage('en', publishedArticles()), 200, { 'Cache-Control': CACHE }))
app.get('/models', (c) => c.redirect('/model', 301))
app.get('/casting', (c) => c.redirect('/model', 301))
app.get('/:lang/model', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/model', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  if (!hasModelTr(l)) return c.redirect('/model', 302)
  return c.html(modelsPage(l, publishedArticles()), 200, { 'Cache-Control': CACHE })
})

// K-LONGEVITY Goods: ELLA 향수 브랜드 페이지. /goods 는 굿즈가 늘어나면 목록 페이지로 바꿉니다.
// goods.k-longevity.com 을 이 Worker 에 연결하면 /goods/ella 로 보냅니다.
app.use('*', async (c, next) => {
  const u = new URL(c.req.url)
  if (u.hostname === 'goods.k-longevity.com') return c.redirect('https://www.k-longevity.com' + (u.pathname.startsWith('/goods') ? u.pathname : '/goods/ella'), 301)
  await next()
})
app.get('/goods', (c) => c.redirect('/goods/ella', 302))
app.get('/ella', (c) => c.redirect('/goods/ella', 301))
app.get('/goods/ella', (c) => c.html(ellaPage('en'), 200, { 'Cache-Control': CACHE }))
app.get('/:lang/goods', (c) => (isLang(c.req.param('lang')) ? c.redirect('/' + c.req.param('lang') + '/goods/ella', 302) : c.html(notFoundPage(), 404)))
app.get('/:lang/goods/ella', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/goods/ella', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  if (!hasEllaTr(l)) return c.redirect('/goods/ella', 302)
  return c.html(ellaPage(l), 200, { 'Cache-Control': CACHE })
})

// 문의 위젯 스크립트 (언어별 문구 + 공개 연락처를 서버에서 주입)
app.get('/kl-ui.js', (c) => c.body(klBootstrap() + uiJs, 200, { 'Content-Type': 'application/javascript; charset=UTF-8', 'Cache-Control': 'public, max-age=300' }))

// 다국어 아티클: /ko/articles, /ja/articles/<slug> ... 번역이 없는 글은 영어 원문으로 연결
app.get('/:lang/articles', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/articles', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  return c.html(listPage(publishedArticles(), l), 200, { 'Cache-Control': CACHE })
})
app.get('/:lang/articles/:slug', (c) => {
  const l = c.req.param('lang')
  const list = publishedArticles()
  const a = list.find((x) => x.slug === c.req.param('slug'))
  if (!isLang(l) || !a) return c.html(notFoundPage(), 404)
  if (l === 'en' || !hasTr(a, l)) return c.redirect('/articles/' + a.slug, l === 'en' ? 301 : 302)
  const others = list.filter((x) => x.slug !== a.slug).slice(0, 3)
  return c.html(articlePage(a, others, l), 200, { 'Cache-Control': CACHE })
})

// 관리자 화면 바로가기: /admin → 한국어 홈의 관리자 패널(#admin). 검색엔진에는 노출하지 않음
const toAdmin = (c: any) => {
  c.header('X-Robots-Tag', 'noindex, nofollow')
  c.header('Cache-Control', 'no-store')
  return c.redirect('/ko#admin', 302)
}
app.get('/admin', toAdmin)
app.get('/admin/', toAdmin)

// 홈: / = English, /ko /ja /zh /mn /vi /ar /th = 각 언어 (본문을 서버에서 채워 내려줌)
const home = (lang: Lang) => (c: any) => c.html(renderHome(indexHtml, lang, publishedArticles()), 200, { 'Cache-Control': 'public, max-age=120' })
app.get('/', home('en'))
app.get('/index.html', home('en'))
app.get('/:lang', (c) => {
  const l = c.req.param('lang')
  if (l === 'en') return c.redirect('/', 301)
  if (!isLang(l)) return c.html(notFoundPage(), 404)
  return home(l)(c)
})

// 알 수 없는 경로는 404 (soft-404 방지)
app.all('*', (c) => {
  const p = new URL(c.req.url).pathname
  if (p.length > 1 && p.endsWith('/')) return c.redirect(p.replace(/\/+$/, '') || '/', 301)
  return c.html(notFoundPage(), 404)
})

export default app
