import { useEffect, useRef, useState } from 'react'

const SUGGESTED = [
  'Create an Arduino program for an obstacle avoiding robot.',
  'Explain how a servo motor works.',
  'What components do I need for an automatic street light?',
  'Suggest a Class 10 robotics project.',
]

// Splits a reply into text and ```code``` blocks so code gets a Copy button.
function Message({ text }) {
  const parts = text.split(/```/)
  return parts.map((p, i) => {
    if (i % 2 === 0) return <p key={i} className="txt">{p}</p>
    const code = p.replace(/^[a-zA-Z+#]*\n/, '')
    return (
      <div className="code" key={i}>
        <button onClick={() => navigator.clipboard.writeText(code)}>Copy code</button>
        <pre><code>{code}</code></pre>
      </div>
    )
  })
}

export default function Jarvis() {
  const [msgs, setMsgs] = useState([])
  const [input, setInput] = useState('')
  const [level, setLevel] = useState('beginner')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [health, setHealth] = useState(null)
  const end = useRef(null)

  useEffect(() => { fetch('/api/health').then((r) => r.json()).then(setHealth).catch(() => setHealth({ ok: false })) }, [])
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, busy])

  async function send(text) {
    const q = (text ?? input).trim()
    if (!q || busy) return
    const next = [...msgs, { role: 'user', content: q }]
    setMsgs(next); setInput(''); setError(''); setBusy(true)
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: next, level }) })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Request failed')
      setMsgs([...next, { role: 'assistant', content: j.reply }])
    } catch (e) { setError(e.message === 'Failed to fetch' ? 'Cannot reach the backend. Is "npm run dev" running?' : e.message) }
    setBusy(false)
  }

  const status = health == null ? 'Checking…' : !health.ok ? 'Backend offline' : health.configured ? `Online · ${health.provider}` : 'No API key set'

  return (
    <div className="page chat glass">
      <div className="chat-top">
        <h2>JARVIS AI</h2>
        <span className={`status ${health?.configured ? 'ok' : 'bad'}`}>{status}</span>
        <select value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Explanation level">
          <option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
        </select>
        <button className="btn small" onClick={() => { setMsgs([]); setError('') }}>Clear</button>
      </div>
      <div className="log">
        {msgs.length === 0 && (
          <div className="empty"><p>Ask me anything about robotics, or try:</p>
            {SUGGESTED.map((s) => <button key={s} className="chip glass" onClick={() => send(s)}>{s}</button>)}
          </div>)}
        {msgs.map((m, i) => <div key={i} className={`bubble ${m.role}`}><Message text={m.content} /></div>)}
        {busy && <div className="bubble assistant"><span className="dots"><i /><i /><i /></span></div>}
        {error && <div className="err">⚠ {error}</div>}
        <div ref={end} />
      </div>
      <form className="composer" onSubmit={(e) => { e.preventDefault(); send() }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask JARVIS…" maxLength={4000} />
        <button className="btn primary" disabled={busy}>Send</button>
      </form>
    </div>
  )
}
