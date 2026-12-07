// Knowledge base for "Ask PIF": built only from the page's own content (content.js).
import * as C from '../content.js'

const A = { label: 'Request access', href: C.APPLY_URL }
const X = { label: 'DM @MrGentleman93', href: C.X_URL }
const sec = (id, label) => ({ label, section: id })

// Extra search words per FAQ question (index-aligned by question text)
const FAQ_KEYS = {
  'How do I get access to Pass It Forward?': 'join apply application invite code signup sign up register membership become member access approved approval how long 48 hours',
  'What is XP?': 'xp experience points reputation score trust score earn level',
  'How does a Forged Deal work?': 'forged deal deals stake staking work agree terms bonus 25 delivered',
  'What are the deal limits for each tier?': 'tier tiers limit limits max maximum 250 1000 5000 unlimited new member active builder core contributor community pillar',
  "What if someone doesn't deliver?": 'scam scammed deliver failed dispute disputed ghost cheat',
  'What happens if I cancel a deal?': 'cancel cancelling cancellation penalty 25 lose',
  'How does the strike system work?': 'strike strikes ban banned penalty warning three',
  'How do I get my money back?': 'refund refunds money back chargeback stripe usdt bank',
  'Does Pass It Forward hold or process payments?': 'payment payments escrow hold funds money bank processor fees fee',
  'What is NEXAR?': 'nexar ai assistant agent operator bot chatgpt llm pro price cost subscription messages anthropic',
  'Are deals recorded on-chain?': 'icp internet computer blockchain chain onchain crypto web3 verify verified verification dfinity record permanent',
  'How do community funds and member raises work?': 'fund funds community pot raise raises fundraising project funds donate donation',
  'Who is behind Pass It Forward?': 'founder luis miguel who runs running owner team behind created made built started start mrgentleman93',
  'How can my brand partner with Pass It Forward?': 'partner partnership advertise advertising ad ads brand sponsor promote marketing',
}
const FAQ_LINKS = {
  'How do I get access to Pass It Forward?': [A],
  'What is NEXAR?': [sec('nexar', 'See NEXAR')],
  'Are deals recorded on-chain?': [sec('icp', 'See on-chain verification')],
  'How can my brand partner with Pass It Forward?': [X, sec('partner', 'Partner with Us')],
  'How does a Forged Deal work?': [sec('forged', 'The Forged System')],
  'What are the deal limits for each tier?': [sec('xp', 'XP tiers')],
}

export const KB = [
  ...C.faq.map((f) => ({ q: f.q, keys: FAQ_KEYS[f.q] || '', a: f.a, links: FAQ_LINKS[f.q] || [] })),
  { q: 'What is Pass It Forward?', keys: 'what is pif pass it forward about platform overview explain live market opportunity', a: `${C.mission.body[0]} ${C.mission.body[1]}`, links: [sec('mission', 'Our Mission'), A] },
  { q: 'What does NEXAR do next? (roadmap)', keys: 'nexar future roadmap coming autopilot voice files alerts llm upgrade agent full access email calendar', a: `${C.nexar.vision.lede} Coming: ${C.nexar.vision.items.map((i) => i.title).join(', ')}. These are on the roadmap and not live yet. ${C.nexar.vision.rule.body}`, links: [sec('nexar', 'See NEXAR')] },
  { q: 'Is Pass It Forward free?', keys: 'free cost price fees fee pay join membership', a: `${C.forged.lede} NEXAR has a free tier (5 messages a day) and NEXAR Pro is £2.75 a month. Access is invite-only and founder-approved.`, links: [A] },
  { q: 'How much does NEXAR Pro cost?', keys: 'nexar pro price cost pricing how much £2.75 month subscription free tier 5 messages unlimited', a: `NEXAR's free tier allows 5 messages a day. ${C.nexar.pro.name}: ${C.nexar.pro.items.join(', ')}.`, links: [sec('nexar', 'See NEXAR')] },
  { q: 'Where are members from?', keys: 'countries country global worldwide where members community international world globe', a: 'Pass It Forward connects builders across time zones. Member locations and network totals are unavailable in this preview.', links: [sec('community', 'See the globe')] },
  { q: 'How many members are there?', keys: 'size number count total network members people', a: 'The live member count is switched off for this staging preview. You can still explore how the community works.', links: [sec('community', 'See the community')] },
  { q: 'What do members get inside?', keys: 'features inside platform members get live market community hub directory messages leaderboard challenges events stats', a: C.inside.items.map((i) => `${i.title}: ${i.body}`).join(' '), links: [sec('inside', 'Inside the platform')] },
  { q: 'What are the community guidelines?', keys: 'rules guidelines behaviour behavior spam promo', a: C.inside.guidelines.join('. ') + '.', links: [] },
  { q: 'What happens when both say delivered?', keys: 'outcome outcomes delivered both success bonus xp returned', a: C.forged.outcomes.map((o) => `${o.label}: ${o.points.join('; ')}.`).join(' '), links: [sec('forged', 'The Forged System')] },
  { q: 'Why does the Forged system work?', keys: 'why works accountability trust middlemen no contracts lawyers', a: C.forged.why.map((w) => `${w.title}: ${w.body}`).join(' '), links: [] },
  { q: 'How does advertising work?', keys: 'ad submit review go live featured partner placement verified audience', a: C.partner.how.map((h) => `${h.n}. ${h.title}: ${h.body}`).join(' ') + ' ' + C.partner.cta.body, links: [X, sec('partner', 'Partner with Us')] },
  { q: 'What is on the roadmap?', keys: 'roadmap plans next upcoming timeline future', a: `${C.roadmap.title}. ${C.roadmap.body}`, links: [X] },
  { q: 'How do I log in?', keys: 'login log in sign in member account password', a: C.closing.member, links: [{ label: 'Member Login on staging', href: C.LOGIN_URL }] },
  { q: 'How do the weekly challenges work?', keys: 'challenge challenges weekly monday reward earn xp', a: C.inside.items.find((i) => i.title === 'Challenges').body, links: [] },
]

export const SUGGESTED = ['How do I get access?', 'What is XP?', 'How does a Forged Deal work?', 'What is NEXAR?', 'Are deals verified on-chain?', 'How can my brand partner?']

export const FALLBACK = {
  a: "I'm not sure about that one yet. The best next step is to request access, or DM the founder @MrGentleman93 on X and he'll help you directly.",
  links: [A, X],
}
export const GREETING = "Hi! I'm the Pass It Forward assistant. Ask me anything about joining, XP, Forged Deals, NEXAR or partnering."
