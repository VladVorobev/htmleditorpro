import type { EditorSettings, ProjectNode } from './project'

/** Полный снимок проекта для JSONB в Supabase (совпадает с IndexedDB). */
export type CloudProjectPayload = {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expanded: string[]
  entryHtmlId: string
  editorSettings: EditorSettings
  appTheme: 'dark' | 'light'
}

/** Строка в списке Dashboard (метаданные). */
export type CloudProjectListItem = {
  id: string
  name: string
  updated_at: string
  is_public: boolean
}

export type CloudProjectRow = {
  id: string
  user_id: string
  name: string
  payload: CloudProjectPayload
  updated_at: string
  is_public: boolean
}
