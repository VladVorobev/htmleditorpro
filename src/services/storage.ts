import { del, get, set } from 'idb-keyval'
import type { EditorSettings, ProjectNode } from '../types/project'
import { STORAGE_LOCAL_GUEST_KEY } from '../constants'

export type StoredProject = {
  projectName?: string
  nodes?: ProjectNode[]
  rootId?: string
  currentFileId?: string
  openTabs?: string[]
  expanded?: string[]
  entryHtmlId?: string
  editorSettings?: Partial<EditorSettings>
  appTheme?: 'dark' | 'light'
}

export async function loadProjectFromStorageByKey(key: string): Promise<unknown> {
  return get(key)
}

export async function saveProjectToStorageByKey(
  key: string,
  payload: {
    projectName: string
    nodes: ProjectNode[]
    rootId: string
    currentFileId: string
    openTabs: string[]
    expanded: string[]
    entryHtmlId: string
    editorSettings: EditorSettings
    appTheme: 'dark' | 'light'
  },
) {
  return set(key, payload)
}

export async function clearProjectStorageByKey(key: string) {
  return del(key)
}

/** Гостевой ключ по умолчанию. */
export async function loadGuestProjectFromStorage(): Promise<unknown> {
  return get(STORAGE_LOCAL_GUEST_KEY)
}

export async function saveGuestProjectToStorage(payload: {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expanded: string[]
  entryHtmlId: string
  editorSettings: EditorSettings
  appTheme: 'dark' | 'light'
}) {
  return set(STORAGE_LOCAL_GUEST_KEY, payload)
}

export async function clearGuestProjectStorage() {
  return del(STORAGE_LOCAL_GUEST_KEY)
}

