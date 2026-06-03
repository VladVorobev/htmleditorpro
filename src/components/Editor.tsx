import { useEffect, useMemo } from 'react'
import { Editor as MonacoEditor } from '@monaco-editor/react'
import { FileText, Download } from 'lucide-react'
import { registerMonacoSelectionReader } from '../lib/editorBridge'
import { badgeForType, guessFileType, useProjectStore } from '../store/projectStore'

export function Editor() {
  const nodes = useProjectStore((s) => s.nodes)
  const currentFileId = useProjectStore((s) => s.currentFileId)
  const openTabs = useProjectStore((s) => s.openTabs)
  const editorSettings = useProjectStore((s) => s.editorSettings)
  const setActiveFile = useProjectStore((s) => s.setActiveFile)
  const closeTab = useProjectStore((s) => s.closeTab)
  const setEditorValue = useProjectStore((s) => s.setEditorValue)
  const entryHtmlId = useProjectStore((s) => s.entryHtmlId)

  const currentNode = useMemo(
    () => nodes.find((n) => n.id === currentFileId) ?? null,
    [nodes, currentFileId],
  )

  const currentLanguage = useMemo(() => {
    const t = currentNode?.fileType ?? (currentNode ? guessFileType(currentNode.name) : 'txt')
    if (t === 'js') return 'javascript'
    if (t === 'css') return 'css'
    if (t === 'html') return 'html'
    if (t === 'json') return 'json'
    if (t === 'md') return 'markdown'
    if (t === 'svg') return 'xml'
    if (t === 'document') return 'plaintext' // Documents are handled separately
    return 'plaintext'
  }, [currentNode])

  const editorValue = currentNode?.kind === 'file' ? currentNode.content ?? '' : ''
  const monacoFontFamily =
    editorSettings.editorFontFamily === 'system'
      ? 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'
      : editorSettings.editorFontFamily === 'custom'
        ? '"Fira Code", "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, "Courier New", monospace'
        : 'ui-monospace, Menlo, Monaco, Consolas, "Courier New", monospace'

  useEffect(() => {
    return () => registerMonacoSelectionReader(null)
  }, [])

  return (
    <section className="panel">
      <div className="tabsBar">
        {openTabs.map((id) => {
          const n = nodes.find((x) => x.id === id)
          if (!n || n.kind !== 'file') return null
          const ft = n.fileType ?? guessFileType(n.name)
          const active = id === currentFileId
          return (
            <div
              key={id}
              className={'tab' + (active ? ' tabActive' : '')}
              onClick={() => setActiveFile(id)}
              title={n.name}
            >
              <span className="badge">{badgeForType(ft)}</span>
              <span>{n.name}</span>
              <span className="tabClose" onClick={(e) => (e.stopPropagation(), closeTab(id))}>
                ×
              </span>
            </div>
          )
        })}
      </div>

      <div className="panelBody">
        {currentNode && currentNode.kind === 'file' && currentNode.fileType === 'document' ? (
          (() => {
            const fileName = currentNode.name.toLowerCase()
            const isPDF = fileName.endsWith('.pdf')
            const isWord = fileName.endsWith('.docx') || fileName.endsWith('.doc')
            
            if (isPDF) {
              return (
                <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '12px', backgroundColor: 'var(--panel-header-bg)', borderBottom: '1px solid var(--border)' }}>
                    <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--text)' }}>
                      PDF Document: {currentNode.name}
                    </h4>
                  </div>
                  <div style={{ flex: 1, padding: '8px' }}>
                    <embed
                      src={currentNode.content || ''}
                      type="application/pdf"
                      width="100%"
                      height="100%"
                      style={{ border: 'none', borderRadius: '4px' }}
                    />
                  </div>
                </div>
              )
            } else if (isWord) {
              return (
                <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '60px 20px' }}>
                  <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                    <FileText size={80} style={{ color: '#8b5cf6', marginBottom: '32px' }} />
                    <h3 style={{ margin: '0 0 24px 0', fontSize: '24px', fontWeight: '600', color: 'var(--text)' }}>
                      {currentNode.name}
                    </h3>
                    <p style={{ margin: '0 0 32px 0', fontSize: '16px', lineHeight: '1.6', color: 'var(--muted)' }}>
                      📝 Просмотр Word-документов доступен после скачивания или через внешние редакторы. 
                      Файл успешно загружен в проект и готов к использованию в WebContainer.
                    </p>
                    <button
                      onClick={() => {
                        const link = document.createElement('a')
                        link.href = currentNode.content || ''
                        link.download = currentNode.name
                        document.body.appendChild(link)
                        link.click()
                        document.body.removeChild(link)
                      }}
                      className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 mx-auto"
                    >
                      <Download size={18} />
                      Скачать файл
                    </button>
                  </div>
                </div>
              )
            }
            return null
          })()
        ) : currentNode && currentNode.kind === 'file' && currentNode.fileType !== 'image' ? (
          <MonacoEditor
            height="100%"
            language={currentLanguage}
            theme={editorSettings.monacoTheme}
            value={editorValue}
            onChange={(v) => setEditorValue(v ?? '')}
            onMount={(editor) => {
              registerMonacoSelectionReader(() => {
                const model = editor.getModel()
                const sel = editor.getSelection()
                if (!model || !sel || sel.isEmpty()) return ''
                return model.getValueInRange(sel)
              })
            }}
            options={{
              fontFamily: monacoFontFamily,
              fontSize: editorSettings.editorFontSize,
              minimap: { enabled: editorSettings.editorMinimap },
              wordWrap: editorSettings.editorWordWrap ? 'on' : 'off',
              automaticLayout: true,
            }}
          />
        ) : (
          <div style={{ padding: 14 }} className="muted">
            Select a text file to edit (images are preview-only).
          </div>
        )}
      </div>

      <div className="footerBar">
        File:{' '}
        <b style={{ color: 'var(--text)' }}>{currentNode?.kind === 'file' ? currentNode.name : '—'}</b>
        <span className="muted"> • </span>
        Entry:{' '}
        <b style={{ color: 'var(--text)' }}>{nodes.find((n) => n.id === entryHtmlId)?.name ?? '—'}</b>
      </div>
    </section>
  )
}
