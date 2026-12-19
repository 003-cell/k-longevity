// 상담 문의 서버 저장 (Cloudflare D1) + 관리자 조회 API
// - POST   /api/consult               방문자 문의 저장 (공개)
// - GET    /api/admin/inquiries       문의 목록 (Authorization: Bearer <ADMIN_PASSWORD>)
// - DELETE /api/admin/inquiries/:id   문의 1건 삭제 (동일 인증)
//
// 필요한 설정
// - D1 바인딩 `DB` (wrangler.jsonc)
// - 환경변수(Secret) `ADMIN_PASSWORD` — Cloudflare 대시보드에서 설정. 코드/저장소에 절대 넣지 않는다.
// - (선택) `NOTIFY_WEBHOOK_URL` — 새 문의 시 Slack 호환 웹훅({text})으로 알림
import { Hono } from 'hono'

type Env = {
  Bindings: {
    DB?: D1Database
    ADMIN_PASSWORD?: string
    NOTIFY_WEBHOOK_URL?: string
    NOTIFY_NTFY_TOPIC?: string
  }
}

// 최소 타입 (@cloudflare/workers-types 미설치 환경 대응)
interface D1Database {
  prepare(sql: string): {
    bind(...v: unknown[]): any
    run(): Promise<any>
    all(): Promise<{ results: any[] }>
  }
}

const LIMITS = { name: 120, country: 120, email: 200, interest: 120, lang: 8, msg: 4000, page: 300 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const SCHEMA = `CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  name TEXT NOT NULL,
  country TEXT,
  email TEXT NOT NULL,
  interest TEXT,
  lang TEXT,
  msg TEXT,
  page TEXT,
  ip_country TEXT
)`

let schemaReady = false
async function ensureSchema(db: D1Database) {
  if (schemaReady) return
  await db.prepare(SCHEMA).run()
  schemaReady = true
}

const clean = (v: unknown, max: number) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max)

// 길이·내용이 달라도 비교 시간이 일정하도록 SHA-256 해시끼리 비교
async function safeEqual(a: string, b: string) {
  const enc = new TextEncoder()
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ])
  const x = new Uint8Array(ha), y = new Uint8Array(hb)
  let diff = 0
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i]
  return diff === 0
}

export const inquiries = new Hono<Env>()

inquiries.post('/consult', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ ok: false, error: 'bad_request' }, 400) }

  // 허니팟: 사람에게 보이지 않는 칸이 채워져 있으면 봇으로 보고 조용히 성공 처리
  if (clean(body?.website, 200)) return c.json({ ok: true })

  const rec = {
    name: clean(body?.name, LIMITS.name),
    country: clean(body?.country, LIMITS.country),
    email: clean(body?.email, LIMITS.email),
    interest: clean(body?.interest, LIMITS.interest),
    lang: clean(body?.lang, LIMITS.lang),
    msg: clean(body?.msg, LIMITS.msg),
    page: clean(body?.page, LIMITS.page),
  }
  if (!rec.name || !EMAIL_RE.test(rec.email)) return c.json({ ok: false, error: 'invalid' }, 400)

  const db = c.env.DB
  if (!db) return c.json({ ok: false, error: 'storage_unavailable' }, 503)

  const ts = new Date().toISOString()
  const ipCountry = clean(c.req.header('cf-ipcountry'), 4)
  try {
    await ensureSchema(db)
    await db
      .prepare('INSERT INTO inquiries (ts,name,country,email,interest,lang,msg,page,ip_country) VALUES (?,?,?,?,?,?,?,?,?)')
      .bind(ts, rec.name, rec.country, rec.email, rec.interest, rec.lang, rec.msg, rec.page, ipCountry)
      .run()
  } catch (e) {
    console.error('consult insert failed', e)
    return c.json({ ok: false, error: 'storage_failed' }, 500)
  }

  // 알림은 실패해도 저장 결과에 영향 없음
  const hook = c.env.NOTIFY_WEBHOOK_URL
  if (hook) {
    const text = `[K-LONGEVITY 새 상담 문의]\n이름: ${rec.name}\n국가: ${rec.country}\n이메일: ${rec.email}\n관심: ${rec.interest}\n언어: ${rec.lang}\n내용: ${rec.msg}`
    const p = fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }).catch(() => {})
    try { c.executionCtx.waitUntil(p) } catch { await p }
  }

  // 휴대폰 푸시 (ntfy 앱). 개인정보·건강정보는 보내지 않고 "새 문의가 왔다"는 사실과 국가·관심분야만 보냅니다.
  const topic = c.env.NOTIFY_NTFY_TOPIC
  if (topic) {
    const where = [rec.country || ipCountry, rec.interest, rec.lang].filter(Boolean).join(' / ')
    const p2 = fetch('https://ntfy.sh/' + encodeURIComponent(topic), {
      method: 'POST',
      headers: { Title: 'K-LONGEVITY: new inquiry', Tags: 'incoming_envelope', Priority: 'high', Click: 'https://www.k-longevity.com/#admin' },
      body: 'New consultation inquiry' + (where ? ' (' + where + ')' : '') + '. Open the admin panel to read and reply.',
    }).catch(() => {})
    try { c.executionCtx.waitUntil(p2) } catch { await p2 }
  }

  return c.json({ ok: true })
})

