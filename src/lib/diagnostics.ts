import type { Diagnostic, ProjectNode } from '../types/project'
import { guessFileType, uid } from './projectUtils'

function parseJsSyntax(content: string) {
  new Function(content)
}

function parseJsonSyntax(content: string) {
  JSON.parse(content)
}

function parseCssSyntax(content: string) {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(content)
}

function parseSvgSyntax(content: string) {
  const doc = new DOMParser().parseFromString(content, 'image/svg+xml')
  const err = doc.getElementsByTagName('parsererror')?.[0] || null
  if (err) throw new Error(err.textContent || 'SVG parse error')
}

export function computeDiagnostics(node: ProjectNode): Diagnostic[] {
  if (node.kind !== 'file') return []
  const t = node.fileType ?? guessFileType(node.name)
  const content = node.content ?? ''

  const diags: Diagnostic[] = []
  const push = (d: Omit<Diagnostic, 'id' | 'fileId'>) =>
    diags.push({ ...d, id: uid(), fileId: node.id })

  try {
    if (t === 'js') parseJsSyntax(content)
    if (t === 'json') parseJsonSyntax(content)
    if (t === 'css') parseCssSyntax(content)
    if (t === 'svg') parseSvgSyntax(content)

    if (t === 'js') {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'JS: syntax OK.',
        line: 1,
        column: 1,
      })
    } else if (t === 'json') {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'JSON: syntax OK.',
        line: 1,
        column: 1,
      })
    } else if (t === 'css') {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'CSS: parsed OK.',
        line: 1,
        column: 1,
      })
    } else if (t === 'svg') {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'SVG: parsed OK.',
        line: 1,
        column: 1,
      })
    } else if (t === 'html') {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'HTML: rendered in Live Preview.',
        line: 1,
        column: 1,
      })
    } else if (t === 'md') {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'Markdown: rendered in Live Preview.',
        line: 1,
        column: 1,
      })
    } else {
      push({
        severity: 'info',
        source: 'syntax',
        message: 'No syntax checks for this file type.',
        line: 1,
        column: 1,
      })
    }
  } catch (e) {
    push({
      severity: 'error',
      source: 'syntax',
      message: e instanceof Error ? e.message : String(e),
      line: 1,
      column: 1,
    })
  }

  return diags
}
