import { Loader2, PanelLeftClose, Send, Sparkles, Trash2, Wrench } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { renderAiMarkdownToHtml } from '../lib/renderAiMarkdown'
import {
  AI_MODEL_DEFAULT,
  AI_MODEL_OPTIONS,
  useAiAssistantStore,
} from '../store/aiAssistantStore'
import { useProjectStore } from '../store/projectStore'

const QUICK_PROMPTS = [
  { label: 'Объясни код', text: 'Объясни текущий код простыми словами: что он делает и как устроен.' },
  { label: 'Рефакторинг', text: 'Предложи рефакторинг текущего файла: читаемость, структура, без изменения поведения.' },
  { label: 'Исправь ошибки', text: 'Найди возможные ошибки в текущем коде и предложи исправления с пояснениями.' },
  { label: 'Сгенерируй', text: 'Сгенерируй новый фрагмент по моему описанию (уточни детали в следующем сообщении).' },
]

export function AiAssistant() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const isOpen = useAiAssistantStore((s) => s.isOpen)
  const close = useAiAssistantStore((s) => s.close)
  const chat = useAiAssistantStore((s) => s.chat)
  const inputDraft = useAiAssistantStore((s) => s.inputDraft)
  const setInputDraft = useAiAssistantStore((s) => s.setInputDraft)
  const isSending = useAiAssistantStore((s) => s.isSending)
  const sendPrompt = useAiAssistantStore((s) => s.sendPrompt)
  const includeCurrentFile = useAiAssistantStore((s) => s.includeCurrentFile)
  const setIncludeCurrentFile = useAiAssistantStore((s) => s.setIncludeCurrentFile)
  const includeSelection = useAiAssistantStore((s) => s.includeSelection)
  const setIncludeSelection = useAiAssistantStore((s) => s.setIncludeSelection)
  const aiModel = useAiAssistantStore((s) => s.aiModel)
  const setAiModel = useAiAssistantStore((s) => s.setAiModel)
  const clearChat = useAiAssistantStore((s) => s.clearChat)
  const applyLast = useAiAssistantStore((s) => s.applyLastAssistantToCurrentFile)

  const currentFileId = useProjectStore((s) => s.currentFileId)
  const nodes = useProjectStore((s) => s.nodes)
  const appTheme = useProjectStore((s) => s.appTheme)
  const currentFile = nodes.find((n) => n.id === currentFileId && n.kind === 'file')
  const light = appTheme === 'light'

  useEffect(() => {
    if (!AI_MODEL_OPTIONS.some((o) => o.value === aiModel)) {
      setAiModel(AI_MODEL_DEFAULT)
    }
  }, [aiModel, setAiModel])

  useEffect(() => {
    if (!isOpen) return
    document.body.classList.add('ai-assistant-open')
    return () => document.body.classList.remove('ai-assistant-open')
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close])

  useEffect(() => {
    if (!isOpen) return
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
    })
  }, [chat.length, isOpen, isSending])

  return (
    <div
      className={
        (light ? 'bg-zinc-50 text-zinc-900' : 'bg-zinc-950 text-zinc-100') +
        ' fixed inset-0 z-[200] flex flex-col transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ' +
        (isOpen
          ? 'pointer-events-auto translate-x-0 opacity-100'
          : 'pointer-events-none translate-x-full opacity-0')
      }
      role="dialog"
      aria-modal="true"
      aria-label="AI Assistant"
      aria-hidden={!isOpen}
    >
      <header
        className={
          light
            ? 'flex shrink-0 flex-col gap-3 border-b border-zinc-200 bg-white/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6 md:py-4'
            : 'flex shrink-0 flex-col gap-3 border-b border-zinc-800 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6 md:py-4'
        }
      >
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="size-6 shrink-0 text-sky-500 sm:size-8" aria-hidden />
          <div className="min-w-0">
            <h1 className={'truncate text-lg font-semibold tracking-tight sm:text-xl md:text-2xl ' + (light ? 'text-zinc-900' : 'text-white')}>
              AI Studio
            </h1>
            <p className={'truncate text-xs sm:text-sm ' + (light ? 'text-zinc-500' : 'text-zinc-500')}>
              Запросы через backend ·{' '}
              {currentFile ? currentFile.name : 'файл не выбран'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <label className={'flex items-center gap-2 text-xs sm:text-sm ' + (light ? 'text-zinc-600' : 'text-zinc-400')}>
            <span className="shrink-0">Модель</span>
            <select
              className={
                light
                  ? 'max-w-[150px] sm:max-w-[200px] rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm text-zinc-900 outline-none focus:ring-2 focus:ring-sky-500'
                  : 'max-w-[150px] sm:max-w-[200px] rounded-lg border border-zinc-700 bg-zinc-900 px-2 py-2 text-sm text-zinc-100 outline-none focus:ring-2 focus:ring-sky-600'
              }
              value={aiModel}
              onChange={(e) => setAiModel(e.target.value)}
              disabled={isSending}
            >
              {AI_MODEL_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={
              light
                ? 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm font-medium text-zinc-800 hover:bg-zinc-100'
                : 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm font-medium text-zinc-200 hover:bg-zinc-800'
            }
            onClick={() => void clearChat()}
          >
            <Trash2 className="size-3 sm:size-4" aria-hidden />
            <span className="hidden sm:inline">Очистить чат</span>
            <span className="sm:hidden">Очистить</span>
          </button>
          <button
            type="button"
            className={
              light
                ? 'inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm font-medium text-sky-900 hover:bg-sky-100'
                : 'inline-flex items-center gap-1.5 rounded-lg border border-sky-600/50 bg-sky-950/40 px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm font-medium text-sky-200 hover:bg-sky-900/50'
            }
            onClick={() => applyLast()}
          >
            <Wrench className="size-3 sm:size-4" aria-hidden />
            <span className="hidden sm:inline">Вставить в файл</span>
            <span className="sm:hidden">Вставить</span>
          </button>
          <button
            type="button"
            className={
              light
                ? 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-900 px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm font-semibold text-white hover:bg-zinc-800'
                : 'inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-2 py-2 text-xs sm:px-3 sm:py-2 sm:text-sm font-semibold text-zinc-950 hover:bg-white'
            }
            onClick={() => close()}
          >
            <PanelLeftClose className="size-3 sm:size-4" aria-hidden />
            <span className="hidden sm:inline">К редактору</span>
            <span className="sm:hidden">Закрыть</span>
          </button>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-6 md:px-6"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {chat.map((m, idx) => {
            if (m.role === 'system') {
              return (
                <div
                  key={m.id}
                  className={
                    light
                      ? 'rounded-2xl border border-zinc-200 bg-zinc-100/80 px-3 py-3 text-sm text-zinc-600 sm:px-4 sm:py-3'
                      : 'rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-3 text-sm text-zinc-400 sm:px-4 sm:py-3'
                  }
                >
                  {m.text}
                </div>
              )
            }
            if (m.role === 'user') {
              return (
                <div
                  key={m.id}
                  className="ml-4 sm:ml-8 flex justify-end staggerFadeUp"
                  style={{ animationDelay: `${Math.min(idx, 12) * 40}ms` }}
                >
                  <div className="max-w-[90%] sm:max-w-[95%] rounded-2xl bg-sky-600 px-3 py-3 text-sm text-white shadow-lg shadow-sky-950/40 sm:px-4 sm:py-3">
                    <p className="whitespace-pre-wrap text-sm sm:text-base">{m.text}</p>
                  </div>
                </div>
              )
            }
            const html = renderAiMarkdownToHtml(m.text)
            return (
              <div
                key={m.id}
                className="mr-4 sm:mr-8 flex justify-start staggerFadeUp"
                style={{ animationDelay: `${Math.min(idx, 12) * 40}ms` }}
              >
                <div
                  className={
                    light
                      ? 'max-w-[90%] sm:max-w-[95%] rounded-2xl border border-zinc-200 bg-white px-3 py-3 text-sm text-zinc-800 shadow-inner sm:px-4 sm:py-3'
                      : 'max-w-[90%] sm:max-w-[95%] rounded-2xl border border-zinc-800 bg-zinc-900 px-3 py-3 text-sm text-zinc-200 shadow-inner sm:px-4 sm:py-3'
                  }
                >
                  <div
                    className={
                      light
                        ? 'ai-md max-w-none text-zinc-800 text-sm sm:text-base [&_a]:text-sky-600 [&_blockquote]:border-l-2 [&_blockquote]:border-zinc-300 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-zinc-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_h1]:text-lg [&_h2]:text-base [&_h3]:text-sm [&_li]:my-0.5 [&_ol]:my-2 [&_p]:my-2 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-zinc-200 [&_pre]:bg-zinc-950 [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed [&_pre]:text-zinc-100 [&_ul]:my-2'
                        : 'ai-md max-w-none text-zinc-200 text-sm sm:text-base [&_a]:text-sky-400 [&_blockquote]:border-l-2 [&_blockquote]:border-zinc-600 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-zinc-950 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_h1]:text-lg [&_h2]:text-base [&_h3]:text-sm [&_li]:my-0.5 [&_ol]:my-2 [&_p]:my-2 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-zinc-800 [&_pre]:bg-black [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed [&_ul]:my-2'
                    }
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                </div>
              </div>
            )
          })}
          {isSending ? (
            <div className={'mr-4 sm:mr-8 flex items-center gap-2 ' + (light ? 'text-zinc-500' : 'text-zinc-500')}>
              <Loader2 className="size-4 sm:size-5 animate-spin" aria-hidden />
              <span className="text-sm">Модель отвечает…</span>
            </div>
          ) : null}
        </div>
      </div>

      <footer
        className={
          light
            ? 'shrink-0 border-t border-zinc-200 bg-white/90 px-3 py-3 backdrop-blur sm:px-4 sm:py-4'
            : 'shrink-0 border-t border-zinc-800 bg-zinc-900/90 px-3 py-3 backdrop-blur sm:px-4 sm:py-4'
        }
      >
        <div className="mx-auto max-w-3xl space-y-3">
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q.label}
                type="button"
                className={
                  light
                    ? 'rounded-full border border-zinc-300 bg-white px-2 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 hover:text-zinc-900 sm:px-3 sm:py-1.5'
                    : 'rounded-full border border-zinc-700 bg-zinc-950 px-2 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-500 hover:text-white sm:px-3 sm:py-1.5'
                }
                onClick={() => {
                  setInputDraft(q.text)
                  inputRef.current?.focus()
                }}
              >
                {q.label}
              </button>
            ))}
          </div>
          <div className={'flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm ' + (light ? 'text-zinc-600' : 'text-zinc-500')}>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                className={light ? 'size-3.5 rounded border-zinc-400' : 'size-3.5 rounded border-zinc-600'}
                checked={includeCurrentFile}
                onChange={(e) => setIncludeCurrentFile(e.target.checked)}
                disabled={!currentFile || currentFile.fileType === 'image'}
              />
              <span className="text-xs sm:text-sm">Прикрепить текущий файл</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                className={light ? 'size-3.5 rounded border-zinc-400' : 'size-3.5 rounded border-zinc-600'}
                checked={includeSelection}
                onChange={(e) => setIncludeSelection(e.target.checked)}
              />
              <span className="text-xs sm:text-sm">Прикрепить выделение</span>
            </label>
          </div>
          <div
            className={
              light
                ? 'flex gap-2 rounded-2xl border border-zinc-300 bg-white p-2 shadow-xl sm:p-2'
                : 'flex gap-2 rounded-2xl border border-zinc-700 bg-zinc-950 p-2 shadow-xl sm:p-2'
            }
          >
            <textarea
              ref={inputRef}
              rows={3}
              className={
                light
                  ? 'min-h-[60px] sm:min-h-[80px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 sm:px-3 sm:py-2'
                  : 'min-h-[60px] sm:min-h-[80px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 sm:px-3 sm:py-2'
              }
              placeholder="Спросите ИИ: генерация, рефакторинг, объяснение, исправление… (Enter — отправить, Shift+Enter — новая строка)"
              value={inputDraft}
              onChange={(e) => setInputDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  void sendPrompt()
                }
              }}
            />
            <button
              type="button"
              disabled={isSending || !inputDraft.trim()}
              className={
                'self-end rounded-xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white transition-all duration-200 ease-out hover:bg-sky-500 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:py-3 ' +
                (!isSending && inputDraft.trim() ? 'shimmerReady' : '')
              }
              onClick={() => void sendPrompt()}
              aria-busy={isSending}
            >
              {isSending ? (
                <Loader2 className="size-4 sm:size-5 animate-spin" aria-hidden />
              ) : (
                <Send className="size-4 sm:size-5" aria-hidden />
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
