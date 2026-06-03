import { create } from 'zustand'
import type {
  Diagnostic,
  EditorSettings,
  FileType,
  InspectInfo,
  ProjectNode,
  ProjectSnapshot,
} from '../types/project'
import { formatWithPrettier } from '../lib/formatPrettier'
import { buildInitialProject } from '../lib/initialProject'
import { readFileAsDataUrl, readFileAsText } from '../lib/fileReaders'
import { applyProjectTemplateChoice } from '../lib/templates'
import {
  badgeForType,
  defaultContent,
  ext,
  guessFileType,
  isValidProjectName,
  minifyBestEffort,
  now,
  uid,
} from '../lib/projectUtils'
import { exportProjectZip } from '../services/zip'
import {
  clearGuestProjectStorage,
  clearProjectStorageByKey,
} from '../services/storage'
import {
  deleteProjectById,
  fetchProjectById,
  listUserProjects,
  updateProjectById,
} from '../services/cloudProject'
import type { CloudProjectListItem, CloudProjectRow } from '../types/cloud'
import { DEFAULT_EDITOR_SETTINGS } from '../lib/defaultEditorSettings'
import { storageKeyForCloudProject } from '../constants'
import { appendTerminalLog, useTerminalStore } from './terminalStore'

export function snapshotFromState(s: ProjectStoreState): ProjectSnapshot {
  return {
    projectName: s.projectName,
    nodes: s.nodes,
    rootId: s.rootId,
    currentFileId: s.currentFileId,
    openTabs: s.openTabs,
    expanded: s.expandedIds,
    entryHtmlId: s.entryHtmlId,
    editorSettings: s.editorSettings,
    appTheme: s.appTheme,
    currentProjectId: s.currentProjectId,
  }
}

export type ProjectStoreState = {
  hydrated: boolean
  isSidebarVisible: boolean
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  expandedIds: string[]
  currentFileId: string
  openTabs: string[]
  entryHtmlId: string
  editorSettings: EditorSettings
  appTheme: 'dark' | 'light'
  diagnostics: Diagnostic[]
  runtimeDiagnostics: Diagnostic[]
  problemsFilter: 'all' | 'error' | 'warning' | 'info'
  inspectEnabled: boolean
  inspectInfo: InspectInfo | null
  draggedNodeId: string | null
  previewSrcDoc: string
  /** Увеличивается после успешной синхронизации с облаком (индикатор в тулбаре). */
  cloudSyncPulse: number
  /** Открытый проект в Supabase; null — гостевой режим. */
  currentProjectId: string | null
  userProjects: CloudProjectListItem[]
  userProjectsLoading: boolean
  userProjectsError: string | null
  /** Увеличивается при полной подмене payload (облако) — сброс Undo в useProject. */
  editorNonce: number
  /** Дебаунс сохранения в IndexedDB (статус-бар). */
  localPersistenceSyncing: boolean
  /** Ручная операция с облаком (В облако / Из облака). */
  cloudOperationBusy: boolean
}

type ProjectActions = {
  setHydrated: (v: boolean) => void
  bootstrapEmpty: () => void
  loadPersistedProject: (stored: {
    projectName?: string
    nodes: ProjectNode[]
    rootId: string
    currentFileId: string
    openTabs?: string[]
    expanded?: string[]
    entryHtmlId?: string
    editorSettings?: Partial<EditorSettings>
    appTheme?: 'dark' | 'light'
  }) => void
  setProjectName: (name: string) => void
  setNodes: (updater: ProjectNode[] | ((prev: ProjectNode[]) => ProjectNode[])) => void
  setEditorValue: (v: string) => void
  setActiveFile: (fileId: string) => void
  closeTab: (fileId: string) => void
  setEntryHtmlId: (id: string) => void
  toggleSidebarVisibility: () => void
  toggleFolderExpanded: (folderId: string) => void
  addExpandedId: (id: string) => void
  renameNode: (id: string, newName: string) => void
  deleteNode: (id: string) => void
  moveNodeToFolder: (nodeId: string, targetFolderId: string) => void
  createFile: (parentIdArg?: string) => Promise<void>
  createFileFromTemplate: (parentIdArg?: string) => Promise<void>
  uploadFile: (parentIdArg?: string) => Promise<void>
  uploadFolder: (parentIdArg?: string) => Promise<void>
  createFolder: (parentIdArg?: string) => void
  newProjectFromTemplate: () => Promise<void>
  formatCurrentFile: () => Promise<void>
  minifyCurrentFile: () => void
  exportZip: () => Promise<void>
  resetProject: () => Promise<void>
  restoreFromSnapshot: (snap: ProjectSnapshot) => void
  setEditorSettings: (updater: EditorSettings | ((s: EditorSettings) => EditorSettings)) => void
  toggleAppTheme: () => void
  setDiagnostics: (d: Diagnostic[]) => void
  setProblemsFilter: (f: 'all' | 'error' | 'warning' | 'info') => void
  clearConsoleAndRuntime: () => void
  pushRuntimeDiagnostic: (d: Diagnostic) => void
  setRuntimeDiagnostics: (updater: Diagnostic[] | ((p: Diagnostic[]) => Diagnostic[])) => void
  navigatePreviewToHtml: (fileName: string) => void
  setInspectEnabled: (v: boolean | ((p: boolean) => boolean)) => void
  setInspectInfo: (info: InspectInfo | null) => void
  setDraggedNodeId: (id: string | null) => void
  setPreviewSrcDoc: (doc: string) => void
  addDroppedFilesToRoot: (files: File[]) => Promise<void>
  addDroppedFilesToFolder: (files: File[], parentId: string) => Promise<void>
  incrementCloudSyncPulse: () => void
  applyCloudProjectRow: (row: CloudProjectRow) => void
  fetchUserProjects: (userId: string) => Promise<void>
  loadProject: (projectId: string) => Promise<void>
  deleteProject: (userId: string, projectId: string) => Promise<void>
  saveToCloud: () => Promise<void>
  setLocalPersistenceSyncing: (v: boolean) => void
  setCloudOperationBusy: (v: boolean) => void
}

