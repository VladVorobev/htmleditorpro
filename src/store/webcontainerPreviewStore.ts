import { create } from 'zustand'

export type PreviewEngineMode = 'static' | 'server'

export type WebContainerServerStatus =
  | 'idle'
  | 'starting'
  | 'installing'
  | 'running'
  | 'stopped'
  | 'error'

type State = {
  previewEngineMode: PreviewEngineMode
  serverStatus: WebContainerServerStatus
  serverPreviewUrl: string | null
  /** true, если window.crossOriginIsolated === false (WebContainer не сможет загрузиться). */
  browserIsolationBlocked: boolean
}

type Actions = {
  setPreviewEngineMode: (m: PreviewEngineMode) => void
  setServerStatus: (s: WebContainerServerStatus) => void
  setServerPreviewUrl: (url: string | null) => void
  setBrowserIsolationBlocked: (v: boolean) => void
  resetServerSessionState: () => void
}

export const useWebcontainerPreviewStore = create<State & Actions>()((set) => ({
  previewEngineMode: 'static',
  serverStatus: 'idle',
  serverPreviewUrl: null,
  browserIsolationBlocked: false,

  setPreviewEngineMode: (previewEngineMode) => set({ previewEngineMode }),

  setServerStatus: (serverStatus) => set({ serverStatus }),

  setServerPreviewUrl: (serverPreviewUrl) => set({ serverPreviewUrl }),

  setBrowserIsolationBlocked: (browserIsolationBlocked) => set({ browserIsolationBlocked }),

  resetServerSessionState: () =>
    set({
      serverStatus: 'idle',
      serverPreviewUrl: null,
    }),
}))
