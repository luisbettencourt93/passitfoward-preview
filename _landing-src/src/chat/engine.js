// "Ask PIF" answer engine. Free and local: keyword + fuzzy matching over the page's own content.
import { KB, FALLBACK } from './kb.js'

const STOP = new Set('a an the is are am was were be been do does did i me my we you your it its of to in on for and or but with at by as how what why who when which can could should would will there this that these those please tell about any some get got have has pif pass forward thing things'.split(' '))
const SYN = {
  join: 'access', apply: 'access', signup: 'access', register: 'access', invite: 'access', membership: 'access',
  price: 'cost', pricing: 'cost', much: 'cost', expensive: 'cost', fee: 'cost', fees: 'cost',
  blockchain: 'icp', onchain: 'icp', crypto: 'icp', web3: 'icp', chain: 'icp', dfinity: 'icp',
  ai: 'nexar', bot: 'nexar', assistant: 'nexar', agent: 'nexar', llm: 'nexar', gpt: 'nexar', chatgpt: 'nexar',
  ad: 'advertise', ads: 'advertise', advert: 'advertise', advertising: 'advertise', sponsor: 'partner', brand: 'partner',
  scam: 'dispute', scammed: 'dispute', ghosted: 'dispute', refund: 'refund', refunds: 'refund',
  points: 'xp', reputation: 'xp', score: 'xp', founder: 'founder', owner: 'founder', creator: 'founder',
  country: 'countries', worldwide: 'global', international: 'global',
}
const stem = (w) => w.replace(/(ing|ed|es|s)$/,'').replace(/(.)\1$/, '$1')
export function tokens(text) {
  return (text.toLowerCase().replace(/on-chain/g, 'onchain').replace(/sign up/g, 'signup').replace(/[^a-z0-9£$.\s]/g, ' ').split(/\s+/))
    .map((w) => w.replace(/^\.+|\.+$/g, '')).filter((w) => w && !STOP.has(w)).map((w) => SYN[w] || w).map(stem)
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return d[a.length][b.length]
}
const INDEX = KB.map((e) => ({ e, head: new Set(tokens(`${e.q} ${e.keys}`)), body: new Set(tokens(e.a)) }))
function hit(t, set) {
  if (set.has(t)) return 1
  if (t.length >= 4) for (const s of set) { const tol = t.length >= 7 ? 2 : 1; if (s.length >= 4 && lev(t, s) <= tol) return 0.7 }
  return 0
}
export function localAnswer(question) {
  const q = question.trim()
  if (/^(hi|hey|hello|yo|sup|hiya|good (morning|evening|afternoon))\b/i.test(q) && q.split(/\s+/).length <= 3)
    return { text: 'Hey! Ask me about joining, XP, Forged Deals, NEXAR, on-chain verification or partnering.', links: [] }
  if (/^(thanks|thank you|cheers|ty)\b/i.test(q)) return { text: 'Anytime. When you are ready, request access and pass it forward.', links: [] }
  const qt = [...new Set(tokens(q))]
  if (!qt.length) return { text: FALLBACK.a, links: FALLBACK.links, fallback: true }
  let best = null, bestS = 0
  for (const it of INDEX) {
    let s = 0
    for (const t of qt) s += Math.max(hit(t, it.head) * 2, hit(t, it.body) * 0.6)
    s = s / Math.sqrt(qt.length)
    if (s > bestS) { bestS = s; best = it.e }
  }
  if (!best || bestS < 1.15) return { text: FALLBACK.a, links: FALLBACK.links, fallback: true }
  return { text: best.a, links: best.links, source: best.q }
}
