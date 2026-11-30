export type Article = {
  slug: string
  title: string
  description: string // meta description / summary (<=160 chars recommended)
  date: string // YYYY-MM-DD (UTC). Articles dated in the future stay hidden until that day.
  updated: string // YYYY-MM-DD
  category: string
  readMins: number
  keywords: string[]
  takeaways: string[] // answer-first summary (SEO snippets / GEO citations)
  body: string // trusted HTML (h2, p, ul, table ...)
  faq: { q: string; a: string }[]
  sources: { name: string; url: string }[]
}
