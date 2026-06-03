import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { syncProjectFilesToWebContainer } from '../services/webcontainer'
import { useProjectStore } from '../store/projectStore'
import { useWebcontainerPreviewStore } from '../store/webcontainerPreviewStore'

const SYNC_MS = 450

/**
 * Дебаунс-синхронизация дерева проекта в WebContainer (после первого mount).
 */
export function useWebContainerProjectSync() {
  const { nodes, rootId, hydrated } = useProjectStore(
    useShallow((s) => ({
      nodes: s.nodes,
      rootId: s.rootId,
      hydrated: s.hydrated,
    })),
  )
  const previewEngineMode = useWebcontainerPreviewStore((s) => s.previewEngineMode)
  const serverStatus = useWebcontainerPreviewStore((s) => s.serverStatus)

  useEffect(() => {
    if (!hydrated || !rootId) return
    if (previewEngineMode !== 'server') return
    if (serverStatus === 'installing') return

    const t = setTimeout(() => {
      void syncProjectFilesToWebContainer(nodes, rootId)
    }, SYNC_MS)
    return () => clearTimeout(t)
  }, [nodes, rootId, hydrated, previewEngineMode, serverStatus])
}
