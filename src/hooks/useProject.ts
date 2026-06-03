import { useCallback, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useShallow } from 'zustand/react/shallow'
import {
  PREVIEW_DEBOUNCE_MS,
  SESSION_LEARN_IMPORT,
  STORAGE_IDB_KEY,
  STORAGE_LOCAL_GUEST_KEY,
  storageKeyForCloudProject,
  WELCOME_DEMO_STORAGE_KEY,
} from '../constants'
import { buildDemoFullstackProject } from '../lib/initDemoProject'
import { computeDiagnostics } from '../lib/diagnostics'
import { buildPreviewSrcDoc } from '../lib/preview'
import type { Diagnostic } from '../types/project'
import { uid } from '../lib/projectUtils'
import {
  clearProjectStorageByKey,
  loadProjectFromStorageByKey,
  saveProjectToStorageByKey,
  type StoredProject,
} from '../services/storage'
import type { LearnImportPayload } from '../lib/learnBootstrap'
import { useAiAssistantStore } from '../store/aiAssistantStore'
import { snapshotFromState, useProjectStore } from '../store/projectStore'
import { appendTerminalLog } from '../store/terminalStore'

export type UseProjectMode = { kind: 'guest' } | { kind: 'cloud'; projectId: string }

function localPersistenceKey(state: { currentProjectId: string | null }): string {
  if (state.currentProjectId) return storageKeyForCloudProject(state.currentProjectId)
  return STORAGE_LOCAL_GUEST_KEY
}

/**
 * Побочные эффекты проекта: IndexedDB (по ключу гостя или cloud id), preview, Undo/Redo, Ctrl+S.
 */
