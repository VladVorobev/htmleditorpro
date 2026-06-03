import { getSupabase } from '../lib/supabaseClient'
import { appendTerminalLog } from '../store/terminalStore'

export type AiChatRole = 'system' | 'user' | 'assistant'

export type AiChatMessage = { role: AiChatRole; content: string }

export type AiChatOptions = {
  model?: string
  temperature?: number
  max_tokens?: number
}

export type AiChatResult = {
  ok: boolean
  text: string
  model?: string
  usage?: unknown
  status?: number
}

async function optionalUserHeaders(): Promise<Record<string, string>> {
  const sb = getSupabase()
  if (!sb) return {}
  const {
    data: { session },
  } = await sb.auth.getSession()
  const id = session?.user?.id
  if (!id) return {}
  return { 'X-AI-User': id }
}

function resolveChatUrl(): string {
  const base = import.meta.env.VITE_AI_API_URL?.trim()
  if (!base) return '/api/ai/chat'
  return `${base.replace(/\/$/, '')}/api/ai/chat`
}

function offlineHint(messages: AiChatMessage[]): string {
  const last = messages.filter((m) => m.role === 'user').slice(-1)[0]?.content ?? ''
  const q = last.toLowerCase()
  if (q.includes('navbar')) {
    return `HTML (index.html):\n<nav class="nav"><a class="brand" href="#">MySite</a><a href="#">Главная</a><a href="#">О нас</a><a href="#">Контакты</a></nav>\n\nCSS (style.css):\n.nav{display:flex;gap:14px;align-items:center;padding:12px 14px;border:1px solid rgba(0,0,0,.08);border-radius:14px;background:#fff}\n.nav .brand{font-weight:800;margin-right:auto}\n`
  }
  if (q.includes('hero') || q.includes('лендинг')) {
    return `HTML (index.html):\n<section class="hero"><h1>Заголовок проекта</h1><p>Подзаголовок</p><a class="btn" href="#">Начать</a></section>\n\nCSS (style.css):\n.hero{padding:48px 20px;border-radius:20px;background:linear-gradient(135deg,#4f8cff,#46d39a);color:#fff;text-align:center}\n.btn{display:inline-block;margin-top:12px;padding:10px 14px;border-radius:12px;background:#fff;color:#0f172a;text-decoration:none}\n`
  }
  if (q.includes('form') || q.includes('форма')) {
    return `HTML:\n<form class="form"><label>Имя<input type="text" required /></label><label>Email<input type="email" required /></label><button type="submit">Отправить</button></form>\n\nCSS:\n.form{display:grid;gap:12px;max-width:420px}.form input{width:100%;padding:10px;border:1px solid #d1d5db;border-radius:10px}\n`
  }
  return `Демо-режим без сервера.\n\nЗапустите backend: npm run dev:api (или npm run dev:full) и задайте GEMINI_API_KEY / OPENAI_API_KEY в .env на сервере.\n\nПримеры запросов:\n- «Сгенерируй hero + navbar»\n- «Сделай форму обратной связи»`
}

/**
 * POST на защищённый backend `/api/ai/chat`. Ключи API только на сервере.
 * VITE_AI_MOCK=true — локальная заглушка без сети.
 */
export async function aiChat(
  messages: AiChatMessage[],
  options?: AiChatOptions,
): Promise<AiChatResult> {
  if (import.meta.env.VITE_AI_MOCK === 'true') {
    appendTerminalLog('ai', '[AI] Mock response (VITE_AI_MOCK)')
    return { ok: true, text: offlineHint(messages), model: 'mock' }
  }

  const modelLabel = options?.model ?? 'default'
  appendTerminalLog('ai', `[AI] Request sent → model=${modelLabel} · messages=${messages.length}`)

  try {
    const userHdr = await optionalUserHeaders()
    const body: Record<string, unknown> = {
      messages,
      model: options?.model,
      temperature: options?.temperature ?? 0.2,
    }
    if (typeof options?.max_tokens === 'number' && !Number.isNaN(options.max_tokens)) {
      body.max_tokens = options.max_tokens
    }

    const res = await fetch(resolveChatUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...userHdr },
      body: JSON.stringify(body),
    })

    const raw = await res.text()
    let json: {
      message?: string
      model?: string
      usage?: unknown
      error?: string
      detail?: string
    }
    try {
      json = JSON.parse(raw) as typeof json
    } catch {
      if (!res.ok) {
        const msg = `Ошибка сети: ${res.status} ${raw.slice(0, 240)}`
        appendTerminalLog('ai', `[AI] Error: ${msg}`)
        return {
          ok: false,
          text: msg,
        }
      }
      appendTerminalLog('ai', '[AI] Error: некорректный ответ сервера (не JSON)')
      return { ok: false, text: 'Некорректный ответ сервера (не JSON)' }
    }

    if (!res.ok) {
      const detail = json.detail ? `\n${json.detail.slice(0, 400)}` : ''
      const errText = `${json.error || `Ошибка ${res.status}`}${detail}`
      appendTerminalLog('ai', `[AI] API error: ${errText.slice(0, 500)}`)
      return {
        ok: false,
        text: errText,
        status: res.status,
      }
    }

    const outModel = String(json.model ?? modelLabel)
    appendTerminalLog(
      'ai',
      `[AI] Response received · model=${outModel} · chars=${String(json.message ?? '').length}`,
    )
    return {
      ok: true,
      text: String(json.message ?? ''),
      model: json.model,
      usage: json.usage,
    }
  } catch (e) {
    const msg = `Сеть: ${e instanceof Error ? e.message : String(e)}. Запущен ли API (npm run dev:api)?`
    appendTerminalLog('ai', `[AI] Error: ${msg}`)
    return {
      ok: false,
      text: msg,
    }
  }
}