// ── 관리자 인증 ──
inquiries.use('/admin/*', async (c, next) => {
  const expected = c.env.ADMIN_PASSWORD
  if (!expected) return c.json({ ok: false, error: 'admin_not_configured' }, 503)
  const auth = c.req.header('authorization') || ''
  const given = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!given || !(await safeEqual(given, expected))) return c.json({ ok: false, error: 'unauthorized' }, 401)
  c.header('Cache-Control', 'no-store')
  await next()
})

inquiries.get('/admin/inquiries', async (c) => {
  const db = c.env.DB
  if (!db) return c.json({ ok: false, error: 'storage_unavailable' }, 503)
  await ensureSchema(db)
  const { results } = await db.prepare('SELECT id,ts,name,country,email,interest,lang,msg,page,ip_country FROM inquiries ORDER BY id DESC LIMIT 2000').all()
  return c.json({ ok: true, items: results })
})

inquiries.delete('/admin/inquiries/:id', async (c) => {
  const db = c.env.DB
  if (!db) return c.json({ ok: false, error: 'storage_unavailable' }, 503)
  const id = Number(c.req.param('id'))
  if (!Number.isInteger(id) || id <= 0) return c.json({ ok: false, error: 'bad_request' }, 400)
  await ensureSchema(db)
  await db.prepare('DELETE FROM inquiries WHERE id = ?').bind(id).run()
  return c.json({ ok: true })
})

// ── K-LONGEVITY Crew (파트너) 지원서 ──
// - POST /api/partner-apply            지원서 저장 (공개)
// - GET  /api/admin/partners           지원서 목록 (관리자 인증)
const P_TYPES = ['creator', 'agency', 'travel', 'interpreter', 'clinic', 'community', 'other', 'model']
const P_SCHEMA = `CREATE TABLE IF NOT EXISTS partner_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  country TEXT,
  ptype TEXT,
  channel TEXT,
  market TEXT,
  msg TEXT,
  lang TEXT,
  page TEXT,
  ip_country TEXT,
  status TEXT DEFAULT 'new'
)`
let pSchemaReady = false
async function ensurePartnerSchema(db: D1Database) {
  if (pSchemaReady) return
  await db.prepare(P_SCHEMA).run()
  pSchemaReady = true
}

inquiries.post('/partner-apply', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ ok: false, error: 'bad_request' }, 400) }
  if (clean(body?.website, 200)) return c.json({ ok: true })

  const ptype = clean(body?.ptype, 20)
  const rec = {
    name: clean(body?.name, 120),
    email: clean(body?.email, 200),
    country: clean(body?.country, 120),
    ptype: P_TYPES.includes(ptype) ? ptype : 'other',
    channel: clean(body?.channel, 300),
    market: clean(body?.market, 200),
    msg: clean(body?.msg, 3000),
    lang: clean(body?.lang, 8),
    page: clean(body?.page, 300),
  }
  if (!rec.name || !EMAIL_RE.test(rec.email) || !body?.agree) return c.json({ ok: false, error: 'invalid' }, 400)

  const db = c.env.DB
  if (!db) return c.json({ ok: false, error: 'storage_unavailable' }, 503)
  const ipCountry = clean(c.req.header('cf-ipcountry'), 4)
  try {
    await ensurePartnerSchema(db)
    await db
      .prepare('INSERT INTO partner_applications (ts,name,email,country,ptype,channel,market,msg,lang,page,ip_country) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
      .bind(new Date().toISOString(), rec.name, rec.email, rec.country, rec.ptype, rec.channel, rec.market, rec.msg, rec.lang, rec.page, ipCountry)
      .run()
  } catch (e) {
    console.error('partner insert failed', e)
    return c.json({ ok: false, error: 'storage_failed' }, 500)
  }

  // 휴대폰 푸시: 이름·이메일·내용은 보내지 않고 유형과 국가만 보냅니다.
  const topic = c.env.NOTIFY_NTFY_TOPIC
  if (topic) {
    const where = [rec.ptype, rec.country || ipCountry, rec.lang].filter(Boolean).join(' / ')
    const p = fetch('https://ntfy.sh/' + encodeURIComponent(topic), {
      method: 'POST',
      headers: { Title: 'K-LONGEVITY: new Crew application', Tags: 'handshake', Priority: 'default' },
      body: 'New Crew (partner) application' + (where ? ' (' + where + ')' : '') + '.',
    }).catch(() => {})
    try { c.executionCtx.waitUntil(p) } catch { await p }
  }
  return c.json({ ok: true })
})

