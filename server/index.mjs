import { config as loadEnv } from 'dotenv'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import emailjs from '@emailjs/nodejs'

const __dirname = dirname(fileURLToPath(import.meta.url))
// Сначала корень проекта, затем server/.env — ключи в папке server перекрывают корень
loadEnv({ path: resolve(__dirname, '..', '.env') })
loadEnv({ path: resolve(__dirname, '.env') })

const PORT = Number(process.env.PORT || process.env.AI_SERVER_PORT || 8787)
const app = express()
app.set('trust proxy', 1)

const rawOrigins =
  process.env.ALLOWED_ORIGINS ||
  'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174'
const ALLOW_LIST = rawOrigins
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true)
      return callback(null, ALLOW_LIST.includes(origin))
    },
    credentials: true,
  }),
)

app.use(express.json({ limit: '2mb' }))

const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY?.trim()
const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY?.trim()
const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID?.trim()
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID?.trim()

const emailjsReady =
  Boolean(EMAILJS_PUBLIC_KEY && EMAILJS_PRIVATE_KEY && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID)

if (emailjsReady) {
  emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY,
    privateKey: EMAILJS_PRIVATE_KEY,
  })
}

const aiLimiter = rateLimit({
  windowMs: 60_000,
  max: Number(process.env.AI_RATE_LIMIT_PER_MINUTE || 10),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Слишком много запросов. Подождите минуту.',
    code: 'RATE_LIMIT',
  },
  keyGenerator: (req) => {
    const uid = req.get('x-ai-user')?.trim()
    if (uid && /^[0-9a-f-]{36}$/i.test(uid)) return `user:${uid}`
    const xf = req.get('x-forwarded-for')?.split(',')[0]?.trim()
    if (xf) return `ip:${xf}`
    return `ip:${req.ip || 'unknown'}`
  },
})

function pickProvider(modelName) {
  const m = (modelName || '').toLowerCase()
  const geminiKey = process.env.GEMINI_API_KEY?.trim()
  const openaiKey = process.env.OPENAI_API_KEY?.trim()
  const groqKey = process.env.GROQ_API_KEY?.trim()
  const deepseekKey = process.env.DEEPSEEK_API_KEY?.trim()

  // DeepSeek (OpenAI-совместимый API, часто доступен без VPN)
  if ((m === 'deepseek-chat' || m.startsWith('deepseek')) && deepseekKey) {
    return { type: 'deepseek', key: deepseekKey }
  }

  // Groq (https://api.groq.com/openai/v1/chat/completions)
  if (
    groqKey &&
    (m === 'llama-3.3-70b-versatile' ||
      m.includes('llama-3') ||
      m.includes('llama3') ||
      m.includes('mixtral') ||
      m.includes('gemma') ||
      m.includes('groq'))
  ) {
    return { type: 'groq', key: groqKey }
  }

  if (m.startsWith('gemini') && geminiKey) return { type: 'gemini', key: geminiKey }
  if (
    (m.startsWith('gpt') ||
      m.startsWith('o1') ||
      m.startsWith('o3') ||
      m.startsWith('o4')) &&
    openaiKey
  ) {
    return { type: 'openai', key: openaiKey }
  }
  if (geminiKey) return { type: 'gemini', key: geminiKey }
  if (openaiKey) return { type: 'openai', key: openaiKey }
  return null
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'html-editor-pro-ai', ts: new Date().toISOString() })
})

app.post('/api/contact', async (req, res) => {
  try {
    if (!emailjsReady) {
      return res.status(503).json({
        error:
          'Отправка почты не настроена: задайте EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY и EMAILJS_PRIVATE_KEY',
        code: 'MAIL_NOT_CONFIGURED',
      })
    }

    const { email, subject, message, user: userData } = req.body || {}

    const emailStr = typeof email === 'string' ? email.trim() : ''
    const subjectStr = typeof subject === 'string' ? subject.trim().slice(0, 200) : ''
    const messageStr = typeof message === 'string' ? message.trim() : ''

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)
    if (!emailStr || !emailOk) {
      return res.status(400).json({ error: 'Укажите корректный email', code: 'BAD_EMAIL' })
    }
    if (!subjectStr) {
      return res.status(400).json({ error: 'Укажите тему сообщения', code: 'BAD_SUBJECT' })
    }
    if (messageStr.length < 10 || messageStr.length > 20_000) {
      return res.status(400).json({
        error: 'Сообщение должно быть от 10 до 20000 символов',
        code: 'BAD_MESSAGE',
      })
    }

    let user_status = 'Не авторизован'
    if (userData && typeof userData === 'object' && !Array.isArray(userData)) {
      const ue = typeof userData.email === 'string' ? userData.email.trim() : ''
      if (ue) {
        user_status = `Авторизован (${ue})`
      } else if (userData.id != null && userData.id !== '') {
        user_status = `Авторизован (id: ${userData.id})`
      }
    }

    const templateParams = {
      from_email: emailStr,
      subject: subjectStr,
      message: messageStr,
      user_status,
    }

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('[contact]', err)
    return res.status(502).json({
      error: 'Не удалось отправить сообщение. Попробуйте позже.',
      code: 'SEND_FAILED',
    })
  }
})

