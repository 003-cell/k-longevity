// public/index.html 안의 홈 번역 사전(const T = {...})을 src/i18n/home.json 으로 추출합니다.
// 서버가 언어별 홈(/ko, /ja ...)을 글자까지 채워서 내려주기 위해 사용합니다. `npm run build` 가 자동 실행합니다.
import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8')
const start = html.indexOf('const T = {')
if (start < 0) throw new Error('const T not found in public/index.html')
let i = html.indexOf('{', start), depth = 0, q = null, end = -1
for (; i < html.length; i++) {
  const ch = html[i]
  if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue }
  if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue }
  if (ch === '{') depth++
  else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break } }
}
if (end < 0) throw new Error('unbalanced T object')
const T = new Function('return ' + html.slice(html.indexOf('{', start), end))()
writeFileSync(new URL('../src/i18n/home.json', import.meta.url), JSON.stringify(T, null, 0) + '\n')
console.log('home i18n:', Object.keys(T).map((l) => l + '=' + Object.keys(T[l]).length).join(' '))
