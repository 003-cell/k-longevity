// @ts-nocheck
import en from './i18n/en.json'
import ko from './i18n/ko.json'
import ja from './i18n/ja.json'
import zh from './i18n/zh.json'
import mn from './i18n/mn.json'
import vi from './i18n/vi.json'
import ar from './i18n/ar.json'
import th from './i18n/th.json'

export const LANGS = ['en', 'ko', 'ja', 'zh', 'mn', 'vi', 'ar', 'th'] as const
export type Lang = (typeof LANGS)[number]

export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  ko: '한국어',
  ja: '日本語',
  zh: '中文',
  mn: 'Монгол',
  vi: 'Tiếng Việt',
  ar: 'العربية',
  th: 'ไทย',
}

// hreflang / html lang values
export const HL: Record<Lang, string> = { en: 'en', ko: 'ko', ja: 'ja', zh: 'zh-Hans', mn: 'mn', vi: 'vi', ar: 'ar', th: 'th' }

const LOCALE: Record<Lang, string> = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', mn: 'mn-MN', vi: 'vi-VN', ar: 'ar', th: 'th-TH-u-ca-gregory' }

const DATA: Record<Lang, { ui: Record<string, string>; clinics?: Record<string, any> }> = { en, ko, ja, zh, mn, vi, ar, th }

export const isLang = (s: string): s is Lang => (LANGS as readonly string[]).includes(s)

export const t = (lang: Lang, key: string, vars: Record<string, string | number> = {}): string => {
  let s = DATA[lang]?.ui?.[key] ?? DATA.en.ui[key] ?? key
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v))
  return s
}

export const clinicTr = (lang: Lang, slug: string) => (lang === 'en' ? null : DATA[lang]?.clinics?.[slug] ?? null)

export const langPath = (lang: Lang, p: string) => (lang === 'en' ? '' : '/' + lang) + p

export const fmtDateL = (d: string, lang: Lang) => {
  try {
    return new Date(d + 'T00:00:00Z').toLocaleDateString(LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
  } catch {
    return d
  }
}

// subset of UI strings used by the client-side widget / home block
export const widgetDict = () =>
  Object.fromEntries(
    LANGS.map((l) => [
      l,
      Object.fromEntries(Object.keys(DATA.en.ui).filter((k) => /^(w_|q_|h_|nav_clinics|cy_best_badge)/.test(k)).map((k) => [k, t(l, k)])),
    ]),
  )
