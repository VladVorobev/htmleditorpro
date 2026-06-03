export type ContactUserPayload = { email?: string | null; id?: string } | null

function resolveContactUrl(): string {
  const base = import.meta.env.VITE_AI_API_URL?.trim()
  if (!base) return '/api/contact'
  return `${base.replace(/\/$/, '')}/api/contact`
}

export async function submitContactForm(payload: {
  email: string
  subject: string
  message: string
  user: ContactUserPayload
}): Promise<{ ok: true } | { ok: false; message: string; status?: number }> {
  const url = resolveContactUrl()
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = (await res.json().catch(() => ({}))) as { error?: string }
    if (!res.ok) {
      return {
        ok: false,
        message: typeof data.error === 'string' ? data.error : 'Не удалось отправить сообщение',
        status: res.status,
      }
    }
    return { ok: true }
  } catch {
    return { ok: false, message: 'Сеть недоступна или сервер не отвечает' }
  }
}
