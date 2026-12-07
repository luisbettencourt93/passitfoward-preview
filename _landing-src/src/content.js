// All copy below is taken from the live site https://passitfoward.xyz (fetched 6 Dec 2026).
export const SITE = '../'
export const LOGIN_URL = SITE + '#login'
export const APPLY_URL = './apply/'
export const X_URL = 'https://x.com/MrGentleman93'

export const trustBadges = ['XP-Backed Members', 'Reviewed Applications', 'Forged Deal System', 'Global Community']

export const mission = {
  eyebrow: 'Our Mission',
  title: 'A 24/7 live market powered by opportunity, trust, and execution.',
  body: [
    'Pass It Forward brings jobs, skills, deals, networking, and AI-assisted execution into one 24/7 live market.',
    'Every completed deal builds reputation. XP reflects contribution, strengthens trust, and unlocks access to better opportunities, deals, and platform privileges.',
  ],
  cards: [
    { icon: 'shield', title: 'Approved Members', body: 'Applications are reviewed before access is granted. Approved members receive starting XP and build a visible track record through their activity and completed work.' },
    { icon: 'xp', title: 'XP Trust Score', body: 'Your score grows through confirmed deals and meaningful contributions across the platform.' },
    { icon: 'unlock', title: 'Real Opportunities', body: 'As your XP grows, your deal limits increase and your track record can help you access more opportunities.' },
    { icon: 'globe', title: 'Global Network', body: 'Connect with members across a growing global network.' },
  ],
}

export const xp = {
  eyebrow: 'The XP System',
  title: 'Generosity has a score',
  lede: 'Your XP reflects your platform activity and contributions, helping you build your score and unlock new tiers.',
  note: 'Your tier limits both creating AND accepting deals. Stake = 30% of XP (min 10 XP).',
  tiers: [
    { emoji: '🌱', name: 'New Member', range: '0–249 XP', limit: 'Max $250 deals', stake: 'Stake: 30% of XP', body: 'Start here. Max $250 deals. Prove yourself and earn trust.' },
    { emoji: '⚡', name: 'Active Builder', range: '250–749 XP', short: '250+ XP', limit: 'Max $1,000 deals', stake: 'Stake: 30% of XP', body: 'Trusted member. Up to $1,000 deals. Access community posts and raises.' },
    { emoji: '🔥', name: 'Core Contributor', range: '750–1,999 XP', short: '750+ XP', limit: 'Max $5,000 deals', stake: 'Stake: 30% of XP', popular: true, body: 'Power user. Up to $5,000 deals. Unlock premium opportunities and invite codes.' },
    { emoji: '👑', name: 'Community Pillar', range: '2,000+ XP', short: '2,000+ XP', limit: 'Unlimited deals', stake: 'Unlimited stake', body: 'Elite status. Unlimited deals, founding privileges, and more.' },
  ],
}

export const process = {
  eyebrow: 'Simple Process',
  title: 'How the Forged system works',
  lede: 'Three steps to go from stranger to trusted community member.',
  steps: [
    { n: '01', title: 'Get Approved', body: 'Apply for access. Applications are reviewed before access is granted. Approved members receive starting XP and access to the platform.' },
    { n: '02', title: 'Do Deals, Earn XP', body: 'Post opportunities, forge deals, get testimonials. Each confirmed action grows your trust score.' },
    { n: '03', title: 'Unlock Real Value', body: 'Higher XP tiers unlock forged deals, invite codes, premium opportunities, and founding privileges.' },
  ],
}

