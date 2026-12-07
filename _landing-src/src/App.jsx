import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import * as C from './content.js'
import { loadNetwork, fmtPlus, acrossCountries, globeLede } from './network.js'

const Scene = lazy(() => import('./Scene.jsx'))
const Globe = lazy(() => import('./Globe.jsx'))
import Chat from './Chat.jsx'

const NAV = [
  ['mission', 'Mission'],
  ['xp', 'XP System'],
  ['how', 'How It Works'],
  ['nexar', 'NEXAR'],
  ['about', 'About'],
  ['faq', 'FAQ'],
]

// A lost or unavailable WebGL context must only affect the illustration.
class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function Logo() {
  return (
    <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8h15M15 4l4 4-4 4" />
      <path d="M20 16H5M9 12l-4 4 4 4" />
    </svg>
  )
}

function Icon({ name }) {
  const p = {
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    xp: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
    unlock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 7.5-2" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>,
    brain: <><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z" /><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" /></>,
    pilot: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.5" /><path d="M12 3v6.5M4.5 16.5l5.4-3M19.5 16.5l-5.4-3" /></>,
    deal: <><path d="M3 11l4-4 5 3 5-3 4 4-9 8z" /><path d="M8 13l3 3M11 11l3 3" /></>,
    bell: <><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z" /><path d="M10 21h4" /></>,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
    file: <><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M9 13h6M9 17h4" /></>,
    pulse: <path d="M3 12h4l2-6 4 12 2-6h6" />,
    link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    chart: <path d="M3 17l6-6 4 4 8-9M15 6h6v6" />,
    brief: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3M3 13h18" /></>,
    chain: <><rect x="3" y="8" width="8" height="8" rx="2" /><rect x="13" y="8" width="8" height="8" rx="2" /><path d="M11 12h2" /></>,
  }[name]
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
}

// Reveal-on-scroll
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

// Highlight the nav link of the section in view
function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const ids = NAV.map(([id]) => id)
    const onScroll = () => {
      let cur = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return active
}

function SectionHead({ eyebrow, title, lede, center }) {
  return (
    <div className={`section-head reveal ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
  )
}

// Accessible tabs: arrow keys move between tabs
function Tabs({ id, tabs, render, label }) {
  const [i, setI] = useState(0)
  const refs = useRef([])
  const onKey = (e) => {
    let n = i
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = tabs.length - 1
    else return
    e.preventDefault(); setI(n); refs.current[n]?.focus()
  }
  return (
    <div className="tabs">
      <div className="tablist" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, k) => (
          <button key={t.key} ref={(el) => (refs.current[k] = el)} role="tab" id={`${id}-tab-${k}`} aria-selected={i === k} aria-controls={`${id}-panel`} tabIndex={i === k ? 0 : -1}
            className={`tab ${i === k ? 'on' : ''} ${t.tone || ''}`} onClick={() => setI(k)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="tabpanel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${i}`} key={i}>
        {render(tabs[i], i)}
      </div>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq-list">
      {C.faq.map((f, k) => (
        <div key={f.q} className="reveal">
        <div className={`faq-item ${open === k ? 'open' : ''}`}>
          <h3>
            <button aria-expanded={open === k} aria-controls={`faq-a-${k}`} id={`faq-q-${k}`} onClick={() => setOpen(open === k ? -1 : k)}>
              <span>{f.q}</span><span className="chev" aria-hidden="true" />
            </button>
          </h3>
          <div className="faq-a" id={`faq-a-${k}`} role="region" aria-labelledby={`faq-q-${k}`} hidden={open !== k}><p>{f.a}</p></div>
        </div>
        </div>
      ))}
    </div>
  )
}

