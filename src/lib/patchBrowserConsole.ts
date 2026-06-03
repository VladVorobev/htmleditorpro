import { useTerminalStore } from '../store/terminalStore'

let origLog: typeof console.log
let origWarn: typeof console.warn
let origError: typeof console.error
let depth = 0
let installed = false

function formatArgs(args: unknown[]): string {
  return args
    .map((a) => {
      if (typeof a === 'string') return a
      if (a instanceof Error) return a.stack ?? a.message
      try {
        return JSON.stringify(a)
      } catch {
        return String(a)
      }
    })
    .join(' ')
}

export function installBrowserConsolePatch() {
  if (installed || typeof window === 'undefined') return () => {}
  installed = true
  origLog = console.log.bind(console)
  origWarn = console.warn.bind(console)
  origError = console.error.bind(console)

  const forward = (type: 'info' | 'warn' | 'error', args: unknown[]) => {
    if (depth > 0) return
    depth++
    try {
      useTerminalStore.getState().addLog(type, formatArgs(args))
    } finally {
      depth--
    }
  }

  console.log = (...args: unknown[]) => {
    forward('info', args)
    origLog(...args)
  }
  console.warn = (...args: unknown[]) => {
    forward('warn', args)
    origWarn(...args)
  }
  console.error = (...args: unknown[]) => {
    forward('error', args)
    origError(...args)
  }

  return () => {
    if (!installed) return
    console.log = origLog
    console.warn = origWarn
    console.error = origError
    installed = false
  }
}