// ── K-LONGEVITY Model Casting 지원 ──
// 별도 테이블을 만들지 않고 partner_applications 에 ptype='model' 로 저장합니다(관리자 화면의 Crew 목록에서 함께 확인).
// channel = "플랫폼 · 계정 · 팔로워 구간", market = 관심 트랙
const M_FOLLOWERS = ['<10k', '10k-50k', '50k-200k', '200k-1m', '1m+']
const M_AREAS = ['skin', 'aesthetic', 'longevity', 'open']
const M_WHEN = ['0-3m', '3-6m', '6-12m', 'unsure']
const M_FACE = ['full', 'partial', 'undecided']
inquiries.post('/model-apply', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ ok: false, error: 'bad_request' }, 400) }
  if (clean(body?.website, 200)) return c.json({ ok: true })

  const followers = clean(body?.followers, 20)
  const area = clean(body?.area, 20)
  const handle = clean(body?.handle, 250)
  const rec = {
    name: clean(body?.name, 120),
    email: clean(body?.email, 200),
    country: clean(body?.country, 120),
    channel: [clean(body?.platform, 40), handle, M_FOLLOWERS.includes(followers) ? followers : ''].filter(Boolean).join(' · ').slice(0, 300),
    market: M_AREAS.includes(area) ? area : 'open',
    msg: [
      clean(body?.msg, 2500),
      // 추가 항목은 별도 칼럼 없이 메시지 끝에 붙여 저장합니다.
      '[' + ['travel: ' + (M_WHEN.includes(clean(body?.when, 12)) ? clean(body?.when, 12) : '-'), 'face: ' + (M_FACE.includes(clean(body?.face, 12)) ? clean(body?.face, 12) : '-'), 'consult-if-not-selected: ' + (body?.consult ? 'yes' : 'no'), 'messenger: ' + (clean(body?.contact, 120) || '-')].join(' | ') + ']',
    ].filter(Boolean).join('\n').slice(0, 3000),
    lang: clean(body?.lang, 8),
    page: clean(body?.page, 300),
  }
  if (!rec.name || !EMAIL_RE.test(rec.email) || !handle || !body?.agree) return c.json({ ok: false, error: 'invalid' }, 400)

  const db = c.env.DB
  if (!db) return c.json({ ok: false, error: 'storage_unavailable' }, 503)
  const ipCountry = clean(c.req.header('cf-ipcountry'), 4)
  try {
    await ensurePartnerSchema(db)
    await db
      .prepare('INSERT INTO partner_applications (ts,name,email,country,ptype,channel,market,msg,lang,page,ip_country) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
      .bind(new Date().toISOString(), rec.name, rec.email, rec.country, 'model', rec.channel, rec.market, rec.msg, rec.lang, rec.page, ipCountry)
      .run()
  } catch (e) {
    console.error('model insert failed', e)
    return c.json({ ok: false, error: 'storage_failed' }, 500)
  }

  // 휴대폰 푸시: 이름·이메일·계정은 보내지 않고 국가·트랙·팔로워 구간만 보냅니다.
  const topic = c.env.NOTIFY_NTFY_TOPIC
  if (topic) {
    const where = [rec.country || ipCountry, rec.market, M_FOLLOWERS.includes(followers) ? followers : '', rec.lang].filter(Boolean).join(' / ')
    const p = fetch('https://ntfy.sh/' + encodeURIComponent(topic), {
      method: 'POST',
      headers: { Title: 'K-LONGEVITY: new Model Casting application', Tags: 'star', Priority: 'default' },
      body: 'New Model Casting application' + (where ? ' (' + where + ')' : '') + '.',
    }).catch(() => {})
    try { c.executionCtx.waitUntil(p) } catch { await p }
  }
  return c.json({ ok: true })
})

inquiries.get('/admin/partners', async (c) => {
  const db = c.env.DB
  if (!db) return c.json({ ok: false, error: 'storage_unavailable' }, 503)
  await ensurePartnerSchema(db)
  const { results } = await db.prepare('SELECT id,ts,name,email,country,ptype,channel,market,msg,lang,page,ip_country,status FROM partner_applications ORDER BY id DESC LIMIT 2000').all()
  return c.json({ ok: true, items: results })
})