export const forged = {
  eyebrow: 'The Forged System',
  title: 'Your reputation is your escrow',
  lede: 'The Forged Deal System is what makes Pass It Forward different from other platforms. PIF does not process member-to-member payments or take a transaction fee on those payments. Members can use their own written agreements where appropriate. Two members agree on clear terms, complete the work and put their XP-backed track records on the line.',
  steps: [
    { n: '01', title: 'Agree on Terms', body: 'Both members find each other through the Live Feed or Community. They agree on a deal title, description, amount, and terms — all confirmed publicly on the platform.' },
    { n: '02', title: 'Stake Your XP', body: 'Both sides lock in XP before work begins. This is real skin in the game. Your tier limits how large a deal you can create OR accept. The higher your XP, the bigger the deals you unlock.' },
    { n: '03', title: 'Deliver or Face It', body: 'When the work is done, both parties mark their outcome. Both say delivered? XP bonus. Disagree? It goes to dispute. Cancel mid-deal? You lose 25% of your staked XP.' },
  ],
  outcomesTitle: 'Deal outcomes',
  outcomes: [
    { key: 'delivered', icon: '✅', label: 'Both say "Delivered"', tone: 'good', points: ['Both get staked XP returned', 'Both earn +25 XP bonus', 'Deal recorded on both profiles', 'Trust score increases', 'Unlocks higher deal limits'] },
    { key: 'failed', icon: '❌', label: 'Both say "Failed"', tone: 'neutral', points: ['Mutual failure — both acknowledge it', 'XP returned to both parties', 'No strikes issued', 'Deal recorded as failed', 'Move on, no hard feelings'] },
    { key: 'disputed', icon: '⚖️', label: 'Disagreement → Disputed', tone: 'warn', points: ['One says delivered, other says failed', 'Deal enters "Disputed" status', 'Founder reviews and makes final call', 'Losing party gets strike + XP loss', 'Winning party gets XP returned'] },
    { key: 'cancel', icon: '🚫', label: 'Cancel an Active Deal', tone: 'bad', points: ['Pending deals: cancel free, no penalty', 'Active deals: canceller loses 25% XP', "Other party's XP returned in full", 'No strikes for cancelling', "Use this only if you truly can't deliver"] },
  ],
  strikes: {
    title: 'The Strike System',
    steps: [
      { n: '1', title: 'Warning', body: 'XP penalty' },
      { n: '2', title: 'Serious', body: '1.5x XP penalty' },
      { n: '3', title: 'Banned', body: 'Permanent' },
    ],
    body: "Strikes come from failed deals and lost disputes. They remain part of your platform track record. XP penalties escalate with each strike. Three strikes can result in permanent removal from the platform following review.",
  },
  refunds: {
    title: 'Refunds & Disputes',
    lede: 'Pass It Forward is a reputation platform — not a payment processor. We do not hold, process, or have access to any funds. All payments flow directly between members.',
    items: [
      { q: "What if someone doesn't deliver?", a: 'If you paid but the other person didn\'t deliver, mark the deal as "Failed." If they disagree, the deal enters Disputed status. The founder reviews the evidence and makes the final call. The party at fault receives a strike and loses XP. Three strikes can result in permanent removal following review.' },
      { q: 'How do I get my money back?', a: 'Since payments go directly between members (via Stripe, USDT, or bank transfer), refunds must be arranged directly with the other party. If they refuse, you can dispute the charge through your payment provider (e.g. Stripe or your bank). We will support your case with deal records from the platform.' },
    ],
    disclaimerTitle: 'Important disclaimer',
    disclaimer: 'Pass It Forward does not hold, manage, or have access to any member funds. We are not a bank, escrow service, or payment processor. All financial transactions occur directly between members using their own payment methods. The platform provides reputation tracking, dispute mediation, and accountability — not financial services.',
  },
  whyTitle: 'Why it works',
  why: [
    { title: 'Real Accountability', body: 'When your XP is on the line, you deliver. No ghosting, no excuses, no half-finished work.' },
    { title: 'Lasting Track Record', body: 'Every deal — successful or failed — becomes part of your platform track record. Your history IS your resume.' },
    { title: 'Trust Compounds', body: 'Each successful deal makes the next one easier. Your track record speaks louder than any pitch.' },
    { title: 'Clear Terms', body: 'PIF does not process member-to-member payments or take a transaction fee on those payments. Members can use written agreements where appropriate, with clear terms and XP-backed accountability.' },
  ],
}

