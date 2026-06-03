import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import type { ProjectNode } from '../types/project'
import { guessFileType, safeName } from '../lib/projectUtils'

export async function exportProjectZip(projectName: string, nodes: ProjectNode[], rootId: string) {
  const zip = new JSZip()
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const chainParts = (node: ProjectNode) => {
    const parts: string[] = [node.name]
    let cur = node
    while (cur.parentId && byId.get(cur.parentId) && cur.parentId !== rootId) {
      const p = byId.get(cur.parentId)
      if (!p) break
      parts.unshift(p.name)
      cur = p
    }
    return parts
  }

  for (const n of nodes) {
    if (n.kind !== 'file') continue
    const path = chainParts(n).map(safeName).join('/')
    const t = n.fileType ?? guessFileType(n.name)
    if (t === 'image' && (n.content ?? '').startsWith('data:')) {
      const m = (n.content ?? '').match(/^data:([^;]+);base64,(.*)$/)
      if (m) zip.file(path, m[2], { base64: true })
      else zip.file(path, n.content ?? '')
    } else {
      zip.file(path, n.content ?? '')
    }
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `${safeName(projectName || 'project')}.zip`)
}
