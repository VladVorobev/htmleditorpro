import type { ProjectNode } from '../types/project'
import { defaultContent, now, uid } from './projectUtils'

export function buildInitialProject(): {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expanded: string[]
} {
  const rootId = uid()
  const indexId = uid()
  const cssId = uid()
  const jsId = uid()
  const readmeId = uid()
  const nodes: ProjectNode[] = [
    {
      id: rootId,
      kind: 'folder',
      name: 'root',
      parentId: null,
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: indexId,
      kind: 'file',
      name: 'index.html',
      parentId: rootId,
      fileType: 'html',
      content: defaultContent('index.html', 'html'),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: cssId,
      kind: 'file',
      name: 'style.css',
      parentId: rootId,
      fileType: 'css',
      content: defaultContent('style.css', 'css'),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: jsId,
      kind: 'file',
      name: 'script.js',
      parentId: rootId,
      fileType: 'js',
      content: defaultContent('script.js', 'js'),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: readmeId,
      kind: 'file',
      name: 'README.md',
      parentId: rootId,
      fileType: 'md',
      content:
        '# HTML‑редактор (диплом)\n\nЭто проект‑редактор для создания WEB‑страниц.\n\n- File tree + tabs\n- Monaco editor\n- Live preview (iframe)\n- Console + Problems\n- Export ZIP\n- AI helper\n',
      createdAt: now(),
      updatedAt: now(),
    },
  ]
  return {
    projectName: 'My Website',
    nodes,
    rootId,
    currentFileId: indexId,
    openTabs: [indexId],
    expanded: [rootId],
  }
}
