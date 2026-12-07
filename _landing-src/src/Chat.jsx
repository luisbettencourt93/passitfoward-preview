import { useEffect, useRef, useState } from 'react'
import { localAnswer } from './chat/engine.js'
import { SUGGESTED, GREETING } from './chat/kb.js'
import { X_URL } from './content.js'

export default function Chat({ onSection }) {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ who: 'bot', text: GREETING }])
  const [val, setVal] = useState('')
  const [busy, setBusy] = useState(false)
  const list = useRef(), input = useRef(), btn = useRef()

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }) }, [msgs, busy])
  useEffect(() => {
    if (!open) return
    const k = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    window.addEventListener('keydown', k)
    if (matchMedia('(pointer: fine)').matches) setTimeout(() => input.current?.focus(), 60)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  const send = async (q) => {
    q = (q ?? val).trim(); if (!q || busy) return
    setVal(''); setBusy(true)
    const next = [...msgs, { who: 'you', text: q }]
    setMsgs(next)
    const r = localAnswer(q)
    await new Promise((resolve) => setTimeout(resolve, 450))
    setMsgs((m) => [...m, { who: 'bot', text: r.text, links: r.links }])
    setBusy(false)
  }
  const asked = new Set(msgs.filter((m) => m.who === 'you').map((m) => m.text))

  return (
    <>
      <button ref={btn} className={`chat-fab ${open ? 'on' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="ask-pif" aria-label={open ? 'Close Ask PIF chat' : 'Open Ask PIF chat'}>
        {open
          ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          : <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M8 10h8M8 13h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg><span>Ask PIF</span></>}
      </button>
      <section id="ask-pif" className={`chat-panel ${open ? 'show' : ''}`} role="dialog" aria-label="Ask PIF" aria-modal="false" inert={!open ? true : undefined}>
        <header className="chat-head">
          <span className="chat-av" aria-hidden="true">PIF</span>
          <div><b>Ask PIF</b><small>Answers from this page · usually instant</small></div>
          <button className="chat-x" onClick={() => { setOpen(false); btn.current?.focus() }} aria-label="Close chat">×</button>
        </header>
        <div className="chat-list" ref={list} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.who}`}>
              <p>{m.text}</p>
              {m.links?.length > 0 && (
                <div className="msg-links">
                  {m.links.map((l) => l.section
                    ? <button key={l.label} onClick={() => { onSection(l.section); if (innerWidth < 768) setOpen(false) }}>{l.label} ↓</button>
                    : <a key={l.label} href={l.href} target={l.href === X_URL ? '_blank' : undefined} rel={l.href === X_URL ? 'noopener noreferrer' : undefined}>{l.label} {l.href === X_URL ? '↗' : '→'}</a>)}
                </div>
              )}
            </div>
          ))}
          {busy && <div className="msg bot typing" aria-label="Typing"><i /><i /><i /></div>}
        </div>
        <div className="chat-chips" aria-label="Suggested questions">
          {SUGGESTED.filter((s) => !asked.has(s)).slice(0, 4).map((s) => <button key={s} onClick={() => send(s)} disabled={busy}>{s}</button>)}
        </div>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send() }}>
          <label htmlFor="chat-in" className="sr">Your question</label>
          <input id="chat-in" ref={input} value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about joining, XP, deals, NEXAR…" autoComplete="off" maxLength={300} enterKeyHint="send" />
          <button type="submit" disabled={!val.trim() || busy} aria-label="Send">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>
        <p className="chat-fine">Automated answers from Pass It Forward's own info. For anything else, DM @MrGentleman93 on X.</p>
      </section>
    </>
  )
}