export const inside = {
  eyebrow: 'Inside the platform',
  title: 'What members get',
  lede: 'Members can use Member Login on the staging site.',
  items: [
    { title: 'Live Market', body: 'Opportunities, forged deals and a deal board (All, Active, Delivered, Failed) — the most active page on the platform.' },
    { title: 'Community Hub', body: 'Ask for help, share wins, give back — this is where builders connect. Channels: General, Wins, Questions, Resources, Intros.' },
    { title: 'Member Directory', body: 'Find the right people — search by handle, skill, or city.' },
    { title: 'NEXAR', body: 'Your AI operator for chat and a job pipeline — see below.' },
    { title: 'Messages', body: 'Private conversations with other members.' },
    { title: 'Leaderboard', body: "The community's top builders, ranked by activity and impact." },
    { title: 'Challenges', body: 'Complete challenges to earn XP. Resets every Monday. Finish every challenge this week for an extra reward.' },
    { title: 'Events', body: 'Calls, workshops, AMAs, and collabs — happening right now and coming up.' },
    { title: 'Community Funds', body: 'Community Pot (shared community fund), Member Raises (direct member funding) and Project Funds (founder-led initiatives). All money tracked · Stripe powered · Full transparency.' },
    { title: 'My Stats', body: 'Your full history and impact on the community.' },
  ],
  guidelinesTitle: 'Community guidelines',
  guidelines: ['Be real — no fluff, no spam', 'Pass value forward in every post', 'Support members publicly', 'No self-promo without giving first', 'Keep it constructive, always'],
}

export const nexar = {
  eyebrow: 'NEXAR',
  title: 'Your AI operator',
  lede: 'Use NEXAR to move faster, follow up smarter, and turn action into results.',
  // Live today (from passitfoward.xyz)
  points: [
    { title: 'Matched to opportunities', body: 'Complete your profile so NEXAR can match you to opportunities.' },
    { title: 'Pipeline', body: 'Track every application, response, interview and offer. NEXAR reads your pipeline live and helps you move it forward.' },
  ],
  stages: ['Applied', 'Responded', 'Interview', 'Offered', 'Rejected'],
  free: { name: 'Free', items: ['Free tier allows 5 messages/day'] },
  pro: { name: 'NEXAR Pro · £2.75 / month', items: ['Unlimited messages', 'Full execution', 'Long-term memory', 'Pipeline tracker'] },
  disclaimer: 'NEXAR is powered by Anthropic. Responses may contain errors — verify before acting on financial, legal, or contractual advice.',
  // Where NEXAR is going (from the PIF Vision & Master Roadmap and Build Plan). None of this is live yet.
  vision: {
    eyebrow: 'Where NEXAR is going',
    title: ['From assistant to a ', 'full AI agent', ' that works your pipeline with you.'],
    lede: 'NEXAR is growing into a full LLM-powered operator with the context of your whole PIF world: your profile, skills, Proof of Work, deals and pipeline. It finds what fits, explains why, prepares the work and keeps you moving.',
    badge: 'Coming',
    items: [
      { icon: 'brain', title: 'Full LLM upgrade', body: 'A deeper model with your PIF context built in: profile, skills, Proof of Work and deals. Answers about you, not generic advice.' },
      { icon: 'pilot', title: 'NEXAR Autopilot', body: 'Watches your pipeline, spots stalled applications, prepares follow-ups, tracks commitments and gives you one recommended next move.' },
      { icon: 'deal', title: 'Deal prep & negotiation', body: 'Proof-based pitches, proposal drafting, negotiation support and side-by-side opportunity comparison.' },
      { icon: 'bell', title: 'Smart Opportunity Alerts', body: 'A push the moment a strong match lands, with quality thresholds and frequency limits so it never spams you.' },
      { icon: 'mic', title: 'Talk to NEXAR', body: 'Speak to NEXAR and hear it reply. The same approval step as typing.' },
      { icon: 'file', title: 'Files in NEXAR', body: 'Share private files like briefs, CVs and proposals, and NEXAR works through them with you.' },
      { icon: 'pulse', title: 'Command Centre intelligence', body: 'Daily Update, Needs Attention, a persistent watchlist and business insights, all in one view.' },
      { icon: 'link', title: 'Connected email & calendar', body: 'Later: member-controlled connections with narrowly scoped access you can revoke at any time.', later: true },
    ],
    rule: { title: 'One rule, always', body: 'NEXAR never silently sends messages, accepts deals, commits money or makes binding decisions. Nothing happens without your explicit confirmation.' },
    console: [
      { who: 'you', text: 'Find opportunities that fit my skills and draft a reply for the best one.' },
      { who: 'nexar', text: 'Matching the Live Market against your profile, skills and Proof of Work…' },
      { who: 'nexar', text: 'Best fit found. Here is why it suits you, and a draft reply ready for your review.' },
      { who: 'nexar', text: 'Saved to your pipeline. I will remind you to follow up. Nothing is sent until you approve it.' },
    ],
    consoleLabel: 'Concept preview · on the roadmap',
  },
}

