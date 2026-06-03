import type { EditorSettings } from '../types/project'

export const DEFAULT_EDITOR_SETTINGS: EditorSettings = {
  monacoTheme: 'vs-dark',
  editorWordWrap: true,
  editorMinimap: true,
  editorFontSize: 13,
  editorFontFamily: 'monospace',
  autoFormatOnSave: true,
}