function Metrics({ live, title }) {
  const d = live.data, st = live.status
  const cards = [
    { k: 'members', icon: 'user', color: '#2dd4a0', v: d?.members, label: 'Members' },
    { k: 'deals', icon: 'deal', color: '#f97316', v: d?.deals, label: 'Deals Forged' },
    { k: 'xp', icon: 'chart', color: '#60a5fa', v: d?.xp, label: 'XP Earned' },
    { k: 'opps', icon: 'brief', color: '#f97316', v: d?.opps, label: 'Live Opportunities' },
  ]
  return (
    <div className="metrics reveal" aria-busy={st === 'loading'}>
      <div className="metrics-head"><i /><span>{title}</span><i /></div>
      <div className="metrics-grid" role="list">
        {cards.map((c) => (
          <div role="listitem" key={c.k} className={`metric ${st}`} style={{ '--mc': c.color }}>
            <span className="m-ico"><Icon name={c.icon} /></span>
            <div>
              <b className="m-val">{st === 'loading' ? <span className="m-skel" aria-label="Loading" /> : fmtPlus(c.v)}</b>
              <span className="m-label">{c.label}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="metrics-note" role="status">
        {st === 'loading' && 'Loading live numbers…'}
        {st === 'error' && 'Live numbers are unavailable right now. Please check back in a moment.'}
        {st === 'ready' && <><span className="live-dot" /> Live from the Pass It Forward platform</>}
      </p>
    </div>
  )
}

function GlobeCaption({ live }) {
  const d = live.data
  if (live.status === 'loading') return <p className="fine" role="status">Loading live member locations…</p>
  if (live.status === 'error' || !d) return <p className="fine" role="status">Live member locations are unavailable right now.</p>
  const located = d.places.reduce((s, p) => s + p.c, 0)
  return (
    <div className="globe-places">
      <p className="fine" role="status">{located} member{located === 1 ? '' : 's'} shared a city · {d.places.length} cit{d.places.length === 1 ? 'y' : 'ies'} · {d.countries} countr{d.countries === 1 ? 'y' : 'ies'} on the map</p>
      <ul>{d.places.map((p) => <li key={p.city}>{p.city} <b>{p.c}</b></li>)}</ul>
    </div>
  )
}

// Animated concept of NEXAR working a request (illustrative, roadmap)
function AgentConsole({ lines, label }) {
  const ref = useRef()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(lines.length); return }
    let t, started = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true
        const step = (k) => { setN(k); if (k < lines.length) t = setTimeout(() => step(k + 1), k === 0 ? 400 : 1300); else t = setTimeout(() => step(0), 5200) }
        step(0)
      }
    }, { threshold: 0.35 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [lines.length])
  return (
    <div className="nx-console reveal" ref={ref} aria-label={`NEXAR concept preview: ${lines.map((l) => l.text).join(' ')}`} role="img">
      <div className="nx-bar"><i /><i /><i /><span>NEXAR</span><em>{label}</em></div>
      <div className="nx-body">
        {lines.slice(0, n).map((l, i) => (
          <p key={i} className={`nx-line ${l.who}`}>{l.who === 'you' ? <b>›</b> : <span className="nx-spark" aria-hidden="true" />}{l.text}</p>
        ))}
        {n < lines.length && <p className="nx-line cursor"><span className="nx-caret" /></p>}
      </div>
    </div>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [live, setLive] = useState({ status: 'loading', data: null })
  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 10000)
    loadNetwork(controller.signal).then((data) => {
      if (active) setLive({ status: 'ready', data })
    }).catch(() => {
      if (active) setLive({ status: 'error', data: null })
    }).finally(() => clearTimeout(timeout))
    return () => { active = false; clearTimeout(timeout); controller.abort() }
  }, [])
  const active = useActiveSection()
  useReveal()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const go = (id) => (e) => {
    e.preventDefault(); setMenu(false)
    document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    history.replaceState(null, '', `#${id}`)
  }

  const { mission, xp, process: proc, forged, inside, nexar, about, whatWere, partner, roadmap, closing, footer, icp, globe } = C
  const V = nexar.vision

  return (
    <>
      <a className="skip" href="#main" onClick={go('main')}>Skip to content</a>

      <header className={`nav ${scrolled ? 'solid' : ''}`}>
        <a href="#home" className="brand" onClick={go('home')} aria-label="Pass It Forward — home"><Logo /><span>Pass It Forward</span></a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? 'cur' : ''} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="nav-right">
          <button className={`burger ${menu ? 'open' : ''}`} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
          <a href={C.LOGIN_URL} className="nav-login">Login</a>
        </div>
        <nav id="mobile-menu" className={`menu ${menu ? 'show' : ''}`} aria-label="Mobile" hidden={false} inert={!menu ? true : undefined}>
          <a href="#home" onClick={go('home')}>Home</a>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>)}
          <a href={C.APPLY_URL} className="menu-cta">Request access →</a>
          <a href={C.LOGIN_URL}>Login</a>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero" aria-label="Pass It Forward">
          <div className="canvas-wrap" aria-hidden="true">
            <SceneBoundary fallback={null}><Suspense fallback={null}><Scene /></Suspense></SceneBoundary>
          </div>
          <div className="hero-copy">
            <div className="badge"><span className="live-dot" />STAGING PREVIEW</div>
            <h1>
              <span>Find <em className="c-green">work.</em></span>
              <span>Build <em className="c-orange">trust.</em></span>
              <span>Execute <em className="c-blue">faster.</em></span>
            </h1>
            <p className="sub">
              A 24/7 opportunity market where people find work, create deals, build reputation, and use NEXAR to move faster, follow up smarter, and turn action into results.
            </p>
            <div className="actions">
              <a className="btn primary" href={C.APPLY_URL}>Request access <span className="arr">→</span></a>
              <a className="btn ghost" href="#how" onClick={go('how')}>How It Works
                <span className="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7.5v9l7-4.5z" fill="currentColor" /></svg></span>
              </a>
            </div>
          </div>
          <a className="scroll-hint" href="#mission" onClick={go('mission')} aria-label="Scroll to the next section"><span /></a>
        </section>

        <div className="trust-strip" role="list" aria-label="What Pass It Forward stands on">
          {C.trustBadges.map((t) => <span role="listitem" key={t}><i aria-hidden="true" />{t}</span>)}
        </div>

        <section id="mission" className="sec">
          <div className="wrap split">
            <div className="reveal">
              <p className="eyebrow">{mission.eyebrow}</p>
              <h2>{mission.title}</h2>
              {mission.body.map((b) => <p className="lede" key={b}>{b}</p>)}
              <a className="btn ghost sm" href="#about" onClick={go('about')}>Read the Manifesto <span aria-hidden="true">›</span></a>
            </div>
            <div className="cards2">
              {mission.cards.map((c, i) => (
                <article key={c.title} className="card reveal" style={{ '--d': `${i * 80}ms` }}>
                  <span className="ico"><Icon name={c.icon} /></span>
                  <h3>{c.title}</h3>
                  <p>{c.icon === 'globe' ? acrossCountries(live) : c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="community" className="sec globe-sec">
          <div className="wrap">
            <div className="split globe-split">
              <div className="reveal">
                <p className="eyebrow">{globe.eyebrow}</p>
                <h2>{globe.title}</h2>
                <p className="lede">{globeLede(globe.lede, live)}</p>
                <ul className="globe-keys">
                  <li><i className="k-dot" aria-hidden="true" />Member cities</li>
                  <li><i className="k-arc" aria-hidden="true" />Links to the busiest city</li>
                </ul>
                <GlobeCaption live={live} />
              </div>
              <div className="globe-stage reveal">
                <SceneBoundary fallback={<img className="globe-map" src={import.meta.env.BASE_URL + 'textures/earth_atmos_2048.jpg'} alt="Map of the world" />}>
                  <Suspense fallback={<div className="globe-canvas" />}><Globe places={live.data?.places} /></Suspense>
                  <p className="globe-hint" aria-hidden="true"><span>⟲</span> {globe.hint}</p>
                </SceneBoundary>
              </div>
            </div>
            <Metrics live={live} title={globe.metricsTitle} />
          </div>
        </section>

        <section id="xp" className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow={xp.eyebrow} title={xp.title} lede={xp.lede} center />
            <ol className="tiers">
              {xp.tiers.map((t, i) => (
                <li key={t.name} className={`tier reveal ${t.popular ? 'pop' : ''}`} style={{ '--d': `${i * 80}ms`, '--lvl': i }} tabIndex={0}>
                  {t.popular && <span className="pop-tag">Popular</span>}
                  <span className="emoji" aria-hidden="true">{t.emoji}</span>
                  <h3>{t.name}</h3>
                  <p className="range">{t.range}</p>
                  <p className="body">{t.body}</p>
                  <ul><li>{t.limit}</li><li>{t.stake}</li></ul>
                  <span className="bar" aria-hidden="true"><i /></span>
                </li>
              ))}
            </ol>
            <p className="note reveal">{xp.note}</p>
          </div>
        </section>

        <section id="how" className="sec">
          <div className="wrap">
            <SectionHead eyebrow={proc.eyebrow} title={proc.title} lede={proc.lede} center />
            <Tabs id="proc" label="How the Forged system works" tabs={proc.steps.map((s) => ({ key: s.n, label: <><b>{s.n}</b>{s.title}</>, ...s }))}
              render={(s) => (<div className="step-panel"><span className="big-n" aria-hidden="true">{s.n}</span><h3>{s.title}</h3><p>{s.body}</p></div>)} />
          </div>
        </section>

        <section id="forged" className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow={forged.eyebrow} title={forged.title} lede={forged.lede} center />
            <ol className="forge-steps">
              {forged.steps.map((s, i) => (
                <li key={s.n} className="card reveal" style={{ '--d': `${i * 90}ms` }}>
                  <span className="num">{s.n}</span><h3>{s.title}</h3><p>{s.body}</p>
                  {i < forged.steps.length - 1 && <span className="arrow" aria-hidden="true">→</span>}
                </li>
              ))}
            </ol>

            <div className="outcomes reveal">
              <h3 className="sub-h">{forged.outcomesTitle}</h3>
              <Tabs id="out" label="Deal outcomes" tabs={forged.outcomes.map((o) => ({ key: o.key, tone: o.tone, label: <><span aria-hidden="true">{o.icon}</span> {o.label}</>, ...o }))}
                render={(o) => (<ul className={`points ${o.tone}`}>{o.points.map((p) => <li key={p}>{p}</li>)}</ul>)} />
            </div>

            <div className="two reveal">
              <div className="card strikes">
                <h3 className="sub-h">{forged.strikes.title}</h3>
                <ol className="strike-row">
                  {forged.strikes.steps.map((s) => <li key={s.n} className={`s${s.n}`}><b>{s.n}</b><span>{s.title}</span><small>{s.body}</small></li>)}
                </ol>
                <p>{forged.strikes.body}</p>
              </div>
              <div className="card refunds">
                <h3 className="sub-h">{forged.refunds.title}</h3>
                <p>{forged.refunds.lede}</p>
                {forged.refunds.items.map((it) => (<div key={it.q} className="mini"><h4>{it.q}</h4><p>{it.a}</p></div>))}
                <div className="disclaimer" role="note"><h4>{forged.refunds.disclaimerTitle}</h4><p>{forged.refunds.disclaimer}</p></div>
              </div>
            </div>

            <div id="icp" className="icp reveal">
              <div className="icp-copy">
                <span className="soon">{icp.badge}</span>
                <p className="eyebrow">{icp.eyebrow}</p>
                <h3>{icp.title}</h3>
                {icp.body.map((b) => <p key={b}>{b}</p>)}
                <p className="fine">{icp.note}</p>
              </div>
              <ol className="icp-flow">
                {icp.steps.map((s, i) => (
                  <li key={s.title} style={{ '--i': i }}>
                    <span className="blk" aria-hidden="true"><Icon name={i === 1 ? 'chain' : i === 2 ? 'shield' : 'deal'} /></span>
                    <div><h4>{s.title}</h4><p>{s.body}</p></div>
                  </li>
                ))}
              </ol>
            </div>

            <h3 className="sub-h center reveal">{forged.whyTitle}</h3>
            <div className="cards4">
              {forged.why.map((w, i) => (<article key={w.title} className="card reveal" style={{ '--d': `${i * 70}ms` }}><h3>{w.title}</h3><p>{w.body}</p></article>))}
            </div>
          </div>
        </section>

        <section id="inside" className="sec">
          <div className="wrap">
            <SectionHead eyebrow={inside.eyebrow} title={inside.title} lede={inside.lede} center />
            <div className="inside-grid">
              {inside.items.map((it, i) => (<article key={it.title} className="card reveal" style={{ '--d': `${(i % 4) * 60}ms` }}><h3>{it.title}</h3><p>{it.body}</p></article>))}
            </div>
            <div className="guidelines reveal">
              <h3 className="sub-h">{inside.guidelinesTitle}</h3>
              <ul>{inside.guidelines.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="nexar" className="sec alt">
          <div className="wrap split">
            <div className="reveal">
              <p className="eyebrow">{nexar.eyebrow}</p>
              <h2>{nexar.title}</h2>
              <p className="lede">{nexar.lede}</p>
              {nexar.points.map((p) => (<div key={p.title} className="mini"><h4>{p.title}</h4><p>{p.body}</p></div>))}
              <p className="fine">{nexar.disclaimer}</p>
            </div>
            <div className="nexar-card reveal">
              <p className="mono">PIPELINE</p>
              <ul className="stages">{nexar.stages.map((s, i) => <li key={s} style={{ '--i': i }}><i aria-hidden="true" />{s}</li>)}</ul>
              <div className="plans">
                <div className="plan"><h4>{nexar.free.name}</h4><ul>{nexar.free.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div className="plan pro"><h4>{nexar.pro.name}</h4><ul>{nexar.pro.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <p className="live-tag"><span className="live-dot" />Available in Pass It Forward</p>
            </div>
          </div>

          <div className="wrap nexar-vision">
            <div className="section-head center reveal">
              <p className="eyebrow">{V.eyebrow} <span className="soon">{V.badge}</span></p>
              <h2>{V.title[0]}<span className="c-green">{V.title[1]}</span>{V.title[2]}</h2>
              <p className="lede">{V.lede}</p>
            </div>
            <div className="nx-grid">
              <AgentConsole lines={V.console} label={V.consoleLabel} />
              <div className="nx-caps">
                {V.items.map((it, i) => (
                  <article key={it.title} className="nx-cap reveal" style={{ '--d': `${(i % 4) * 70}ms` }}>
                    <span className="ico"><Icon name={it.icon} /></span>
                    <div><h3>{it.title} <span className={`soon ${it.later ? 'later' : ''}`}>{it.later ? 'Later' : 'Coming'}</span></h3><p>{it.body}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="nx-rule reveal" role="note"><Icon name="shield" /><div><h4>{V.rule.title}</h4><p>{V.rule.body}</p></div></div>
          </div>
        </section>

        <section id="about" className="sec">
          <div className="wrap">
            <div className="section-head center reveal">
              <p className="eyebrow">{about.eyebrow}</p>
              <h2>{about.title[0]}<br />{about.title[1]}</h2>
              <p className="lede">{about.lede}</p>
            </div>
            <div className="story-grid">
              <aside className="founder card reveal">
                <span className="avatar" aria-hidden="true">LM</span>
                <h3>{about.founder.name}</h3>
                <p>{about.founder.role}</p>
                <a href={C.X_URL} target="_blank" rel="noopener noreferrer" className="btn ghost sm">{about.founder.handle}</a>
              </aside>
              <div className="story reveal">
                <h3 className="sub-h">{about.storyTitle}</h3>
                {about.story.map((p, i) => <p key={i} className={p.strong ? 'strong' : ''}>{p.t}</p>)}
              </div>
            </div>

            <h3 className="sub-h center reveal">{about.stand.title}</h3>
            <div className="cards4">
              {about.stand.items.map((s, i) => (
                <article key={s.title} className="card reveal" style={{ '--d': `${i * 70}ms` }}>
                  <span className="check" aria-hidden="true">✓</span><h3>{s.title}</h3><p>{s.body}</p>
                </article>
              ))}
            </div>

            <figure className="quote reveal">
              <blockquote>“{about.quote.text}”</blockquote>
              <figcaption><span className="avatar sm" aria-hidden="true">MG</span><span><b>{about.quote.name}</b><br />{about.quote.role}</span></figcaption>
            </figure>

            <div className="whatwere">
              <SectionHead eyebrow={whatWere.eyebrow} title={whatWere.title} lede={whatWere.lede} center />
              <div className="video reveal">
                <video aria-label="Pass It Forward founder introduction" controls playsInline preload="none"
                  poster={import.meta.env.BASE_URL + '../media/founder-intro.jpg'}
                  src={import.meta.env.BASE_URL + '../media/founder-intro.mp4'} />
              </div>
              <div className="cards3">
                {whatWere.points.map((p, i) => (<article key={p.title} className="card reveal" style={{ '--d': `${i * 80}ms` }}><h3>{p.title}</h3><p>{p.body}</p></article>))}
              </div>
            </div>
          </div>
        </section>

        <section id="partner" className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow={partner.eyebrow} title={partner.title} lede={partner.lede} center />
            <div className="cards3">
              {partner.cards.map((c, i) => (<article key={c.title} className="card reveal" style={{ '--d': `${i * 80}ms` }}><h3>{c.title}</h3><p>{c.body}</p></article>))}
            </div>
            <dl className="facts reveal">
              {partner.facts.map((f) => (<div key={f.label}><dt>{f.big}</dt><dd>{f.label}</dd></div>))}
            </dl>
            <h3 className="sub-h center reveal">{partner.howTitle}</h3>
            <ol className="forge-steps three">
              {partner.how.map((s, i) => (<li key={s.n} className="card reveal" style={{ '--d': `${i * 80}ms` }}><span className="num">{s.n}</span><h3>{s.title}</h3><p>{s.body}</p></li>))}
            </ol>
            <div className="cta-inline reveal">
              <div><h3>{partner.cta.title}</h3><p>{partner.cta.body}</p></div>
              <a className="btn ghost" href={C.X_URL} target="_blank" rel="noopener noreferrer">DM @MrGentleman93</a>
            </div>
          </div>
        </section>

        <section id="roadmap" className="sec roadmap-soon">
          <div className="wrap narrow">
            <div className="soon-card reveal">
              <p className="eyebrow">{roadmap.eyebrow}</p>
              <h2>{roadmap.title}</h2>
              <p className="lede">{roadmap.body}</p>
              <a className="btn ghost sm" href={C.X_URL} target="_blank" rel="noopener noreferrer">Follow @MrGentleman93</a>
            </div>
          </div>
        </section>

        <section id="faq" className="sec alt">
          <div className="wrap narrow">
            <SectionHead eyebrow="FAQ" title="Questions, answered" lede="Straight from how Pass It Forward actually works." center />
            <Faq />
          </div>
        </section>

        <section id="apply" className="sec closing">
          <div className="wrap narrow">
            <div className="closing-card reveal">
              <h2>{closing.title[0]}<span className="c-green">{closing.title[1]}</span>{closing.title[2]}</h2>
              <p className="lede">{closing.body}</p>
              <div className="actions center">
            <a className="btn primary" href={C.APPLY_URL}>Request access <span className="arr">→</span></a>
                <a className="btn ghost" href={C.X_URL} target="_blank" rel="noopener noreferrer">Follow on X</a>
              </div>
              <p className="fine">{closing.note}</p>
              <p className="fine">{closing.member}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-grid">
          <div>
            <a href="#home" className="brand" onClick={go('home')}><Logo /><span>Pass It Forward</span></a>
            <p className="blurb">{footer.blurb}</p>
          </div>
          <nav aria-label="Explore">
            <h4>Explore</h4>
            {[['about', 'About Us'], ['community', 'Global Community'], ['forged', 'Forged System'], ['icp', 'On-chain verification'], ['nexar', 'NEXAR'], ['inside', 'Inside the platform'], ['partner', 'Partner with Us'], ['faq', 'FAQ']].map(([id, l]) => <a key={id} href={`#${id}`} onClick={go(id)}>{l}</a>)}
          </nav>
          <nav aria-label="Connect">
            <h4>Connect</h4>
            <a href={C.X_URL} target="_blank" rel="noopener noreferrer">Follow on X</a>
            <a href={C.APPLY_URL}>Request access</a>
            <a href={C.LOGIN_URL}>Member Login</a>
          </nav>
        </div>
        <div className="wrap foot-base">
          <span>{footer.legal} {footer.founded}</span>
          <a href={C.SITE}>PIF staging</a>
        </div>
      </footer>

      <Chat onSection={(id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })} />
    </>
  )
}