const isDescendantOf = (nodes: ProjectNode[], parentId: string, maybeChildId: string) => {
  let cur = nodes.find((n) => n.id === maybeChildId) || null
  while (cur?.parentId) {
    if (cur.parentId === parentId) return true
    cur = nodes.find((n) => n.id === cur?.parentId) || null
  }
  return false
}

export const useProjectStore = create<ProjectStoreState & ProjectActions>()((set, get) => ({
  isSidebarVisible: true,
  hydrated: false,
  projectName: 'My Website',
  nodes: [],
  rootId: '',
  expandedIds: [],
  currentFileId: '',
  openTabs: [],
  entryHtmlId: '',
  editorSettings: DEFAULT_EDITOR_SETTINGS,
  appTheme: 'dark',
  diagnostics: [],
  runtimeDiagnostics: [],
  problemsFilter: 'all',
  inspectEnabled: false,
  inspectInfo: null,
  draggedNodeId: null,
  previewSrcDoc: '',
  cloudSyncPulse: 0,
  currentProjectId: null,
  userProjects: [],
  userProjectsLoading: false,
  userProjectsError: null,
  editorNonce: 0,
  localPersistenceSyncing: false,
  cloudOperationBusy: false,

  setLocalPersistenceSyncing: (localPersistenceSyncing) => {
    const current = get().localPersistenceSyncing
    if (current === localPersistenceSyncing) return
    set({ localPersistenceSyncing })
  },
  setCloudOperationBusy: (cloudOperationBusy) => set({ cloudOperationBusy }),

  toggleSidebarVisibility: () => set((s) => ({ isSidebarVisible: !s.isSidebarVisible })),

  addDroppedFilesToFolder: async (files, parentId) => {
    const { nodes } = get()
    if (!parentId) return

    // Check if files have webkitRelativePath (folder structure)
    const hasFolderStructure = files.some(file => file.webkitRelativePath)
    
    if (hasFolderStructure) {
      // Use the same logic as uploadFolder for folder structure
      const folderMap = new Map<string, string>() // path -> folderId
      
      // Sort files by path depth to ensure parent folders are created first
      files.sort((a, b) => {
        const aDepth = (a.webkitRelativePath || '').split('/').length
        const bDepth = (b.webkitRelativePath || '').split('/').length
        return aDepth - bDepth
      })

      for (const file of files) {
        const relativePath = file.webkitRelativePath || file.name
        const pathParts = relativePath.split('/')
        
        // Create folder structure if needed
        let currentParentId = parentId
        for (let i = 0; i < pathParts.length - 1; i++) {
          const folderPath = pathParts.slice(0, i + 1).join('/')
          
          if (!folderMap.has(folderPath)) {
            const folderName = pathParts[i]
            
            // Check if folder already exists
            const existingFolder = nodes.find(n => 
              n.parentId === currentParentId && 
              n.name === folderName && 
              n.kind === 'folder'
            )
            
            if (existingFolder) {
              folderMap.set(folderPath, existingFolder.id)
              currentParentId = existingFolder.id
            } else {
              // Create new folder
              const folderId = uid()
              set((s) => ({
                nodes: [
                  ...s.nodes,
                  {
                    id: folderId,
                    kind: 'folder',
                    name: folderName,
                    parentId: currentParentId,
                    createdAt: now(),
                    updatedAt: now(),
                  },
                ],
              }))
              folderMap.set(folderPath, folderId)
              currentParentId = folderId
            }
          } else {
            currentParentId = folderMap.get(folderPath)!
          }
        }
        
        // Create file
        const fileName = pathParts[pathParts.length - 1]
        if (!isValidProjectName(fileName)) {
          console.warn(`Skipping invalid filename: ${fileName}`)
          continue
        }
        
        // Check if file already exists
        if (nodes.some((n) => n.parentId === currentParentId && n.name === fileName)) {
          console.warn(`File already exists: ${fileName}`)
          continue
        }
        
        const t = guessFileType(fileName)
        const fileId = uid()
        
        if (t === 'image' || t === 'document') {
          const dataUrl = await readFileAsDataUrl(file)
          set((s) => ({
            nodes: [
              ...s.nodes,
              {
                id: fileId,
                kind: 'file',
                name: fileName,
                parentId: currentParentId,
                fileType: t,
                content: dataUrl,
                createdAt: now(),
                updatedAt: now(),
              },
            ],
          }))
        } else {
          const text = await readFileAsText(file)
          set((s) => ({
            nodes: [
              ...s.nodes,
              {
                id: fileId,
                kind: 'file',
                name: fileName,
                parentId: currentParentId,
                fileType: t,
                content: text,
                createdAt: now(),
                updatedAt: now(),
              },
            ],
          }))
        }
      }
    } else {
      // Handle individual files (no folder structure)
      const existing = new Set(nodes.filter((n) => n.kind === 'file' && n.parentId === parentId).map((n) => n.name))
      const newNodes: ProjectNode[] = []
      const createdIds: string[] = []

      for (const file of files) {
        const fileName = file.name
        if (!isValidProjectName(fileName)) {
          console.warn('Недопустимое имя файла: ' + fileName)
          continue
        }
        if (existing.has(fileName)) {
          console.warn('Файл уже есть в папке: ' + fileName)
          continue
        }

        const fileType = guessFileType(fileName)
        const id = uid()
        const createdAt = now()
        const updatedAt = createdAt

        if (fileType === 'image' || fileType === 'document') {
          const dataUrl = await readFileAsDataUrl(file)
          newNodes.push({
            id,
            kind: 'file',
            name: fileName,
            parentId,
            fileType,
            content: dataUrl,
            createdAt,
            updatedAt,
          })
        } else {
          const text = await readFileAsText(file)
          newNodes.push({
            id,
            kind: 'file',
            name: fileName,
            parentId,
            fileType,
            content: text,
            createdAt,
            updatedAt,
          })
        }

        existing.add(fileName)
        createdIds.push(id)
      }

      if (newNodes.length) {
        set({ nodes: [...get().nodes, ...newNodes] })
        if (createdIds[0]) {
          get().setActiveFile(createdIds[0])
        }
      }
    }
    
    // Expand the parent folder to show uploaded content
    get().addExpandedId(parentId)
  },

  incrementCloudSyncPulse: () => set((s) => ({ cloudSyncPulse: s.cloudSyncPulse + 1 })),

  applyCloudProjectRow: (row) => {
    const p = row.payload
    get().loadPersistedProject({
      projectName: row.name || p.projectName,
      nodes: p.nodes,
      rootId: p.rootId,
      currentFileId: p.currentFileId,
      openTabs: p.openTabs,
      expanded: p.expanded,
      entryHtmlId: p.entryHtmlId,
      editorSettings: p.editorSettings,
      appTheme: p.appTheme,
    })
    set((s) => ({
      currentProjectId: row.id,
      runtimeDiagnostics: [],
      editorNonce: s.editorNonce + 1,
    }))
  },

  fetchUserProjects: async (userId) => {
    set({ userProjectsLoading: true, userProjectsError: null })
    try {
      const rows = await listUserProjects(userId)
      set({ userProjects: rows, userProjectsLoading: false })
    } catch (e) {
      set({
        userProjectsError: e instanceof Error ? e.message : String(e),
        userProjectsLoading: false,
      })
    }
  },

  loadProject: async (projectId) => {
    const row = await fetchProjectById(projectId)
    if (!row) throw new Error('Проект не найден или нет доступа')
    get().applyCloudProjectRow(row)
  },

  deleteProject: async (userId, projectId) => {
    await deleteProjectById(projectId)
    await clearProjectStorageByKey(storageKeyForCloudProject(projectId))
    await get().fetchUserProjects(userId)
  },

  saveToCloud: async () => {
    const id = get().currentProjectId
    if (!id) throw new Error('Нет открытого облачного проекта')
    const s = get()
    await updateProjectById(id, {
      payload: {
        projectName: s.projectName,
        nodes: s.nodes,
        rootId: s.rootId,
        currentFileId: s.currentFileId,
        openTabs: s.openTabs,
        expanded: s.expandedIds,
        entryHtmlId: s.entryHtmlId,
        editorSettings: s.editorSettings,
        appTheme: s.appTheme,
      },
      name: s.projectName,
    })
    get().incrementCloudSyncPulse()
    appendTerminalLog('success', 'Project saved')
  },

  setHydrated: (v) => set({ hydrated: v }),

  bootstrapEmpty: () => {
    const init = buildInitialProject()
    set({
      projectName: init.projectName,
      nodes: init.nodes,
      rootId: init.rootId,
      currentFileId: init.currentFileId,
      openTabs: init.openTabs,
      expandedIds: init.expanded,
      entryHtmlId: init.currentFileId,
      currentProjectId: null,
    })
  },

  loadPersistedProject: (stored) => {
    set({
      projectName: stored.projectName ?? 'My Website',
      nodes: stored.nodes,
      rootId: stored.rootId,
      currentFileId: stored.currentFileId,
      openTabs: stored.openTabs ?? [stored.currentFileId],
      expandedIds: stored.expanded ?? [stored.rootId],
      entryHtmlId: stored.entryHtmlId ?? stored.currentFileId,
      editorSettings: { ...DEFAULT_EDITOR_SETTINGS, ...stored.editorSettings },
      appTheme: stored.appTheme ?? 'dark',
      runtimeDiagnostics: [],
    })
  },

  setProjectName: (projectName) => set({ projectName }),

  setNodes: (updater) =>
    set((s) => ({
      nodes: typeof updater === 'function' ? updater(s.nodes) : updater,
    })),

  setEditorValue: (v) => {
    const { currentFileId, nodes } = get()
    const current = nodes.find((n) => n.id === currentFileId)
    if (!current || current.kind !== 'file') return
    set({
      nodes: nodes.map((n) =>
        n.id === currentFileId ? { ...n, content: v, updatedAt: now() } : n,
      ),
    })
  },

  setActiveFile: (fileId) =>
    set((s) => ({
      currentFileId: fileId,
      openTabs: s.openTabs.includes(fileId) ? s.openTabs : [...s.openTabs, fileId],
      runtimeDiagnostics: [],
    })),

  closeTab: (fileId) =>
    set((s) => {
      const next = s.openTabs.filter((t) => t !== fileId)
      let currentFileId = s.currentFileId
      if (fileId === s.currentFileId) {
        const fallback = next[next.length - 1]
        currentFileId = fallback ?? ''
      }
      return { openTabs: next, currentFileId }
    }),

  setEntryHtmlId: (entryHtmlId) => set({ entryHtmlId }),

  toggleFolderExpanded: (folderId) =>
    set((s) => {
      const next = new Set(s.expandedIds)
      if (next.has(folderId)) next.delete(folderId)
      else next.add(folderId)
      return { expandedIds: Array.from(next) }
    }),

  addExpandedId: (id) =>
    set((s) => ({ expandedIds: s.expandedIds.includes(id) ? s.expandedIds : [...s.expandedIds, id] })),

  renameNode: (id, newName) => {
    const clean = newName.trim()
    if (!clean) return
    if (!isValidProjectName(clean)) {
      alert('Имя содержит недопустимые символы: < > : " | ? * \\ /')
      return
    }
    const { nodes } = get()
    const node = nodes.find((n) => n.id === id)
    if (!node) return
    const conflict = nodes.some((n) => n.id !== id && n.parentId === node.parentId && n.name === clean)
    if (conflict) {
      alert('Такое имя уже существует в этой папке.')
      return
    }
    set({
      nodes: nodes.map((n) => {
        if (n.id !== id) return n
        if (n.kind === 'file') {
          const ft = guessFileType(clean)
          return { ...n, name: clean, fileType: ft, updatedAt: now() }
        }
        return { ...n, name: clean, updatedAt: now() }
      }),
    })
  },

  deleteNode: (id) => {
    const { nodes, currentFileId, entryHtmlId, openTabs } = get()
    const toDelete = new Set<string>()
    const byParent = new Map<string | null, ProjectNode[]>()
    for (const n of nodes) {
      const pid = n.parentId
      const arr = byParent.get(pid) ?? []
      arr.push(n)
      byParent.set(pid, arr)
    }
    const walk = (nid: string) => {
      toDelete.add(nid)
      const kids = byParent.get(nid) ?? []
      for (const k of kids) walk(k.id)
    }
    walk(id)

    const nextTabs = openTabs.filter((t) => !toDelete.has(t))
    const remainingFiles = nodes.filter((n) => n.kind === 'file' && !toDelete.has(n.id)).map((n) => n.id)

    let nextCurrent = currentFileId
    let nextEntry = entryHtmlId
    if (toDelete.has(currentFileId)) nextCurrent = remainingFiles[0] ?? ''
    if (toDelete.has(entryHtmlId)) nextEntry = remainingFiles[0] ?? ''

    set({
      nodes: nodes.filter((n) => !toDelete.has(n.id)),
      openTabs: nextTabs,
      currentFileId: nextCurrent,
      entryHtmlId: nextEntry,
    })
  },

  moveNodeToFolder: (nodeId, targetFolderId) => {
    const { nodes, rootId } = get()
    const node = nodes.find((n) => n.id === nodeId)
    const target = nodes.find((n) => n.id === targetFolderId)
    if (!node || !target || target.kind !== 'folder') return
    if (node.id === rootId) return
    if (node.parentId === targetFolderId) return
    if (node.kind === 'folder' && (node.id === targetFolderId || isDescendantOf(nodes, node.id, targetFolderId))) {
      alert('Нельзя переместить папку в саму себя или внутрь своей вложенной папки.')
      return
    }
    const conflict = nodes.some(
      (n) => n.id !== node.id && n.parentId === targetFolderId && n.name === node.name,
    )
    if (conflict) {
      alert('В целевой папке уже есть элемент с таким именем.')
      return
    }
    set((s) => ({
      nodes: s.nodes.map((n) =>
        n.id === nodeId ? { ...n, parentId: targetFolderId, updatedAt: now() } : n,
      ),
      expandedIds: s.expandedIds.includes(targetFolderId)
        ? s.expandedIds
        : [...s.expandedIds, targetFolderId],
    }))
  },

  createFile: async (parentIdArg) => {
    const name = window.prompt(
      'Имя файла (например: page.html, style.css, script.js, data.json, README.md, logo.png):',
    )
    if (!name) return
    const fileName = name.trim()
    if (!fileName.includes('.')) {
      alert('Нужно расширение файла (например .html)')
      return
    }
    if (!isValidProjectName(fileName)) {
      alert('Имя содержит недопустимые символы: < > : " | ? * \\ /')
      return
    }
    const { rootId, nodes } = get()
    const parentId = parentIdArg ?? rootId
    if (!parentId) return
    if (nodes.some((n) => n.parentId === parentId && n.name === fileName)) {
      alert('Файл с таким именем уже существует в этой папке.')
      return
    }
    const t = guessFileType(fileName)
    const id = uid()
    if (t === 'image') {
      const inp = document.createElement('input')
      inp.type = 'file'
      inp.accept = ext(fileName)
      inp.click()
      inp.onchange = async () => {
        const f = inp.files?.[0]
        if (!f) return
        const dataUrl = await readFileAsDataUrl(f)
        const latest = get().nodes
        if (latest.some((n) => n.parentId === parentId && n.name === fileName)) {
          alert('Файл с таким именем уже существует в этой папке.')
          return
        }
        set({
          nodes: [
            ...latest,
            {
              id,
              kind: 'file',
              name: fileName,
              parentId,
              fileType: 'image',
              content: dataUrl,
              createdAt: now(),
              updatedAt: now(),
            },
          ],
        })
        get().setActiveFile(id)
      }
      return
    }

    set({
      nodes: [
        ...nodes,
        {
          id,
          kind: 'file',
          name: fileName,
          parentId,
          fileType: t,
          content: defaultContent(fileName, t),
          createdAt: now(),
          updatedAt: now(),
        },
      ],
    })
    get().setActiveFile(id)
  },

  createFileFromTemplate: async (parentIdArg) => {
    const choice = window.prompt(
      'Шаблон файла:\n1) HTML\n2) CSS\n3) JavaScript\n4) JSON\n5) Markdown\n6) SVG\n7) TXT\n\nВведите номер:',
      '1',
    )
    if (!choice) return
    const c = Number(choice.trim())
    const map: Record<number, FileType> = {
      1: 'html',
      2: 'css',
      3: 'js',
      4: 'json',
      5: 'md',
      6: 'svg',
      7: 'txt',
    }
    const fileType = map[c]
    if (!fileType) {
      alert('Неизвестный шаблон')
      return
    }
    const defaultExt =
      fileType === 'html' ? '.html'
      : fileType === 'css' ? '.css'
      : fileType === 'js' ? '.js'
      : fileType === 'json' ? '.json'
      : fileType === 'md' ? '.md'
      : fileType === 'svg' ? '.svg'
      : '.txt'

    const suggestedName = 'new' + defaultExt
    const name = window.prompt('Имя файла:', suggestedName)
    if (!name) return
    let fileName = name.trim()
    if (!fileName.includes('.')) fileName += defaultExt

    if (!isValidProjectName(fileName)) {
      alert('Имя содержит недопустимые символы.')
      return
    }
    const { rootId, nodes } = get()
    const parentId = parentIdArg ?? rootId
    if (!parentId) return
    if (nodes.some((n) => n.kind === 'file' && n.parentId === parentId && n.name === fileName)) {
      alert('Файл с таким именем уже существует в этой папке.')
      return
    }

    const id = uid()
    const createdAt = now()
    set({
      nodes: [
        ...nodes,
        {
          id,
          kind: 'file',
          name: fileName,
          parentId,
          fileType,
          content: defaultContent(fileName, fileType),
          createdAt,
          updatedAt: createdAt,
        },
      ],
    })
    get().setActiveFile(id)
  },

  uploadFile: async (parentIdArg) => {
    const inp = document.createElement('input')
    inp.type = 'file'
    inp.multiple = false
    inp.click()
    inp.onchange = async () => {
      const f = inp.files?.[0]
      if (!f) return
      const fileName = f.name
      const { rootId, nodes } = get()
      const parentId = parentIdArg ?? rootId
      if (!parentId) return
      if (!isValidProjectName(fileName)) {
        alert('Имя содержит недопустимые символы.')
        return
      }
      if (nodes.some((n) => n.parentId === parentId && n.name === fileName)) {
        alert('Файл с таким именем уже существует в этой папке.')
        return
      }
      const t = guessFileType(fileName)
      const id = uid()
      if (t === 'image' || t === 'document') {
        const dataUrl = await readFileAsDataUrl(f)
        set({
          nodes: [
            ...get().nodes,
            {
              id,
              kind: 'file',
              name: fileName,
              parentId,
              fileType: t,
              content: dataUrl,
              createdAt: now(),
              updatedAt: now(),
            },
          ],
        })
      } else {
        const text = await readFileAsText(f)
        set({
          nodes: [
            ...get().nodes,
            {
              id,
              kind: 'file',
              name: fileName,
              parentId,
              fileType: t,
              content: text,
              createdAt: now(),
              updatedAt: now(),
            },
          ],
        })
      }
      get().setActiveFile(id)
    }
  },

  uploadFolder: async (parentIdArg) => {
    const inp = document.createElement('input') as HTMLInputElement & {
      webkitdirectory?: boolean
      directory?: boolean
    }
    inp.type = 'file'
    inp.webkitdirectory = true
    inp.directory = true
    inp.multiple = true
    inp.click()
    inp.onchange = async () => {
      const files = Array.from(inp.files || [])
      if (!files.length) return
      
      const { rootId, nodes } = get()
      const parentId = parentIdArg ?? rootId
      if (!parentId) return

      // Helper function to create folder structure recursively
      const createFolderStructure = async (files: File[], parentId: string) => {
        const folderMap = new Map<string, string>() // path -> folderId
        
        // Sort files by path depth to ensure parent folders are created first
        files.sort((a, b) => {
          const aDepth = (a.webkitRelativePath || '').split('/').length
          const bDepth = (b.webkitRelativePath || '').split('/').length
          return aDepth - bDepth
        })

        for (const file of files) {
          const relativePath = file.webkitRelativePath || file.name
          const pathParts = relativePath.split('/')
          
          // Create folder structure if needed
          let currentParentId = parentId
          for (let i = 0; i < pathParts.length - 1; i++) {
            const folderPath = pathParts.slice(0, i + 1).join('/')
            
            if (!folderMap.has(folderPath)) {
              const folderName = pathParts[i]
              
              // Check if folder already exists
              const existingFolder = nodes.find(n => 
                n.parentId === currentParentId && 
                n.name === folderName && 
                n.kind === 'folder'
              )
              
              if (existingFolder) {
                folderMap.set(folderPath, existingFolder.id)
                currentParentId = existingFolder.id
              } else {
                // Create new folder
                const folderId = uid()
                set((s) => ({
                  nodes: [
                    ...s.nodes,
                    {
                      id: folderId,
                      kind: 'folder',
                      name: folderName,
                      parentId: currentParentId,
                      createdAt: now(),
                      updatedAt: now(),
                    },
                  ],
                }))
                folderMap.set(folderPath, folderId)
                currentParentId = folderId
              }
            } else {
              currentParentId = folderMap.get(folderPath)!
            }
          }
          
          // Create file
          const fileName = pathParts[pathParts.length - 1]
          if (!isValidProjectName(fileName)) {
            console.warn(`Skipping invalid filename: ${fileName}`)
            continue
          }
          
          // Check if file already exists
          if (nodes.some((n) => n.parentId === currentParentId && n.name === fileName)) {
            console.warn(`File already exists: ${fileName}`)
            continue
          }
          
          const t = guessFileType(fileName)
          const fileId = uid()
          
          if (t === 'image' || t === 'document') {
            const dataUrl = await readFileAsDataUrl(file)
            set((s) => ({
              nodes: [
                ...s.nodes,
                {
                  id: fileId,
                  kind: 'file',
                  name: fileName,
                  parentId: currentParentId,
                  fileType: t,
                  content: dataUrl,
                  createdAt: now(),
                  updatedAt: now(),
                },
              ],
            }))
          } else {
            const text = await readFileAsText(file)
            set((s) => ({
              nodes: [
                ...s.nodes,
                {
                  id: fileId,
                  kind: 'file',
                  name: fileName,
                  parentId: currentParentId,
                  fileType: t,
                  content: text,
                  createdAt: now(),
                  updatedAt: now(),
                },
              ],
            }))
          }
        }
      }
      
      await createFolderStructure(files, parentId)
      
      // Expand the parent folder to show uploaded content
      get().addExpandedId(parentId)
    }
  },

  createFolder: (parentIdArg) => {
    const name = window.prompt('Имя папки:')
    if (!name) return
    const folderName = name.trim()
    const { rootId, nodes } = get()
    const parentId = parentIdArg ?? rootId
    if (!parentId) return
    if (!isValidProjectName(folderName)) {
      alert('Имя содержит недопустимые символы.')
      return
    }
    if (nodes.some((n) => n.parentId === parentId && n.name === folderName && n.kind === 'folder')) {
      alert('Папка с таким именем уже существует в этой папке.')
      return
    }
    const id = uid()
    set((s) => ({
      nodes: [
        ...s.nodes,
        { id, kind: 'folder', name: folderName, parentId, createdAt: now(), updatedAt: now() },
      ],
      expandedIds: s.expandedIds.includes(parentId) ? s.expandedIds : [...s.expandedIds, parentId],
    }))
  },

  newProjectFromTemplate: async () => {
    if (get().currentProjectId) {
      alert(
        'Для облачного проекта создайте новый проект на странице «Мои проекты» или редактируйте файлы в дереве.',
      )
      return
    }
    const choice = window.prompt(
      'Шаблоны проекта:\n1) Landing (multi-page)\n2) Portfolio (about + contacts)\n3) Empty (index + style + script)\n\nВведите номер:',
      '1',
    )
    if (!choice) return
    const result = await applyProjectTemplateChoice(choice.trim())
    if (!result) return
    set({
      projectName: result.projectName,
      nodes: result.nodes,
      rootId: result.rootId,
      currentFileId: result.currentFileId,
      openTabs: result.openTabs,
      expandedIds: result.expandedIds,
      entryHtmlId: result.entryHtmlId,
    })
  },

  formatCurrentFile: async () => {
    const { currentFileId, nodes } = get()
    const n = nodes.find((x) => x.id === currentFileId)
    if (!n || n.kind !== 'file') return
    const t = n.fileType ?? guessFileType(n.name)
    if (t === 'image' || t === 'document') return
    try {
      const formatted = await formatWithPrettier(n.content ?? '', t)
      set({
        nodes: nodes.map((x) => (x.id === n.id ? { ...x, content: formatted, updatedAt: now() } : x)),
      })
    } catch (e) {
      alert(e instanceof Error ? e.message : String(e))
    }
  },

  minifyCurrentFile: () => {
    const { currentFileId, nodes } = get()
    const n = nodes.find((x) => x.id === currentFileId)
    if (!n || n.kind !== 'file') return
    const t = n.fileType ?? guessFileType(n.name)
    if (t === 'image' || t === 'document') return
    const m = minifyBestEffort(n.content ?? '', t)
    set({
      nodes: nodes.map((x) => (x.id === n.id ? { ...x, content: m, updatedAt: now() } : x)),
    })
  },

  exportZip: async () => {
    const { projectName, nodes, rootId } = get()
    await exportProjectZip(projectName, nodes, rootId)
  },

  resetProject: async () => {
    if (get().currentProjectId) {
      alert(
        'Сброс недоступен для облачного проекта. Удалите проект на странице «Мои проекты» или редактируйте файлы.',
      )
      return
    }
    const ok = window.confirm('Сбросить проект? (удалит локальное сохранение)')
    if (!ok) return
    await clearGuestProjectStorage()
    const init = buildInitialProject()
    set({
      projectName: init.projectName,
      nodes: init.nodes,
      rootId: init.rootId,
      currentFileId: init.currentFileId,
      openTabs: init.openTabs,
      expandedIds: init.expanded,
      entryHtmlId: init.currentFileId,
      currentProjectId: null,
    })
  },

  restoreFromSnapshot: (snap) =>
    set({
      projectName: snap.projectName,
      nodes: snap.nodes,
      rootId: snap.rootId,
      currentFileId: snap.currentFileId,
      openTabs: snap.openTabs,
      expandedIds: snap.expanded,
      entryHtmlId: snap.entryHtmlId,
      editorSettings: snap.editorSettings,
      appTheme: snap.appTheme,
      currentProjectId: snap.currentProjectId ?? null,
      runtimeDiagnostics: [],
    }),

  setEditorSettings: (updater) =>
    set((s) => ({
      editorSettings: typeof updater === 'function' ? updater(s.editorSettings) : updater,
    })),

  toggleAppTheme: () =>
    set((s) => {
      const next = s.appTheme === 'dark' ? 'light' : 'dark'
      const monaco = s.editorSettings.monacoTheme === 'vs-dark' ? 'vs-light' : 'vs-dark'
      return {
        appTheme: next,
        editorSettings: { ...s.editorSettings, monacoTheme: monaco },
      }
    }),

  setDiagnostics: (diagnostics) => set({ diagnostics }),
  setProblemsFilter: (problemsFilter) => set({ problemsFilter }),

  clearConsoleAndRuntime: () => {
    useTerminalStore.getState().clearLogs()
    set({ runtimeDiagnostics: [] })
  },

  pushRuntimeDiagnostic: (d) =>
    set((s) => ({ runtimeDiagnostics: [...s.runtimeDiagnostics, d].slice(-60) })),

  setRuntimeDiagnostics: (updater) =>
    set((s) => ({
      runtimeDiagnostics: typeof updater === 'function' ? updater(s.runtimeDiagnostics) : updater,
    })),

  navigatePreviewToHtml: (fileName) => {
    const { nodes } = get()
    const target = nodes.find(
      (n) => n.kind === 'file' && (n.fileType ?? guessFileType(n.name)) === 'html' && n.name === fileName,
    )
    if (!target) return
    set((s) => ({
      entryHtmlId: target.id,
      currentFileId: target.id,
      openTabs: s.openTabs.includes(target.id) ? s.openTabs : [...s.openTabs, target.id],
      runtimeDiagnostics: [],
    }))
  },

  setInspectEnabled: (v) =>
    set((s) => ({ inspectEnabled: typeof v === 'function' ? v(s.inspectEnabled) : v })),

  setInspectInfo: (inspectInfo) => set({ inspectInfo }),

  setDraggedNodeId: (draggedNodeId) => set({ draggedNodeId }),

  setPreviewSrcDoc: (previewSrcDoc) => set({ previewSrcDoc }),

  addDroppedFilesToRoot: async (files) => {
    const { rootId, nodes } = get()
    if (!rootId) return
    const existing = new Set(nodes.filter((n) => n.kind === 'file' && n.parentId === rootId).map((n) => n.name))
    const newNodes: ProjectNode[] = []
    const createdIds: string[] = []

    for (const file of files) {
      const fileName = file.name
      if (!isValidProjectName(fileName)) {
        alert('Недопустимое имя файла: ' + fileName)
        continue
      }
      if (existing.has(fileName)) {
        alert('Файл уже есть в корне проекта: ' + fileName)
        continue
      }

      const fileType = guessFileType(fileName)
      const id = uid()
      const createdAt = now()
      const updatedAt = createdAt

      if (fileType === 'image' || fileType === 'document') {
        const dataUrl = await readFileAsDataUrl(file)
        newNodes.push({
          id,
          kind: 'file',
          name: fileName,
          parentId: rootId,
          fileType,
          content: dataUrl,
          createdAt,
          updatedAt,
        })
      } else {
        const text = await readFileAsText(file)
        newNodes.push({
          id,
          kind: 'file',
          name: fileName,
          parentId: rootId,
          fileType,
          content: text,
          createdAt,
          updatedAt,
        })
      }

      existing.add(fileName)
      createdIds.push(id)
    }

    if (!newNodes.length) return

    set({ nodes: [...get().nodes, ...newNodes] })
    if (createdIds[0]) {
      get().setActiveFile(createdIds[0])
    }
  },
}))

// Re-export for components that only need badge (pure)
export { badgeForType, guessFileType }