// On-chain verification of Forged Deals (ICP). Not live yet: copy matches what has already been announced publicly on X.
export const icp = {
  badge: 'Coming · On the roadmap',
  eyebrow: 'Verified on-chain',
  title: 'Proof, not claims. Deals verified on the Internet Computer.',
  body: [
    'Reputation online is easy to fake. Anyone can claim it. Almost no one can prove it.',
    "We're building a verifiable record of confirmed Forged Deals and the XP they earn, anchored on the Internet Computer (ICP). A record nobody can quietly change, not even us.",
  ],
  steps: [
    { title: 'Deal confirmed', body: 'Both members mark the Forged Deal as delivered on Pass It Forward.' },
    { title: 'Anchored on ICP', body: 'The confirmed deal and the XP it earned are recorded on the Internet Computer.' },
    { title: 'Anyone can verify', body: 'A permanent public record of your track record. Proof, not claims.' },
  ],
  note: 'Not live yet. Pass It Forward still never holds or processes member funds.',
}

export const globe = {
  eyebrow: 'Global Network',
  title: 'Real people building real things',
  lede: 'Connected across time zones. The numbers and the map below are read live from the Pass It Forward platform.',
  hint: 'Drag to spin the globe',
  metricsTitle: 'Global Network Metrics',
}

export const about = {
  // Source: the PIF preview site (luisbettencourt93.github.io/passitfoward-preview), About Us tab. Copied as written.
  eyebrow: 'About Us',
  title: ['Built by a builder,', 'for builders.'],
  lede: 'Pass It Forward is a global opportunity platform where people can find work, create deals, earn from their skills, build trusted connections and move towards greater financial independence.',
  founder: { name: 'Luis Miguel', role: 'Founder, Pass It Forward', handle: '@MrGentleman93' },
  storyTitle: 'Why I built Pass It Forward',
  story: [
    { t: 'Pass It Forward was built on a simple belief:' },
    { t: 'Opportunity should not depend on where you live, who you know, or whether someone has already opened a door for you.', strong: true },
    { t: 'Across the world, there are capable people with valuable skills, strong ideas and the determination to build a better future. Yet many remain overlooked because they lack visibility, trusted connections or access to the right opportunities.' },
    { t: 'I wanted to build a platform that could help change that.', strong: true },
    { t: 'A place where people can present their skills, prove what they can do, discover work, offer services, form partnerships and connect with opportunities beyond their immediate location.' },
    { t: 'A place where people can turn their ability into real income, create new ways to earn and build greater financial independence through the value they provide.' },
    { t: 'Pass It Forward brings profiles, Proof of Work, the Live Market and Forged Deals into one global platform, creating a clearer path from being discovered to building trust, working together and achieving real progress.' },
    { t: 'It does not promise success.' },
    { t: 'It creates access.', strong: true },
    { t: 'Access to more people.' },
    { t: 'Access to more opportunities.' },
    { t: 'Access to more ways to earn, build and move forward.' },
    { t: 'And when one person progresses, they can create an opportunity for someone else.' },
    { t: 'That is the purpose of Pass It Forward:' },
    { t: 'To give people everywhere a fairer chance to be seen, trusted, earn from their skills and connect with real opportunity.', strong: true },
  ],
  stand: {
    title: 'What we stand for',
    items: [
      { title: 'Real people, clearer signals', body: 'Profiles, activity and Proof of Work help members make better-informed decisions about who they connect and work with.' },
      { title: 'Reputation is earned', body: 'XP, completed work and meaningful contributions help members build a visible track record over time.' },
      { title: 'Accountability built in', body: 'Forged Deals and Deal Rooms provide structure for agreeing work, sharing progress and recording outcomes.' },
      { title: 'Value flows forward', body: 'When members grow, share opportunities and support others, the entire network becomes more valuable.' },
    ],
  },
  quote: { text: "This isn't just another community — it's the future of how builders work together.", name: '@MrGentleman93', role: 'Founder · Pass It Forward' },
  ready: { title: 'Ready to join?', body: "Applications are reviewed before access is granted. If you're serious about building, we want you here." },
}

