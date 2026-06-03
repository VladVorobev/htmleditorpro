import { create } from 'zustand'
import { uid } from '../lib/projectUtils'

export type TerminalLogType = 'info' | 'success' | 'warn' | 'error' | 'ai' | 'system'

export type TerminalLog = {
  id: string
  timestamp: string
  type: TerminalLogType
  message: string
}

const MAX_LOGS = 500

function formatTime(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

type TerminalState = {
  logs: TerminalLog[]
  autoScroll: boolean
}

type TerminalActions = {
  addLog: (type: TerminalLogType, message: string) => void
  clearLogs: () => void
  setAutoScroll: (v: boolean) => void
  getLogsAsText: () => string
}

export const useTerminalStore = create<TerminalState & TerminalActions>()((set, get) => ({
  logs: [],
  autoScroll: true,

  addLog: (type, message) => {
    const line: TerminalLog = {
      id: uid(),
      timestamp: formatTime(),
      type,
      message: String(message),
    }
    set((s) => ({ logs: [...s.logs, line].slice(-MAX_LOGS) }))
  },

  clearLogs: () => set({ logs: [] }),

  setAutoScroll: (autoScroll) => set({ autoScroll }),

  getLogsAsText: () =>
    get()
      .logs.map((l) => `[${l.timestamp}] [${l.type.toUpperCase()}] ${l.message}`)
      .join('\n'),
}))

/** Вызов из не-React кода (projectStore, ai.ts, auth). */
export function appendTerminalLog(type: TerminalLogType, message: string) {
  useTerminalStore.getState().addLog(type, message)
}

/** Сообщения WebContainer / fullstack-движка (префикс в UI). */
export function appendSystemTerminalLog(message: string) {
  useTerminalStore.getState().addLog('system', `[SYSTEM] ${message}`)
}
