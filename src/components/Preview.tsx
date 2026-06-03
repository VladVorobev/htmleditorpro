import type { RefObject } from 'react'
import { useEffect, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { Monitor, Tablet, Smartphone } from 'lucide-react'
import { useWebContainerProjectSync } from '../hooks/useWebContainerProjectSync'
import {
  runWebContainerServer,
  stopWebContainerServer,
} from '../services/webcontainer'
import { useProjectStore } from '../store/projectStore'
import { appendTerminalLog } from '../store/terminalStore'
import type { WebContainerServerStatus } from '../store/webcontainerPreviewStore'
import { useWebcontainerPreviewStore } from '../store/webcontainerPreviewStore'
import { IsolationGuideModal } from './IsolationGuideModal'

type PreviewProps = {
  previewFrameRef: RefObject<HTMLIFrameElement | null>
}

function statusPillClass(s: WebContainerServerStatus): string {
  if (s === 'running') return 'running'
  if (s === 'installing' || s === 'starting') return s
  if (s === 'error') return 'error'
  return ''
}

function statusText(s: WebContainerServerStatus): string {
  switch (s) {
    case 'starting':
      return 'Starting…'
    case 'installing':
      return 'Installing…'
    case 'running':
      return 'Running'
    case 'stopped':
      return 'Stopped'
    case 'error':
      return 'Error'
    default:
      return 'Idle'
  }
}

export function Preview({ previewFrameRef }: PreviewProps) {
  useWebContainerProjectSync()

  const [isolationGuideOpen, setIsolationGuideOpen] = useState(false)
  const [frameWidth, setFrameWidth] = useState<'100%' | '768px' | '375px'>('100%')

  const previewSrcDoc = useProjectStore((s) => s.previewSrcDoc)
  const inspectEnabled = useProjectStore((s) => s.inspectEnabled)
  const setInspectEnabled = useProjectStore((s) => s.setInspectEnabled)
  const clearConsoleAndRuntime = useProjectStore((s) => s.clearConsoleAndRuntime)
  const inspectInfo = useProjectStore((s) => s.inspectInfo)

  const { nodes, rootId } = useProjectStore(
    useShallow((s) => ({ nodes: s.nodes, rootId: s.rootId })),
  )

  const previewEngineMode = useWebcontainerPreviewStore((s) => s.previewEngineMode)
  const setPreviewEngineMode = useWebcontainerPreviewStore((s) => s.setPreviewEngineMode)
  const serverStatus = useWebcontainerPreviewStore((s) => s.serverStatus)
  const serverPreviewUrl = useWebcontainerPreviewStore((s) => s.serverPreviewUrl)
  const browserIsolationBlocked = useWebcontainerPreviewStore((s) => s.browserIsolationBlocked)
  const setBrowserIsolationBlocked = useWebcontainerPreviewStore((s) => s.setBrowserIsolationBlocked)

  useEffect(() => {
    if (typeof window === 'undefined') return
    setBrowserIsolationBlocked(!window.crossOriginIsolated)
  }, [setBrowserIsolationBlocked])

  useEffect(() => {
    if (previewEngineMode !== 'static') return
    const onMsg = (ev: MessageEvent) => {
      const d = ev.data as { type?: string; payload?: unknown[] }
      if (d?.type !== 'he-console') return
      const text = Array.isArray(d.payload) ? d.payload.map(String).join(' ') : ''
      if (!/require is not defined/i.test(text)) return
      if (!/ReferenceError/i.test(text)) return
      appendTerminalLog(
        'info',
        '[HINT] Detected Node.js code. Switch Preview to Server mode and click Run Server.',
      )
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [previewEngineMode])

  const busy = serverStatus === 'starting' || serverStatus === 'installing'
  const canStop = serverStatus === 'running' || serverStatus === 'starting' || busy

  return (
    <aside className="panel previewPanel">
      <div className="panelHeader">
        <div className="panelTitle">Live Preview</div>
        <div className="panelActions">
          <div className="hidden sm:flex items-center gap-1.5 mr-2">
            <button
              type="button"
              className={
                'btn btnSm inline-flex items-center justify-center transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95 ' +
                (frameWidth === '100%' ? 'btnPrimary' : '')
              }
              onClick={() => setFrameWidth('100%')}
              title="Full (100%)"
              aria-label="Full width"
            >
              <Monitor className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              className={
                'btn btnSm inline-flex items-center justify-center transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95 ' +
                (frameWidth === '768px' ? 'btnPrimary' : '')
              }
              onClick={() => setFrameWidth('768px')}
              title="Tablet (768px)"
              aria-label="Tablet width"
            >
              <Tablet className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              className={
                'btn btnSm inline-flex items-center justify-center transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95 ' +
                (frameWidth === '375px' ? 'btnPrimary' : '')
              }
              onClick={() => setFrameWidth('375px')}
              title="Mobile (375px)"
              aria-label="Mobile width"
            >
              <Smartphone className="h-4 w-4" aria-hidden />
            </button>
            <span className="ml-1 text-xs font-semibold text-[var(--muted)] tabular-nums">
              {frameWidth}
            </span>
          </div>
          <button className="btn" onClick={() => clearConsoleAndRuntime()}>
            Clear console
          </button>
          <button
            className={'btn ' + (inspectEnabled ? 'btnPrimary' : '')}
            onClick={() => setInspectEnabled((v) => !v)}
            disabled={previewEngineMode === 'server'}
            title={
              previewEngineMode === 'server'
                ? 'Inspect доступен только в режиме Static'
                : 'Click any element inside preview to inspect'
            }
          >
            Inspect
          </button>
          <button
            className="btn"
            onClick={() => {
              const el = previewFrameRef.current
              if (!el) return
              void el.requestFullscreen?.()
            }}
            title="Fullscreen preview"
          >
            Fullscreen
          </button>
          {browserIsolationBlocked ? (
            <button
              type="button"
              className="btn btnPrimary"
              title="Справка по COOP/COEP и WebContainer"
              onClick={() => setIsolationGuideOpen(true)}
            >
              Fix Isolation Guide
            </button>
          ) : null}
        </div>
      </div>

      <div className="previewEngineBar">
        <button
          type="button"
          className={'btn ' + (previewEngineMode === 'static' ? 'btnPrimary' : '')}
          onClick={() => {
            stopWebContainerServer()
            setPreviewEngineMode('static')
          }}
        >
          Static
        </button>
        <button
          type="button"
          className={'btn ' + (previewEngineMode === 'server' ? 'btnPrimary' : '')}
          onClick={() => setPreviewEngineMode('server')}
        >
          Server
        </button>
        {previewEngineMode === 'server' ? (
          <>
            <button
              type="button"
              className="btn btnPrimary transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95"
              disabled={busy || !rootId}
              onClick={() => void runWebContainerServer(nodes, rootId)}
            >
              Run Server
            </button>
            <button
              type="button"
              className="btn transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95"
              disabled={!canStop}
              onClick={() => stopWebContainerServer()}
            >
              Stop Server
            </button>
            <span
              className={
                'previewServerStatusPill ' + statusPillClass(serverStatus)
              }
              title="Статус Node/WebContainer"
            >
              {statusText(serverStatus)}
            </span>
          </>
        ) : null}
      </div>

      <div className="panelBody">
        {inspectInfo && previewEngineMode === 'static' ? (
          <div className="inspectorBox">
            <div style={{ fontWeight: 900, marginBottom: 6, color: 'var(--text)' }}>Inspector</div>
            <div style={{ marginBottom: 6 }}>
              <span className="muted">Selector:</span>{' '}
              <span style={{ fontFamily: 'var(--mono)' }}>{inspectInfo.selector}</span>
            </div>
            <div style={{ marginBottom: 6 }}>
              <span className="muted">Tag:</span>{' '}
              <span style={{ fontFamily: 'var(--mono)' }}>{inspectInfo.tag}</span>
              <span className="muted"> • ID:</span>{' '}
              <span style={{ fontFamily: 'var(--mono)' }}>{inspectInfo.id || '—'}</span>
            </div>
            {Object.keys(inspectInfo.styles).length ? (
              <pre className="inspectorStyles">
                {Object.entries(inspectInfo.styles)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join('\n')}
              </pre>
            ) : null}
          </div>
        ) : null}

        {previewEngineMode === 'server' && !serverPreviewUrl ? (
          <div className="previewServerPlaceholder" role="status">
            {busy
              ? 'Запуск WebContainer… Дождитесь URL превью (событие server-ready).'
              : serverStatus === 'error'
                ? 'Ошибка запуска. Смотрите вкладку Terminal ([SYSTEM]).'
                : 'Нажмите «Run Server», чтобы смонтировать проект и запустить Node.'}
          </div>
        ) : null}

        {previewEngineMode === 'server' && serverPreviewUrl ? (
          <div
            className="mx-auto h-full min-h-0 flex flex-col transition-all duration-300 ease-out"
            style={{ width: frameWidth }}
          >
            <iframe
              key={serverPreviewUrl}
              className="previewIframe w-full flex-1"
              sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
              src={serverPreviewUrl}
              title="server preview"
              ref={previewFrameRef}
            />
          </div>
        ) : null}

        {previewEngineMode === 'static' ? (
          <div
            className="mx-auto h-full min-h-0 flex flex-col transition-all duration-300 ease-out"
            style={{ width: frameWidth }}
          >
            <iframe
              className="previewIframe w-full flex-1"
              sandbox="allow-scripts allow-forms"
              srcDoc={previewSrcDoc}
              title="preview"
              ref={previewFrameRef}
            />
          </div>
        ) : null}
      </div>

      <IsolationGuideModal open={isolationGuideOpen} onClose={() => setIsolationGuideOpen(false)} />
    </aside>
  )
}
