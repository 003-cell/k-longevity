import type { Article } from '../types'
import { visa } from './visa'
import { vat } from './vat'
import { regen } from './regen'
import { kahf } from './kahf'
import { rejuran } from './rejuran'
import { exosome } from './exosome'
import { lifting } from './lifting'
import { rfmn } from './rfmn'
import { cctv } from './cctv'
import { flying } from './flying'
import { dispute } from './dispute'
import { toxin } from './toxin'
import { revnose } from './revnose'
import { ftc } from './ftc'
import { melasma } from './melasma'
import { meds } from './meds'
import { filler } from './filler'
import { adlaw } from './adlaw'
import { skinb } from './skinb'
import { eyelid } from './eyelid'
import { ukad } from './ukad'
import { iso } from './iso'
import { checkup } from './checkup'
import { skintone } from './skintone'
import { makeup } from './makeup'
import { fatinj } from './fatinj'
import { agency } from './agency'
import { thread } from './thread'
import { facelift } from './facelift'
import { mole } from './mole'
import { gluta } from './gluta'
import { winter } from './winter'

// 새 아티클은 여기에 추가하세요. date가 미래이면 해당 날짜(KST)가 되기 전까지 노출되지 않습니다.
export const ALL_ARTICLES: Article[] = [visa, vat, regen, kahf, rejuran, exosome, lifting, rfmn, cctv, flying, dispute, toxin, revnose, ftc, melasma, meds, filler, adlaw, skinb, eyelid, ukad, iso, checkup, skintone, makeup, fatinj, agency, thread, facelift, mole, gluta, winter]

// 한국시간(KST) 기준 오늘 날짜 YYYY-MM-DD
export const todayKST = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10)

export const publishedArticles = (): Article[] => {
  const today = todayKST()
  return ALL_ARTICLES.filter((a) => a.date <= today).sort((a, b) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date),
  )
}
