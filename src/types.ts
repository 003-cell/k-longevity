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
  // 대표 이미지 (선택). src = /static/articles/<slug>.webp (1200x630, 글자 없는 자체 제작 일러스트), alt = 영어 설명
  cover?: { src: string; alt: string }
  // 번역본 (선택). 키 = 언어 코드(ko, ja, zh, mn, vi, ar, th). 없는 언어는 영어 원문으로 연결됩니다.
  tr?: Record<string, ArticleTr>
}

export type ArticleTr = {
  title: string
  description: string
  category: string
  takeaways: string[]
  body: string
  faq: { q: string; a: string }[]
  coverAlt?: string // 대표 이미지 설명 번역 (선택, 없으면 영어 alt)
}

export type TreatmentKey = 'contouring' | 'eyes' | 'nose' | 'lifting' | 'skin' | 'injectables' | 'body' | 'regen' | 'eye-care'

export type Doctor = {
  name: string // English transliteration (unofficial)
  nameKo: string
  role: string
  specialty?: string
  credentials: string[]
  // official = taken from the clinic's own website; public = public profile, confirm on the official site
  source: 'official' | 'public' | 'cyl'
  profileUrl?: string
  cy?: { pos: string; spec: string; f: string[] } // CYL directory record: position, specialty, treatment fields (keys)
}

export type Clinic = {
  slug: string
  name: string
  nameKo: string
  type: string // e.g. Plastic surgery
  schemaSpecialty: 'PlasticSurgery' | 'Dermatology' | 'Optometric' | 'Surgical'
  area: string
  address: string
  addressKo: string
  phone: string // display
  phoneIntl: string
  hours?: string
  officialUrl: string
  doctorsUrl?: string
  summary: string
  mainTreatments: string[]
  tags: TreatmentKey[]
  doctors: Doctor[]
  highlights: string[]
  note?: string
  extraFaq?: { q: string; a: string }[]
  relatedArticle?: { title: string; url: string }
  extraSources?: { name: string; url: string }[]
  verified: string // YYYY-MM-DD
  // CYL directory record (cyl.co.kr): u = CYL slug, r = Korean neighbourhood, c = class, m = main field keys, best = BEST order (-1 = none)
  rk?: string // Korean neighbourhood key for grouping ('' = Seoul/unspecified)
  cyl?: { u: string; r: string; c: 'plastic' | 'derm'; m: string[]; best: number }
}