export function useProject(mode: UseProjectMode) {
  const navigate = useNavigate()
  const previewFrameRef = useRef<HTMLIFrameElement | null>(null)
  const pastRef = useRef<ReturnType<typeof snapshotFromState>[]>([])
  const futureRef = useRef<ReturnType<typeof snapshotFromState>[]>([])
  const lastSnapshotRef = useRef<ReturnType<typeof snapshotFromState> | null>(null)
  const isRestoringRef = useRef(false)

  const previewInputs = useProjectStore(
    useShallow((s) => ({
      nodes: s.nodes,
      entryHtmlId: s.entryHtmlId,
      currentFileId: s.currentFileId,
    })),
  )

  const currentNode = useProjectStore((s) => s.nodes.find((n) => n.id === s.currentFileId) ?? null)

  const inspectEnabled = useProjectStore((s) => s.inspectEnabled)
  const previewSrcDoc = useProjectStore((s) => s.previewSrcDoc)

  const autoFormatOnSave = useProjectStore((s) => s.editorSettings.autoFormatOnSave)
  const currentFileId = useProjectStore((s) => s.currentFileId)
  const entryHtmlId = useProjectStore((s) => s.entryHtmlId)
  const appTheme = useProjectStore((s) => s.appTheme)
  const hydrated = useProjectStore((s) => s.hydrated)
  const editorNonce = useProjectStore((s) => s.editorNonce)
  const cloudProjectId = mode.kind === 'cloud' ? mode.projectId : null

  useEffect(() => {
    if (!hydrated) return
    pastRef.current = []
    futureRef.current = []
    lastSnapshotRef.current = snapshotFromState(useProjectStore.getState())
  }, [editorNonce, hydrated])

  // Гостевая загрузка
  useEffect(() => {
    if (mode.kind !== 'guest') return
    let cancelled = false
    pastRef.current = []
    futureRef.current = []
    lastSnapshotRef.current = null
    useProjectStore.setState({ hydrated: false, currentProjectId: null })

    void (async () => {
      const learnRaw = sessionStorage.getItem(SESSION_LEARN_IMPORT)
      if (learnRaw) {
        try {
          const parsed = JSON.parse(learnRaw) as LearnImportPayload
          if (parsed.nodes?.length && parsed.rootId && parsed.currentFileId) {
            useProjectStore.getState().loadPersistedProject({
              projectName: parsed.projectName,
              nodes: parsed.nodes,
              rootId: parsed.rootId,
              currentFileId: parsed.currentFileId,
              openTabs: parsed.openTabs,
              expanded: parsed.expanded,
              entryHtmlId: parsed.entryHtmlId,
            })
            useAiAssistantStore.getState().initWelcome()
            if (!cancelled) {
              sessionStorage.removeItem(SESSION_LEARN_IMPORT)
              useProjectStore.getState().setHydrated(true)
              lastSnapshotRef.current = snapshotFromState(useProjectStore.getState())
            }
            return
          }
        } catch {
          sessionStorage.removeItem(SESSION_LEARN_IMPORT)
        }
      }

      let stored = (await loadProjectFromStorageByKey(STORAGE_LOCAL_GUEST_KEY)) as StoredProject | undefined
      if (!stored?.nodes?.length || !stored?.rootId || !stored?.currentFileId) {
        const legacy = (await loadProjectFromStorageByKey(STORAGE_IDB_KEY)) as StoredProject | undefined
        if (legacy?.nodes?.length && legacy?.rootId && legacy?.currentFileId) {
          const es = useProjectStore.getState().editorSettings
          await saveProjectToStorageByKey(STORAGE_LOCAL_GUEST_KEY, {
            projectName: legacy.projectName ?? 'My Website',
            nodes: legacy.nodes,
            rootId: legacy.rootId,
            currentFileId: legacy.currentFileId,
            openTabs: legacy.openTabs ?? [legacy.currentFileId],
            expanded: legacy.expanded ?? [legacy.rootId],
            entryHtmlId: legacy.entryHtmlId ?? legacy.currentFileId,
            editorSettings: { ...es, ...legacy.editorSettings },
            appTheme: legacy.appTheme ?? 'dark',
          })
          await clearProjectStorageByKey(STORAGE_IDB_KEY)
          stored = legacy
        }
      }

      if (cancelled) return

      if (stored?.nodes && stored.rootId && stored.currentFileId) {
        useProjectStore.getState().loadPersistedProject({
          projectName: stored.projectName,
          nodes: stored.nodes,
          rootId: stored.rootId,
          currentFileId: stored.currentFileId,
          openTabs: stored.openTabs,
          expanded: stored.expanded,
          entryHtmlId: stored.entryHtmlId,
          editorSettings: stored.editorSettings,
          appTheme: stored.appTheme,
        })
      } else {
        const welcomeDone =
          typeof localStorage !== 'undefined' &&
          localStorage.getItem(WELCOME_DEMO_STORAGE_KEY) === '1'
        if (!welcomeDone) {
          const demo = buildDemoFullstackProject()
          useProjectStore.getState().loadPersistedProject({
            projectName: demo.projectName,
            nodes: demo.nodes,
            rootId: demo.rootId,
            currentFileId: demo.currentFileId,
            openTabs: demo.openTabs,
            expanded: demo.expanded,
            entryHtmlId: demo.entryHtmlId,
          })
          localStorage.setItem(WELCOME_DEMO_STORAGE_KEY, '1')
        } else {
          useProjectStore.getState().bootstrapEmpty()
        }
      }

      useAiAssistantStore.getState().initWelcome()
      if (cancelled) return
      useProjectStore.getState().setHydrated(true)
      lastSnapshotRef.current = snapshotFromState(useProjectStore.getState())
    })()

    return () => {
      cancelled = true
    }
  }, [mode.kind])

  // Облачный проект по id (смена маршрута полностью перезагружает состояние)
  useEffect(() => {
    if (!cloudProjectId) return
    let cancelled = false
    pastRef.current = []
    futureRef.current = []
    lastSnapshotRef.current = null
    useProjectStore.setState({ hydrated: false })

    void (async () => {
      try {
        await useProjectStore.getState().loadProject(cloudProjectId)
      } catch (e) {
        console.error(e)
        if (!cancelled) navigate('/dashboard', { replace: true })
        return
      }
      if (cancelled) return
      useAiAssistantStore.getState().initWelcome()
      useProjectStore.getState().setHydrated(true)
      appendTerminalLog('info', 'Supabase sync active')
      lastSnapshotRef.current = snapshotFromState(useProjectStore.getState())
    })()

    return () => {
      cancelled = true
    }
  }, [cloudProjectId, navigate])

  // Persist (debounced)
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const unsub = useProjectStore.subscribe((state) => {
      if (!state.hydrated || !state.nodes.length || !state.rootId) return
      const key = localPersistenceKey(state)
      clearTimeout(t)
      useProjectStore.getState().setLocalPersistenceSyncing(true)
      t = setTimeout(() => {
        void saveProjectToStorageByKey(key, {
          projectName: state.projectName,
          nodes: state.nodes,
          rootId: state.rootId,
          currentFileId: state.currentFileId,
          openTabs: state.openTabs,
          expanded: state.expandedIds,
          entryHtmlId: state.entryHtmlId,
          editorSettings: state.editorSettings,
          appTheme: state.appTheme,
        }).finally(() => {
          useProjectStore.getState().setLocalPersistenceSyncing(false)
        })
      }, 400)
    })
    return () => {
      clearTimeout(t)
      unsub()
    }
  }, [])

  // Undo stack
  useEffect(() => {
    return useProjectStore.subscribe((state) => {
      if (!state.hydrated || !state.nodes.length || !state.rootId) return
      const current = snapshotFromState(state)
      const prev = lastSnapshotRef.current

      if (!prev) {
        lastSnapshotRef.current = current
        return
      }

      if (isRestoringRef.current) {
        lastSnapshotRef.current = current
        return
      }

      if (JSON.stringify(prev) === JSON.stringify(current)) return

      pastRef.current = [...pastRef.current, prev].slice(-100)
      futureRef.current = []
      lastSnapshotRef.current = current
    })
  }, [])

  // Preview srcDoc debounce
  useEffect(() => {
    const t = setTimeout(() => {
      const { nodes, entryHtmlId: entry, currentFileId: cur } = previewInputs
      if (!nodes.length || !entry || !cur) {
        useProjectStore.getState().setPreviewSrcDoc('')
        return
      }
      useProjectStore.getState().setPreviewSrcDoc(buildPreviewSrcDoc(nodes, entry, cur))
    }, PREVIEW_DEBOUNCE_MS)
    return () => clearTimeout(t)
  }, [previewInputs])

  // Syntax diagnostics
  useEffect(() => {
    if (!currentNode) return
    const t = setTimeout(() => {
      useProjectStore.getState().setDiagnostics(computeDiagnostics(currentNode))
    }, 250)
    return () => clearTimeout(t)
  }, [currentNode])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', appTheme)
  }, [appTheme])

  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      const d = ev.data as unknown
      if (!d || typeof d !== 'object') return
      const data = d as {
        type?: string
        level?: string
        payload?: unknown
        href?: string
        selector?: string
        tag?: string
        className?: string
        id?: string
        styles?: Record<string, string>
      }
      if (data.type === 'he-console') {
        const level = String(data.level ?? 'log')
        const payload = Array.isArray(data.payload) ? data.payload : []
        const ts = new Date().toLocaleTimeString()
        const line = `[${ts}] ${level}: ${payload.join(' | ')}`
        const termType =
          level === 'error' ? 'error' : level === 'warn' ? 'warn' : ('info' as const)
        appendTerminalLog(termType, line)

        const asText = payload.map((p) => String(p)).join(' | ')
        const pos = (() => {
          const m = asText.match(/:(\d+):(\d+)\b/)
          if (!m) return { line: 1, column: 1 }
          return { line: Number(m[1]), column: Number(m[2]) }
        })()

        if (level === 'error' || level === 'warn') {
          const severity: Diagnostic['severity'] = level === 'error' ? 'error' : 'warning'
          const s = useProjectStore.getState()
          const fileIdForDiag = s.currentFileId || s.entryHtmlId
          useProjectStore.getState().pushRuntimeDiagnostic({
            id: uid(),
            fileId: fileIdForDiag,
            severity,
            source: 'runtime',
            message: asText,
            line: pos.line,
            column: pos.column,
          })
        }
      } else if (data.type === 'he-navigate') {
        const href = String(data.href ?? '')
        const targetName = href.split('/').slice(-1)[0]
        useProjectStore.getState().navigatePreviewToHtml(targetName)
      } else if (data.type === 'he-inspected') {
        if (!data.selector) return
        useProjectStore.getState().setInspectInfo({
          selector: String(data.selector),
          tag: String(data.tag ?? ''),
          id: String(data.id ?? ''),
          className: String(data.className ?? ''),
          styles: (data.styles ?? {}) as Record<string, string>,
        })
      }
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [])

  useEffect(() => {
    try {
      previewFrameRef.current?.contentWindow?.postMessage({ type: 'he-inspect', enabled: inspectEnabled }, '*')
    } catch {
      // iframe reloading
    }
  }, [previewSrcDoc, inspectEnabled])

  useEffect(() => {
    const onDragOver = (e: DragEvent) => {
      e.preventDefault()
    }
    const onDrop = async (e: DragEvent) => {
      e.preventDefault()
      const list = Array.from(e.dataTransfer?.files ?? [])
      if (!list.length) return
      await useProjectStore.getState().addDroppedFilesToRoot(list)
    }
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('drop', onDrop)
    return () => {
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('drop', onDrop)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isS = e.key.toLowerCase() === 's'
      if (!isS) return
      if (!(e.ctrlKey || e.metaKey)) return
      e.preventDefault()

      const s = useProjectStore.getState()
      const fileIdForDiag = s.currentFileId || s.entryHtmlId
      if (!s.editorSettings.autoFormatOnSave) {
        const diag: Diagnostic = {
          id: uid(),
          fileId: fileIdForDiag,
          severity: 'info',
          source: 'runtime',
          message: 'Ctrl+S: auto-format отключён. Используйте кнопку "Format".',
          line: 1,
          column: 1,
        }
        useProjectStore.getState().pushRuntimeDiagnostic(diag)
        return
      }

      void s.formatCurrentFile()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [autoFormatOnSave, currentFileId, entryHtmlId])

  const undoProjectChange = useCallback(() => {
    const prev = pastRef.current[pastRef.current.length - 1]
    if (!prev) return
    const current = snapshotFromState(useProjectStore.getState())
    futureRef.current = [...futureRef.current, current].slice(-100)
    pastRef.current = pastRef.current.slice(0, -1)
    isRestoringRef.current = true
    lastSnapshotRef.current = prev
    useProjectStore.getState().restoreFromSnapshot(prev)
    setTimeout(() => {
      isRestoringRef.current = false
    }, 0)
  }, [])

  const redoProjectChange = useCallback(() => {
    const next = futureRef.current[futureRef.current.length - 1]
    if (!next) return
    const current = snapshotFromState(useProjectStore.getState())
    pastRef.current = [...pastRef.current, current].slice(-100)
    futureRef.current = futureRef.current.slice(0, -1)
    isRestoringRef.current = true
    lastSnapshotRef.current = next
    useProjectStore.getState().restoreFromSnapshot(next)
    setTimeout(() => {
      isRestoringRef.current = false
    }, 0)
  }, [])

  return { previewFrameRef, undoProjectChange, redoProjectChange }
}