export const whatWere = {
  eyebrow: 'Our Story',
  title: "What we're about",
  lede: 'How builders work together on Pass It Forward.',
  points: [
    { title: 'Trust is earned', body: 'Every member is approved before access is granted. Every deal is staked. Your reputation follows you across the platform.' },
    { title: 'Action over talk', body: 'No networking fluff. Real deals, real XP, real accountability. Deliver or face consequences.' },
    { title: 'Built on X', body: 'X is our heartbeat. Members connect, recruit, and grow through X — the platform is the engine, X is the stage.' },
  ],
}

export const partner = {
  eyebrow: 'Partner with Us',
  title: 'Put your brand in front of real builders',
  lede: 'A curated, invite-only network of builders, founders and operators — designed for people looking to build, collaborate and act. Your ad reaches an audience built around doing.',
  cards: [
    { title: 'Curated Audience', body: 'Every member joins by invitation and builds a visible track record through activity, XP and Proof of Work. These are people looking to build, collaborate and act.' },
    { title: 'Premium Attention', body: "Your ad isn't buried in a feed of thousands. It's featured prominently within the Live Market." },
    { title: 'Direct Conversions', body: "Members here are actively looking for tools, services, and partners. Your ad reaches people at the moment they're ready to make decisions — not just browsing." },
  ],
  facts: [
    { big: 'Invite-only', label: 'Member access' },
    { big: '1', label: 'Featured slot at a time' },
    { big: '24/7', label: 'Featured placement' },
    { big: 'Direct', label: 'Link to your site' },
  ],
  howTitle: 'How it works',
  how: [
    { n: '1', title: 'Submit your ad', body: 'Fill out a simple form with your brand, link, and what you\'re promoting. Choose your package.' },
    { n: '2', title: 'Review before launch', body: 'Every advertisement is reviewed before it goes live. We prioritise brands, products and services that can provide clear value to members.' },
    { n: '3', title: 'Go live', body: 'Your ad appears on the Live Market and Featured Partner page. Members see it every time they check opportunities.' },
  ],
  cta: { title: 'Interested in advertising?', body: 'Reach out on X or join the platform to submit your ad directly. Limited spots to keep quality high.' },
}

export const roadmap = {
  eyebrow: 'Roadmap',
  title: 'Coming soon',
  body: "We're mapping out the next chapter. Follow @MrGentleman93 on X to hear it first.",
}

