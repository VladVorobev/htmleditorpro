import { ShieldAlert, X } from 'lucide-react'
import { useEffect } from 'react'

type IsolationGuideModalProps = {
  open: boolean
  onClose: () => void
}

export function IsolationGuideModal({ open, onClose }: IsolationGuideModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="helpModalBackdrop" role="presentation" onClick={onClose}>
      <div
        className="helpModalPanel isolationGuideModalPanel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="isolation-guide-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="helpModalHeader">
          <div className="helpModalTitleRow">
            <ShieldAlert className="helpModalTitleIcon text-amber-400" aria-hidden />
            <h2 id="isolation-guide-title">Cross-Origin Isolation</h2>
          </div>
          <button type="button" className="btn helpModalClose" onClick={onClose} aria-label="Закрыть">
            <X className="size-5" aria-hidden />
          </button>
        </header>
        <div className="helpModalBody">
          <p>
            WebContainer и <code>SharedArrayBuffer</code> требуют, чтобы страница была в режиме{' '}
            <strong>cross-origin isolated</strong> (заголовки COOP/COEP). Если статус в терминале{' '}
            <strong>BLOCKED</strong>, попробуйте по шагам:
          </p>
          <ol className="isolationGuideList">
            <li>
              Временно <strong>отключите VPN</strong> или режим «Web Protection / Безопасный браузер» — они часто
              снимают или подменяют заголовки.
            </li>
            <li>
              <strong>Очистите кэш</strong> сайта для <code>localhost</code> (или откройте в окне инкогнито) и
              перезапустите <code>npm run dev</code>.
            </li>
            <li>
              Открывайте приложение строго как <code>http://localhost:5173</code> или{' '}
              <code>http://127.0.0.1:5173</code> — не смешивайте origin в одной сессии.
            </li>
            <li>
              Попробуйте другой <strong>браузер на Chromium</strong> (Chrome, Edge, Brave) — WebContainer ориентирован
              на него.
            </li>
          </ol>
          <p className="muted" style={{ marginTop: 12, fontSize: 12 }}>
            Заголовки задаются в <code>vite.config.ts</code> для <code>server</code> и <code>preview</code>.
          </p>
        </div>
      </div>
    </div>
  )
}
