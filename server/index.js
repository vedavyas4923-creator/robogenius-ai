// ROBOGENIUS AI backend. API keys live ONLY here (in .env), never in the browser.
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

const app = express()
const PROVIDER = (process.env.AI_PROVIDER || 'anthropic').toLowerCase()
const MODELS = { anthropic: 'claude-sonnet-5-5', openai: 'gpt-4o-mini', gemini: 'gemini-2.0-flash' }
const MODEL = process.env.AI_MODEL || MODELS[PROVIDER]
const KEYS = { anthropic: process.env.ANTHROPIC_API_KEY, openai: process.env.OPENAI_API_KEY, gemini: process.env.GEMINI_API_KEY }

const LEVELS = {
  beginner: 'Explain in very simple language for a school student. Use analogies.',
  intermediate: 'Assume basic electronics and programming knowledge.',
  advanced: 'Be technical and precise. Discuss trade-offs and internals.',
}
const systemPrompt = (level) => `You are JARVIS, a friendly, expert robotics engineer and teacher inside the ROBOGENIUS AI learning site.
Topics: robotics, electronics, Arduino, ESP32, Python, JavaScript, C++, sensors, motors, AI/ML, computer vision, IoT, PictoBlox, STEMpedia.
${LEVELS[level]}
When asked for a project, give: components, wiring, complete code in fenced code blocks, explanation, testing steps, safety notes.
Never claim code was run or tested. Never invent hardware compatibility; say when you are unsure.`

app.use(helmet())
app.use(cors({ origin: ['http://localhost:5173'] }))
app.use(express.json({ limit: '50kb' }))
app.use('/api/', rateLimit({ windowMs: 60_000, max: 30, message: { error: 'Too many requests. Please wait a minute.' } }))

app.get('/api/health', (_req, res) => res.json({ ok: true, provider: PROVIDER, model: MODEL, configured: Boolean(KEYS[PROVIDER]) }))

function validate(body) {
  const { messages, level = 'beginner' } = body || {}
  if (!LEVELS[level]) return 'Invalid level.'
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) return 'messages must be 1-30 items.'
  for (const m of messages)
    if (!['user', 'assistant'].includes(m?.role) || typeof m.content !== 'string' || !m.content.trim() || m.content.length > 4000)
      return 'Each message needs a role and text (max 4000 chars).'
  return null
}

async function ask(messages, level) {
  const key = KEYS[PROVIDER]
  const sys = systemPrompt(level)
  let r, j
  if (PROVIDER === 'anthropic') {
    r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: 2000, system: sys, messages }),
    })
    j = await r.json(); if (!r.ok) throw new Error(j?.error?.message || 'Anthropic error')
    return j.content.map((c) => c.text || '').join('')
  }
  if (PROVIDER === 'openai') {
    r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: MODEL, messages: [{ role: 'system', content: sys }, ...messages] }),
    })
    j = await r.json(); if (!r.ok) throw new Error(j?.error?.message || 'OpenAI error')
    return j.choices[0].message.content
  }
  if (PROVIDER === 'gemini') {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: sys }] },
        contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      }),
    })
    j = await r.json(); if (!r.ok) throw new Error(j?.error?.message || 'Gemini error')
    return j.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || ''
  }
  throw new Error(`Unknown AI_PROVIDER "${PROVIDER}"`)
}

app.post('/api/chat', async (req, res) => {
  const problem = validate(req.body)
  if (problem) return res.status(400).json({ error: problem })
  if (!KEYS[PROVIDER]) return res.status(503).json({ error: `No API key found for "${PROVIDER}". Add it to your .env file and restart.` })
  try {
    res.json({ reply: await ask(req.body.messages, req.body.level || 'beginner') })
  } catch (e) {
    console.error('AI error:', e.message)
    res.status(502).json({ error: 'The AI provider returned an error: ' + e.message })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`JARVIS backend on http://localhost:${PORT}  (provider: ${PROVIDER}, key set: ${Boolean(KEYS[PROVIDER])})`))
