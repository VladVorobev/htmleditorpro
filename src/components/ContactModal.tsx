import { Loader2, Mail, Send, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../auth/useAuth'
import { submitContactForm } from '../services/contactApi'
import { useContactModalStore } from '../store/contactModalStore'

const SUBJECT_OPTIONS = [
  'Техническая проблема',
  'Вопрос по Академии',
  'Предложение по улучшению',
  'Другое',
] as const

function isValidEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim())
}

export function ContactModal() {
  const open = useContactModalStore((s) => s.open)
  const { user } = useAuth()
  if (!open) return null
  return <ContactModalForm key={user?.id ?? 'guest'} />
}

function ContactModalForm() {
  const closeContactModal = useContactModalStore((s) => s.closeContactModal)
  const { user } = useAuth()

  const [email, setEmail] = useState(user?.email ?? '')
  const [subject, setSubject] = useState<(typeof SUBJECT_OPTIONS)[number]>(SUBJECT_OPTIONS[0])
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState('')
  const [messageError, setMessageError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeContactModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeContactModal])

  const onClose = () => {
    closeContactModal()
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading || success) return

    const trimmedEmail = email.trim()
    if (!user?.email) {
      if (!trimmedEmail) {
        setEmailError('Укажите адрес электронной почты')
        return
      }
      if (!isValidEmail(trimmedEmail)) {
        setEmailError('Введите корректный email')
        return
      }
    }
    const trimmedMessage = message.trim()
    if (trimmedMessage.length < 10) {
      setMessageError('Сообщение слишком короткое — опишите суть подробнее')
      return
    }
    setEmailError('')
    setMessageError('')
    setSubmitError('')
    setLoading(true)

    const result = await submitContactForm({
      email: user?.email ?? trimmedEmail,
      subject,
      message: trimmedMessage,
      user: user ? { email: user.email, id: user.id } : null,
    })

    setLoading(false)
    if (result.ok) {
      setSuccess(true)
    } else {
      setSubmitError(result.message)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[260] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm dark:bg-black/60"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        onClick={(ev) => ev.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          <h2 id="contact-modal-title" className="text-lg font-bold text-gray-900 dark:text-white">
            Обратная связь
          </h2>
          <button
            type="button"
            className="rounded-lg p-2 text-gray-500 transition-all duration-200 ease-out hover:bg-gray-100 hover:text-gray-800 hover:shadow-lg active:scale-95 dark:hover:bg-gray-800 dark:hover:text-gray-200"
            onClick={onClose}
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>

        {success ? (
          <div className="space-y-4 p-6">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100">
              Спасибо! Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.
            </div>
            <button
              type="button"
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:bg-indigo-500 hover:shadow-lg active:scale-95 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              onClick={onClose}
            >
              Закрыть
            </button>
          </div>
        ) : (
          <form className="space-y-4 p-6" onSubmit={onSubmit}>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                <Mail className="h-4 w-4 opacity-70" aria-hidden />
                От кого (Email)
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={user?.email ?? email}
                onChange={(ev) => {
                  setEmail(ev.target.value)
                  if (emailError) setEmailError('')
                }}
                readOnly={Boolean(user?.email)}
                required={!user?.email}
                className={
                  'w-full rounded-xl border px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 focus:ring-indigo-500 dark:text-white ' +
                  (user?.email
                    ? 'cursor-not-allowed border-gray-200 bg-gray-100 dark:border-gray-600 dark:bg-gray-800'
                    : 'border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-950')
                }
                placeholder="name@example.com"
              />
              {emailError ? <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{emailError}</p> : null}
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Тема сообщения
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(ev) => setSubject(ev.target.value as (typeof SUBJECT_OPTIONS)[number])}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-950 dark:text-white"
              >
                {SUBJECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Сообщение
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(ev) => {
                  setMessage(ev.target.value)
                  if (messageError) setMessageError('')
                }}
                className="w-full resize-y rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-950 dark:text-white"
                placeholder="Опишите ваш вопрос или предложение…"
              />
              {messageError ? <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{messageError}</p> : null}
            </div>

            {submitError ? (
              <div
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                role="alert"
              >
                {submitError}
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                className="flex-1 min-w-[120px] rounded-xl border border-gray-300 py-3 text-sm font-semibold text-gray-700 transition-all duration-200 ease-out hover:bg-gray-50 hover:shadow-lg active:scale-95 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                onClick={onClose}
              >
                Отмена
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 min-w-[120px] items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:bg-indigo-500 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Отправка…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden />
                    Отправить
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
