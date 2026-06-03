import type { ProjectNode } from '../types/project'
import { guessFileType, now, uid } from './projectUtils'

/** Снимок для sessionStorage → гостевая гидратация редактора */
export type LearnImportPayload = {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expanded: string[]
  entryHtmlId: string
}

export function buildLearnImportPayload(
  projectName: string,
  files: { name: string; content: string }[],
  entryFileName: string,
): LearnImportPayload {
  const rootId = uid()
  const nodes: ProjectNode[] = [
    {
      id: rootId,
      kind: 'folder',
      name: 'root',
      parentId: null,
      createdAt: now(),
      updatedAt: now(),
    },
  ]

  let entryId = ''
  for (const f of files) {
    const id = uid()
    const fileType = guessFileType(f.name)
    nodes.push({
      id,
      kind: 'file',
      name: f.name,
      parentId: rootId,
      fileType,
      content: f.content,
      createdAt: now(),
      updatedAt: now(),
    })
    if (f.name === entryFileName) entryId = id
  }

  const firstFile = nodes.find((n) => n.kind === 'file')
  if (!entryId && firstFile) entryId = firstFile.id

  return {
    projectName,
    nodes,
    rootId,
    currentFileId: entryId,
    openTabs: [entryId],
    expanded: [rootId],
    entryHtmlId: entryId,
  }
}
