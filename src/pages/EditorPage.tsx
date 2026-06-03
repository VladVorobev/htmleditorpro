import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { SESSION_LEARN_IMPORT } from '../constants'
import { useProject, type UseProjectMode } from '../hooks/useProject'
import { installBrowserConsolePatch } from '../lib/patchBrowserConsole'
import { teardownWebContainerSession } from '../services/webcontainer'
import { useProjectStore } from '../store/projectStore'
import { AiAssistant } from '../components/AiAssistant'
import { Editor } from '../components/Editor'
import { EditorBottomPanel } from '../components/EditorBottomPanel'
import { FileTree } from '../components/FileTree'
import { GuestBanner } from '../components/GuestBanner'
import { EditorFooterBar } from '../components/EditorFooterBar'
import { HelpModal } from '../components/HelpModal'
import { SupabaseDevBanner } from '../components/SupabaseDevBanner'
import { Preview } from '../components/Preview'
import { Toolbar } from '../components/Toolbar'

function EditorLayout({ mode }: { mode: UseProjectMode }) {
  const { previewFrameRef, undoProjectChange, redoProjectChange } = useProject(mode)
  const hydrated = useProjectStore((s) => s.hydrated)
  const [helpOpen, setHelpOpen] = useState(false)
  const [leftW, setLeftW] = useState(320)
  const [rightW, setRightW] = useState(520)
  const dragRef = useRef<null | { which: 'left' | 'right'; startX: number; startLeft: number; startRight: number }>(null)

  const gridTemplateColumns = useMemo(
    () => `${leftW}px 6px 1fr 6px ${rightW}px`,
    [leftW, rightW],
  )

  useEffect(() => {
    const uninstall = installBrowserConsolePatch()
    return () => {
      uninstall()
      teardownWebContainerSession()
    }
  }, [])

  useEffect(() => {
    const onMove = (ev: MouseEvent) => {
      const d = dragRef.current
      if (!d) return
      const dx = ev.clientX - d.startX
      const minLeft = 240
      const maxLeft = 520
      const minRight = 320
      const maxRight = 920
      if (d.which === 'left') {
        setLeftW(Math.max(minLeft, Math.min(maxLeft, d.startLeft + dx)))
      } else {
        setRightW(Math.max(minRight, Math.min(maxRight, d.startRight - dx)))
      }
    }
    const onUp = () => {
      if (!dragRef.current) return
      dragRef.current = null
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  if (mode.kind === 'cloud' && !hydrated) {
    return (
      <div className="editorLoading" role="status">
        Загрузка проекта…
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <Toolbar onUndo={undoProjectChange} onRedo={redoProjectChange} onOpenHelp={() => setHelpOpen(true)} />
      </header>

      <SupabaseDevBanner />
      <GuestBanner />

      <main
        className="layout"
        style={{
          gridTemplateColumns,
          gap: 0,
        }}
      >
        <FileTree />
        <div
          className="h-full w-[6px] cursor-col-resize bg-transparent hover:bg-white/5"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize file tree"
          onMouseDown={(e) => {
            e.preventDefault()
            dragRef.current = { which: 'left', startX: e.clientX, startLeft: leftW, startRight: rightW }
            document.body.style.cursor = 'col-resize'
            document.body.style.userSelect = 'none'
          }}
        />
        <Editor />
        <div
          className="h-full w-[6px] cursor-col-resize bg-transparent hover:bg-white/5"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize preview"
          onMouseDown={(e) => {
            e.preventDefault()
            dragRef.current = { which: 'right', startX: e.clientX, startLeft: leftW, startRight: rightW }
            document.body.style.cursor = 'col-resize'
            document.body.style.userSelect = 'none'
          }}
        />
        <Preview previewFrameRef={previewFrameRef} />
      </main>

      <EditorBottomPanel />

      <EditorFooterBar />

      <AiAssistant />

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  )
}

export function EditorPage() {
  const { projectId } = useParams<{ projectId?: string }>()
  const { pathname } = useLocation()
  const guestSandboxPath = pathname.endsWith('/editor/guest')
  const { user, isConfigured, loading } = useAuth()
  const pendingLearnImport =
    typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SESSION_LEARN_IMPORT) !== null

  if (
    !loading &&
    user &&
    isConfigured &&
    !projectId &&
    !guestSandboxPath &&
    !pendingLearnImport
  ) {
    return <Navigate to="/dashboard" replace />
  }

  const mode: UseProjectMode =
    projectId && !guestSandboxPath ? { kind: 'cloud', projectId } : { kind: 'guest' }

  return <EditorLayout mode={mode} />
}