app.post('/api/ai/chat', aiLimiter, async (req, res) => {
  const started = Date.now()
  const ip = req.ip || req.socket?.remoteAddress || 'unknown'
  let deepseekRoute = false

  try {
    const { messages, model, temperature, max_tokens: maxTokensReq } = req.body || {}
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Требуется messages (массив)', code: 'BAD_REQUEST' })
    }

    const lastUser = messages.filter((x) => x?.role === 'user').slice(-1)[0]
    const preview = String(lastUser?.content ?? '')
      .slice(0, 120)
      .replace(/\s+/g, ' ')

    const modelName = model || process.env.AI_DEFAULT_MODEL || 'gemini-2.5-flash'
    const temp =
      typeof temperature === 'number' && !Number.isNaN(temperature)
        ? temperature
        : Number(process.env.AI_DEFAULT_TEMPERATURE ?? 0.2)

    const provider = pickProvider(modelName)
    if (provider?.type === 'deepseek') deepseekRoute = true
    if (!provider) {
      console.error(
        `[AI] ${new Date().toISOString()} ip=${ip} event=no_provider_keys model=${modelName}`,
      )
      return res.status(503).json({
        error:
          'Сервер AI не настроен: задайте хотя бы один ключ: GROQ_API_KEY, DEEPSEEK_API_KEY, GEMINI_API_KEY или OPENAI_API_KEY',
        code: 'AI_NOT_CONFIGURED',
      })
    }

    console.log(
      `[AI] ${new Date().toISOString()} request ip=${ip} model=${modelName} provider=${provider.type} messages=${messages.length} preview="${preview}"`,
    )

    let url
    if (provider.type === 'gemini') {
      url = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
    } else if (provider.type === 'groq') {
      url = 'https://api.groq.com/openai/v1/chat/completions'
    } else if (provider.type === 'deepseek') {
      url = 'https://api.deepseek.com/chat/completions'
    } else {
      url = 'https://api.openai.com/v1/chat/completions'
    }

    const requestBody = {
      model: modelName,
      messages,
      temperature: temp,
    }
    if (provider.type === 'deepseek') {
      const mt =
        typeof maxTokensReq === 'number' && !Number.isNaN(maxTokensReq)
          ? maxTokensReq
          : 4096
      requestBody.max_tokens = mt
    } else if (typeof maxTokensReq === 'number' && !Number.isNaN(maxTokensReq)) {
      requestBody.max_tokens = maxTokensReq
    }

    const r = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${provider.key}`,
      },
      body: JSON.stringify(requestBody),
    })

    const text = await r.text()
    if (!r.ok) {
      console.error(`[AI-DEBUG] ${provider.type} status=${r.status} statusText=${r.statusText} raw=${text.slice(0, 1000)}`)
      console.error(`[AI] upstream_error status=${r.status} body=${text.slice(0, 600)}`)
      return res.status(502).json({
        error: `Провайдер AI вернул ошибку (${r.status})`,
        code: 'UPSTREAM_ERROR',
        detail: text.slice(0, 1200),
      })
    }

    let json
    try {
      json = JSON.parse(text)
    } catch (parseErr) {
      console.error(`[AI-DEBUG] ${provider.type} json_parse_error text=${text.slice(0, 1000)} err=${parseErr}`)
      return res.status(502).json({
        error: 'Некорректный JSON от провайдера',
        code: 'BAD_UPSTREAM',
      })
    }

    const choice0 = json?.choices?.[0]
    const message = String(choice0?.message?.content ?? choice0?.message?.text ?? '')
    if (!message && json) {
      console.error(`[AI-DEBUG] ${provider.type} empty_content json=${JSON.stringify(json).slice(0, 1000)}`)
    }
    const responseModel = json?.model || modelName
    const usage = json?.usage ?? null

    console.log(
      `[AI] ${new Date().toISOString()} response_ok ip=${ip} ms=${Date.now() - started} model=${responseModel}`,
    )

    res.json({ message, model: responseModel, usage })
  } catch (e) {
    console.error(`[AI-DEBUG] ${provider?.type || 'unknown'} fatal_error: ${e instanceof Error ? e.stack || e.message : String(e)}`)
    console.error('[AI] fatal', e instanceof Error ? e.message : e)
    res.status(500).json({
      error: e instanceof Error ? e.message : 'Internal error',
      code: 'INTERNAL',
    })
  }
})

app.listen(PORT, () => {
  const hasGemini = Boolean(process.env.GEMINI_API_KEY?.trim())
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY?.trim())
  const hasGroq = Boolean(process.env.GROQ_API_KEY?.trim())
  const hasDeepSeek = Boolean(process.env.DEEPSEEK_API_KEY?.trim())
  console.log(`[ai-server] http://127.0.0.1:${PORT}`)
  console.log(`[ai-server] CORS: ${ALLOW_LIST.join(', ')}`)
  console.log(`[ai-server] EmailJS (обратная связь): ${emailjsReady ? 'да' : 'нет'}`)
  console.log(
    `[ai-server] ключи: GROQ=${hasGroq ? 'да' : 'нет'}, DEEPSEEK=${hasDeepSeek ? 'да' : 'нет'}, GEMINI=${hasGemini ? 'да' : 'нет'}, OPENAI=${hasOpenAI ? 'да' : 'нет'}`,
  )
  if (!hasGemini && !hasOpenAI && !hasGroq && !hasDeepSeek) {
    console.warn(
      '[ai-server] Задайте GROQ_API_KEY, DEEPSEEK_API_KEY, GEMINI_API_KEY или OPENAI_API_KEY в server/.env или .env в корне.',
    )
  }
})