export const faq = [
  { q: 'How do I get access to Pass It Forward?', a: "Pass It Forward is invite-only and founder-approved. We are intentionally small and selective. If accepted, you'll receive your private invite code by X DM. To apply, use the staging application form (full name, X handle, and your skills and what you bring to the community)." },
  { q: 'What is XP?', a: 'Your XP is your reputation. Every verified action grows your score and unlocks new tiers. XP reflects contribution, strengthens trust, and unlocks access to better opportunities, deals, and platform privileges.' },
  { q: 'How does a Forged Deal work?', a: 'Two members agree on a deal title, description, amount, and terms — confirmed publicly on the platform. Both sides lock in XP before work begins. When the work is done, both parties mark their outcome. Both say delivered? Both get their staked XP back plus a +25 XP bonus.' },
  { q: 'What are the deal limits for each tier?', a: 'New Member (0–249 XP): max $250 deals. Active Builder (250–749 XP): max $1,000 deals. Core Contributor (750–1,999 XP): max $5,000 deals. Community Pillar (2,000+ XP): unlimited deals and unlimited stake. Your tier limits both creating AND accepting deals. Stake = 30% of XP (min 10 XP).' },
  { q: "What if someone doesn't deliver?", a: 'If you paid but the other person didn\'t deliver, mark the deal as "Failed." If they disagree, the deal enters Disputed status. The founder reviews the evidence and makes the final call. The party at fault receives a strike and loses XP. Three strikes can result in permanent removal following review.' },
  { q: 'What happens if I cancel a deal?', a: "Pending deals: cancel free, no penalty. Active deals: the canceller loses 25% of their staked XP, and the other party's XP is returned in full. There are no strikes for cancelling — use it only if you truly can't deliver." },
  { q: 'How does the strike system work?', a: "Strikes come from failed deals and lost disputes. Strike 1 is a warning with an XP penalty, strike 2 is serious with a 1.5x XP penalty, and strike 3 can result in permanent removal following review. Strikes remain part of your platform track record." },
  { q: 'How do I get my money back?', a: 'Since payments go directly between members (via Stripe, USDT, or bank transfer), refunds must be arranged directly with the other party. If they refuse, you can dispute the charge through your payment provider (e.g. Stripe or your bank). We will support your case with deal records from the platform.' },
  { q: 'Does Pass It Forward hold or process payments?', a: 'No. Pass It Forward does not hold, manage, or have access to any member funds. We are not a bank, escrow service, or payment processor. All financial transactions occur directly between members using their own payment methods. The platform provides reputation tracking, dispute mediation, and accountability — not financial services.' },
  { q: 'What is NEXAR?', a: 'NEXAR is the AI operator inside Pass It Forward. Use NEXAR to move faster, follow up smarter, and turn action into results. The free tier allows 5 messages/day; NEXAR Pro (£2.75 / month) adds unlimited messages, full execution, and long-term memory, plus a pipeline to track every application, response, interview and offer. NEXAR is powered by Anthropic. Responses may contain errors — verify before acting on financial, legal, or contractual advice.' },
  { q: 'Are deals recorded on-chain?', a: "Not yet — it's on the roadmap. We're building a verifiable record of confirmed Forged Deals and the XP they earn, anchored on the Internet Computer (ICP). A record nobody can quietly change, not even us." },
  { q: 'How do community funds and member raises work?', a: "The Community Pot is a shared community fund, and Project Funds are founder-led initiatives. Member Raises are different: members list their own fundraises with their own Stripe link. Money goes directly to them — Pass It Forward never touches it. All payments go through Stripe, and we never store card details." },
  { q: 'Who is behind Pass It Forward?', a: "Pass It Forward was founded by Luis Miguel (@MrGentleman93 on X). It is a global opportunity platform where people can find work, create deals, earn from their skills and build trusted connections." },
  { q: 'How can my brand partner with Pass It Forward?', a: 'Reach out on X (DM @MrGentleman93) or join the platform to submit your ad directly. Every ad is personally reviewed, and only brands that genuinely help builders are accepted. Limited spots to keep quality high.' },
]

export const closing = {
  title: ['Ready to ', 'build', ' something real?'],
  body: "We are intentionally small and selective. If accepted, you'll receive your private invite code by X DM.",
  note: 'Invite-only · Applications reviewed · Built for meaningful participation',
  member: 'Already a member? Open Member Login to sign in to PIF staging.',
}

export const footer = {
  blurb: 'A community-driven platform built for long-term vision. Powered by builders, for builders.',
  legal: '© 2026 Pass It Forward. All rights reserved.',
  founded: 'Founded by Luis Miguel',
}
