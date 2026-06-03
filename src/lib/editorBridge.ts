/** Регистрируется из Monaco onMount; читает текущее выделение в редакторе. */
type SelectionReader = () => string

let readSelection: SelectionReader | null = null

export function registerMonacoSelectionReader(fn: SelectionReader | null) {
  readSelection = fn
}

export function getEditorSelectedText(): string {
  try {
    return readSelection?.() ?? ''
  } catch {
    return ''
  }
}
