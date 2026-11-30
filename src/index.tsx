import { Hono } from 'hono'
import { cors } from 'hono/cors'

// @ts-ignore
import indexHtml from '../public/index.html?raw'

const app = new Hono()

app.use('/api/*', cors())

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

  // 실제 데이터가 없으면 fallback 샘플 반환 (개발/차단 환경용)
  if (top.length === 0) {
    const now = Math.floor(Date.now() / 1000)
    const fallback: RedditPost[] = [
      { id: 'f1', title: 'Just got back from Seoul — stem cell therapy experience at a Gangnam clinic', subreddit: 'koreatravel', score: 234, num_comments: 47, created_utc: now - 3600, selftext: 'Had an amazing experience with the medical team. The coordinator spoke perfect English and arranged everything from airport pickup to clinic visits.', permalink: 'https://www.reddit.com/r/koreatravel', thumbnail: '', author: 'traveler_uk', url: 'https://reddit.com' },
      { id: 'f2', title: 'Korea medical tourism — executive health screening review (2025)', subreddit: 'medicaltravel', score: 189, num_comments: 32, created_utc: now - 7200, selftext: 'Booked a full-body checkup at a Seoul clinic. Results were detailed and the English report was ready same day.', permalink: 'https://www.reddit.com/r/medicaltravel', thumbnail: '', author: 'healthtraveler_jp', url: 'https://reddit.com' },
      { id: 'f3', title: 'Planning my first trip to Korea for aesthetic dermatology — tips?', subreddit: 'PlasticSurgery', score: 156, num_comments: 28, created_utc: now - 10800, selftext: 'Looking to visit Seoul for skin treatments. Any clinic recommendations in Cheongdam or Gangnam area?', permalink: 'https://www.reddit.com/r/PlasticSurgery', thumbnail: '', author: 'skintraveler_sg', url: 'https://reddit.com' },
      { id: 'f4', title: 'Mongolia to Seoul for medical visit — whole journey documented', subreddit: 'korea', score: 312, num_comments: 61, created_utc: now - 14400, selftext: 'Flew from Ulaanbaatar specifically for longevity treatment. The Korean medical system exceeded all expectations.', permalink: 'https://www.reddit.com/r/korea', thumbnail: '', author: 'mn_patient_2025', url: 'https://reddit.com' },
      { id: 'f5', title: 'UAE patient experience: Korean stem cell regenerative therapy review', subreddit: 'medicaltravel', score: 278, num_comments: 54, created_utc: now - 18000, selftext: 'Came to Korea from Dubai for regenerative medicine. Outstanding coordination and aftercare.', permalink: 'https://www.reddit.com/r/medicaltravel', thumbnail: '', author: 'gulf_patient_88', url: 'https://reddit.com' },
      { id: 'f6', title: 'How many international patients visit Korea each year for medical tourism?', subreddit: 'korea', score: 445, num_comments: 89, created_utc: now - 21600, selftext: 'According to recent statistics, over 600,000 foreign patients visited Korea in 2024 for medical services.', permalink: 'https://www.reddit.com/r/korea', thumbnail: '', author: 'koreastats_fan', url: 'https://reddit.com' },
      { id: 'f7', title: 'Vietnamese patients finding it easier to access Seoul hospitals now', subreddit: 'koreatravel', score: 167, num_comments: 23, created_utc: now - 25200, selftext: 'More Korean clinics are offering Vietnamese-language support and direct flight coordination.', permalink: 'https://www.reddit.com/r/koreatravel', thumbnail: '', author: 'vn_healthtravel', url: 'https://reddit.com' },
      { id: 'f8', title: 'Anti-aging longevity treatments in Seoul — what to expect', subreddit: 'medicaltravel', score: 203, num_comments: 41, created_utc: now - 28800, selftext: 'Comprehensive guide to longevity clinics in Gangnam. What treatments are available and typical costs.', permalink: 'https://www.reddit.com/r/medicaltravel', thumbnail: '', author: 'longevity_seeker', url: 'https://reddit.com' },
    ]
    return c.json({ posts: fallback, fetched_at: new Date().toISOString(), total: fallback.length, source: 'fallback' })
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

// 메인 HTML 서빙
app.get('/*', (c) => {
  return c.html(indexHtml)
})

export default app
