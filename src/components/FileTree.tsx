import type { LucideIcon } from 'lucide-react'
import {
  CodeXml,
  Database,
  File,
  FileCode,
  FileJson,
  FileText,
  Folder,
  Palette,
} from 'lucide-react'
import { useMemo } from 'react'
import { collectTreeVisible } from '../lib/projectUtils'
import { guessFileType, useProjectStore } from '../store/projectStore'
import type { FileType } from '../types/project'

function TreeFileIcon({ name, fileType }: { name: string; fileType: FileType }) {
  const lower = name.toLowerCase()
  let Icon: LucideIcon = File
  let color = 'var(--muted)'

  if (lower.endsWith('.env')) {
    Icon = File
    color = '#9ca3af'
  } else if (lower.endsWith('.sql')) {
    Icon = Database
    color = '#c084fc'
  } else if (lower.endsWith('.json') || fileType === 'json') {
    Icon = FileJson
    color = '#4ade80'
  } else if (fileType === 'html' || lower.endsWith('.html') || lower.endsWith('.htm')) {
    Icon = CodeXml
    color = '#fb923c'
  } else if (fileType === 'css') {
    Icon = Palette
    color = '#60a5fa'
  } else if (fileType === 'js') {
    Icon = FileCode
    color = '#facc15'
  } else if (fileType === 'document') {
    Icon = FileText
    color = '#8b5cf6'
  }

  return <Icon className="treeLucideIcon" style={{ color }} size={16} strokeWidth={2} aria-hidden />
}

