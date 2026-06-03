import { useEffect, useRef, useState } from 'react'
import { ProblemsPanel } from './ProblemsPanel'
import { Terminal } from './Terminal'

type BottomTab = 'problems' | 'terminal'

const DEFAULT_H = 240
const MIN_H = 120
const MAX_FRAC = 0.65

export function EditorBottomPanel() {
  const [tab, setTab] = useState<BottomTab>('problems')
  const [height, setHeight] = useState(DEFAULT_H)
  const dragRef = useRef<{ startY: number; startH: number } | null>(null)

  const activeListenersRef = useRef<{
    move: (e: MouseEvent) => void
    up: () => void
  } | null>(null)

  const onResizeMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    dragRef.current = { startY: e.clientY, startH: height }
    document.body.style.cursor = 'row-resize'
    document.body.style.userSelect = 'none'

    const onMove = (ev: MouseEvent) => {
      const d = dragRef.current
      if (!d) return
      const delta = d.startY - ev.clientY
      const maxH = window.innerHeight * MAX_FRAC
      setHeight(Math.min(maxH, Math.max(MIN_H, d.startH + delta)))
    }

    const onUp = () => {
      dragRef.current = null
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      activeListenersRef.current = null
    }

    activeListenersRef.current = { move: onMove, up: onUp }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  useEffect(() => {
    return () => {
      const L = activeListenersRef.current
      if (L) {
        window.removeEventListener('mousemove', L.move)
        window.removeEventListener('mouseup', L.up)
      }
      dragRef.current = null
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [])

  return (
    <section
      className="splitBottom editorBottomDock"
      style={{ flex: `0 0 ${height}px`, height }}
    >
      <div
        className="splitBottomResizeHandle"
        onMouseDown={onResizeMouseDown}
        role="separator"
        aria-orientation="horizontal"
        aria-label="Изменить высоту панели"
      />
      <div className="splitBottomTabs">
        <button
          type="button"
          className={'splitBottomTab ' + (tab === 'problems' ? 'splitBottomTabActive' : '')}
          onClick={() => setTab('problems')}
        >
          Problems
        </button>
        <button
          type="button"
          className={'splitBottomTab ' + (tab === 'terminal' ? 'splitBottomTabActive' : '')}
          onClick={() => setTab('terminal')}
        >
          Terminal
        </button>
      </div>
      <div className="splitBottomBody">
        {tab === 'problems' ? (
          <div className="bottomTabPane bottomTabPaneProblems" key="problems">
            <ProblemsPanel />
          </div>
        ) : (
          <div className="bottomTabPane bottomTabPaneTerminal" key="terminal">
            <Terminal />
          </div>
        )}
      </div>
    </section>
  )
}
