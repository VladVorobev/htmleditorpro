export type NodeKind = 'folder' | 'file'
export type FileType = 'html' | 'css' | 'js' | 'json' | 'md' | 'svg' | 'txt' | 'image' | 'document'

export type ProjectNode = {
  id: string
  kind: NodeKind
  name: string
  parentId: string | null
  fileType?: FileType
  content?: string
  createdAt: number
  updatedAt: number
}

export type Diagnostic = {
  id: string
  fileId: string
  severity: 'error' | 'warning' | 'info'
  source: 'syntax' | 'runtime' | 'preview'
  message: string
  line: number
  column: number
}

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  text: string
  createdAt: number
}

export type EditorSettings = {
  monacoTheme: 'vs-dark' | 'vs-light'
  editorWordWrap: boolean
  editorMinimap: boolean
  editorFontSize: number
  editorFontFamily: 'monospace' | 'system' | 'custom'
  autoFormatOnSave: boolean
}

export type ProjectSnapshot = {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expanded: string[]
  entryHtmlId: string
  editorSettings: EditorSettings
  appTheme: 'dark' | 'light'
  /** null — гостевой режим (нет строки в Supabase) */
  currentProjectId: string | null
}

export type InspectInfo = {
  selector: string
  tag: string
  id: string
  className: string
  styles: Record<string, string>
}
