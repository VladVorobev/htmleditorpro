import { useEffect, useRef } from 'react'
import { useTerminalStore } from '../store/terminalStore'

const rowTypeClass: Record<string, string> = {
  info: 'text-zinc-300',
  success: 'text-green-400',
  warn: 'text-yellow-400',
  error: 'text-red-400',
  ai: 'text-blue-400',
  system: 'text-cyan-400',
}

const typeLabel: Record<string, string> = {
  info: 'INFO',
  success: 'OK',
  warn: 'WARN',
  error: 'ERR',
  ai: 'AI',
  system: 'SYS',
}

export function Terminal() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const logs = useTerminalStore((s) => s.logs)
  const autoScroll = useTerminalStore((s) => s.autoScroll)
  const clearLogs = useTerminalStore((s) => s.clearLogs)
  const setAutoScroll = useTerminalStore((s) => s.setAutoScroll)
  const getLogsAsText = useTerminalStore((s) => s.getLogsAsText)

  useEffect(() => {
    if (!autoScroll || !scrollRef.current) return
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [logs, autoScroll])

  const onCopy = async () => {
    const text = getLogsAsText()
    try {
      await navigator.clipboard.writeText(text)
      useTerminalStore.getState().addLog('success', 'Логи скопированы в буфер обмена')
    } catch {
      useTerminalStore.getState().addLog('error', 'Не удалось скопировать в буфер')
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#0c0c0c] text-[12px]">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-zinc-800 px-2 py-1.5">
        <button
          type="button"
          className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[11px] font-semibold text-zinc-300 hover:bg-zinc-800"
          onClick={() => clearLogs()}
        >
          Clear
        </button>
        <button
          type="button"
          className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[11px] font-semibold text-zinc-300 hover:bg-zinc-800"
          onClick={() => void onCopy()}
        >
          Copy
        </button>
        <button
          type="button"
          className={
            'rounded border px-2 py-0.5 text-[11px] font-semibold ' +
            (autoScroll
              ? 'border-sky-700 bg-sky-950/50 text-sky-300'
              : 'border-zinc-700 bg-zinc-900 text-zinc-400')
          }
          onClick={() => setAutoScroll(!autoScroll)}
        >
          Auto-scroll {autoScroll ? 'ON' : 'OFF'}
        </button>
      </div>
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-auto px-2 py-1.5"
        style={{ fontFamily: "'Fira Code', 'Courier New', Consolas, ui-monospace, monospace" }}
        role="log"
        aria-label="Terminal output"
      >
        {logs.length === 0 ? (
          <div className="text-zinc-600">Нет вывода. Сообщения из console и ИИ появятся здесь.</div>
        ) : (
          logs.map((l) => (
            <div key={l.id} className="whitespace-pre-wrap break-words leading-snug">
              <span className="text-zinc-500">{l.timestamp}</span>{' '}
              <span className={'font-bold ' + (rowTypeClass[l.type] ?? 'text-zinc-400')}>
                [{typeLabel[l.type] ?? l.type.toUpperCase()}]
              </span>{' '}
              <span className={rowTypeClass[l.type] ?? 'text-zinc-300'}>{l.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