export function FileTree() {
  const projectName = useProjectStore((s) => s.projectName)
  const setProjectName = useProjectStore((s) => s.setProjectName)
  const nodes = useProjectStore((s) => s.nodes)
  const rootId = useProjectStore((s) => s.rootId)
  const expandedIds = useProjectStore((s) => s.expandedIds)
  const currentFileId = useProjectStore((s) => s.currentFileId)
  const entryHtmlId = useProjectStore((s) => s.entryHtmlId)
  const draggedNodeId = useProjectStore((s) => s.draggedNodeId)
  const setDraggedNodeId = useProjectStore((s) => s.setDraggedNodeId)
  const setActiveFile = useProjectStore((s) => s.setActiveFile)
  const toggleFolderExpanded = useProjectStore((s) => s.toggleFolderExpanded)
  const renameNode = useProjectStore((s) => s.renameNode)
  const deleteNode = useProjectStore((s) => s.deleteNode)
  const moveNodeToFolder = useProjectStore((s) => s.moveNodeToFolder)
  const createFile = useProjectStore((s) => s.createFile)
  const createFolder = useProjectStore((s) => s.createFolder)
  const addDroppedFilesToFolder = useProjectStore((s) => s.addDroppedFilesToFolder)

  const expanded = useMemo(() => new Set(expandedIds), [expandedIds])

  const visibleTree = useMemo(() => {
    if (!rootId) return []
    return collectTreeVisible(nodes, rootId, expanded)
  }, [nodes, rootId, expanded])

  return (
    <aside className="panel">
      <div className="panelHeader">
        <div className="panelTitle">Project</div>
        <div className="panelActions">
          <input
            className="aiInput small"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Project name"
          />
        </div>
      </div>
      <div className="panelBody"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          const files = Array.from(e.dataTransfer.files)
          if (files.length > 0 && rootId) {
            void addDroppedFilesToFolder(files, rootId)
          }
        }}
      >
        <div className="fileTree">
          <div
            className="treeRootDrop"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (!draggedNodeId || !rootId) return
              moveNodeToFolder(draggedNodeId, rootId)
              setDraggedNodeId(null)
            }}
          >
            Drop here to move to project root
          </div>
          {visibleTree.map(({ node, depth }) => {
            const isActive = node.id === currentFileId
            const pad = { paddingLeft: `${8 + depth * 14}px` }
            if (node.kind === 'folder') {
              const isExpanded = expanded.has(node.id)
              return (
                <div
                  key={node.id}
                  className={'treeRow' + (isActive ? ' treeRowActive' : '')}
                  style={pad}
                  draggable
                  onDragStart={() => setDraggedNodeId(node.id)}
                  onDragEnd={() => setDraggedNodeId(null)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault()
                    
                    // Handle file drops
                    const files = Array.from(e.dataTransfer.files)
                    if (files.length > 0) {
                      void addDroppedFilesToFolder(files, node.id)
                      return
                    }
                    
                    // Handle node drops
                    if (!draggedNodeId) return
                    moveNodeToFolder(draggedNodeId, node.id)
                    setDraggedNodeId(null)
                  }}
                  onClick={() => toggleFolderExpanded(node.id)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    const nn = window.prompt('Rename folder:', node.name)
                    if (nn === null) return
                    if (nn.trim() && nn.trim() !== node.name) renameNode(node.id, nn.trim())
                    else if (window.confirm(`Delete ${node.name}?`)) deleteNode(node.id)
                  }}
                >
                  <div className="caret">{isExpanded ? '▾' : '▸'}</div>
                  <Folder className="treeLucideIcon" size={16} strokeWidth={2} aria-hidden style={{ color: '#eab308' }} />
                  <div className="treeName">{node.name}</div>
                  <div className="treeActions">
                    <button
                      className="treeActionBtn hasTip"
                      data-tip="New file"
                      onClick={(e) => {
                        e.stopPropagation()
                        void createFile(node.id)
                      }}
                    >
                      +F
                    </button>
                    <button
                      className="treeActionBtn hasTip"
                      data-tip="New folder"
                      onClick={(e) => {
                        e.stopPropagation()
                        createFolder(node.id)
                      }}
                    >
                      +D
                    </button>
                    <button
                      className="treeActionBtn hasTip"
                      data-tip="Rename"
                      onClick={(e) => {
                        e.stopPropagation()
                        const nn = window.prompt('Rename folder:', node.name)
                        if (nn && nn.trim() !== node.name) renameNode(node.id, nn.trim())
                      }}
                    >
                      ✎
                    </button>
                    <button
                      className="treeActionBtn treeActionDanger hasTip"
                      data-tip="Delete"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (window.confirm(`Delete ${node.name}?`)) deleteNode(node.id)
                      }}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              )
            }
            const ft = node.fileType ?? guessFileType(node.name)
            return (
              <div
                key={node.id}
                className={'treeRow' + (isActive ? ' treeRowActive' : '')}
                style={pad}
                draggable
                onDragStart={() => setDraggedNodeId(node.id)}
                onDragEnd={() => setDraggedNodeId(null)}
                onClick={() => setActiveFile(node.id)}
                onContextMenu={(e) => {
                  e.preventDefault()
                  const nn = window.prompt('Rename file:', node.name)
                  if (nn === null) return
                  if (nn.trim() && nn.trim() !== node.name) renameNode(node.id, nn.trim())
                  else if (window.confirm(`Delete ${node.name}?`)) deleteNode(node.id)
                }}
              >
                <div className="caret" />
                <TreeFileIcon name={node.name} fileType={ft} />
                <div className="treeName">{node.name}</div>
                {node.id === entryHtmlId ? (
                  <div className="muted" style={{ marginLeft: 'auto' }}>
                    entry
                  </div>
                ) : null}
                <div className="treeActions">
                  <button
                    className="treeActionBtn hasTip"
                    data-tip="Rename"
                    onClick={(e) => {
                      e.stopPropagation()
                      const nn = window.prompt('Rename file:', node.name)
                      if (nn && nn.trim() !== node.name) renameNode(node.id, nn.trim())
                    }}
                  >
                    ✎
                  </button>
                  <button
                    className="treeActionBtn treeActionDanger hasTip"
                    data-tip="Delete"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (window.confirm(`Delete ${node.name}?`)) deleteNode(node.id)
                    }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
