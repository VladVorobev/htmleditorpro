/**
 * WebContainer: in-browser Node. Требуются COOP/COEP (см. vite.config.ts).
 *
 * SQLite / sql.js: файлы `.sql` синхронизируются как UTF-8; `.db` — как бинарник
 * (data URL base64 или «чистый» base64). В своём `package.json` внутри проекта
 * добавьте зависимость `sql.js` и подключайте её в Node-коде в WebContainer.
 */
import { WebContainer, type FileSystemTree, type WebContainerProcess } from '@webcontainer/api'
import { childrenOf, guessFileType } from '../lib/projectUtils'
import { appendSystemTerminalLog, appendTerminalLog } from '../store/terminalStore'
import { useWebcontainerPreviewStore } from '../store/webcontainerPreviewStore'
import type { ProjectNode } from '../types/project'

let wcInstance: WebContainer | null = null
let bootPromise: Promise<WebContainer> | null = null
let listenersAttached = false
let nodeProcess: WebContainerProcess | null = null
let didInitialMount = false
let lastInstalledPackageJson: string | null = null

function warnIfInsecureOriginForWebContainer(): void {
  if (typeof window === 'undefined') return
  const { protocol, hostname } = window.location
  const isLocal =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]'
  if (protocol === 'http:' && !isLocal) {
    appendTerminalLog(
      'error',
      '[CRITICAL] WebContainer requires HTTPS to run in production.',
    )
  }
}

const SERVER_ENTRY_CANDIDATES = [
  'server.js',
  'server.mjs',
  'index.mjs',
  'index.js',
  'main.mjs',
  'main.js',
]

function dataUrlToUint8Array(dataUrl: string): Uint8Array | null {
  const m = /^data:[^;]*;base64,(.+)$/s.exec(dataUrl)
  if (!m) return null
  try {
    const b64 = m[1].replace(/\s/g, '')
    const bin = atob(b64)
    const out = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
    return out
  } catch {
    return null
  }
}

function tryDecodeBinaryDbContent(raw: string): Uint8Array | null {
  const t = raw.trim()
  const dataUrl = /^data:([^;]*);base64,(.+)$/s.exec(t)
  if (dataUrl) {
    try {
      const b64 = dataUrl[2].replace(/\s/g, '')
      const bin = atob(b64)
      const out = new Uint8Array(bin.length)
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
      return out
    } catch {
      return null
    }
  }
  const compact = t.replace(/\s/g, '')
  if (compact.length >= 16 && /^[A-Za-z0-9+/=]+$/.test(compact)) {
    try {
      const bin = atob(compact)
      const out = new Uint8Array(bin.length)
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
      return out
    } catch {
      return null
    }
  }
  return null
}

export function fileNodeToContents(node: ProjectNode): string | Uint8Array {
  const lower = node.name.toLowerCase()
  const dot = lower.lastIndexOf('.')
  const ext = dot >= 0 ? lower.slice(dot) : ''
  const c = node.content ?? ''

  if (ext === '.db') {
    const bin = tryDecodeBinaryDbContent(c)
    if (bin) return bin
    return new TextEncoder().encode(c)
  }

  if (ext === '.sql') {
    return c
  }

  const t = node.fileType ?? guessFileType(node.name)
  if (t === 'image' && c.startsWith('data:')) {
    const bin = dataUrlToUint8Array(c)
    if (bin) return bin
  }

  return c
}

function buildTreeSegment(nodes: ProjectNode[], parentId: string): FileSystemTree {
  const segment: FileSystemTree = {}
  for (const n of childrenOf(nodes, parentId)) {
    if (n.kind === 'folder') {
      segment[n.name] = { directory: buildTreeSegment(nodes, n.id) }
    } else {
      segment[n.name] = { file: { contents: fileNodeToContents(n) } }
    }
  }
  return segment
}

/** Дерево файлов для `mount()` из корня проекта редактора. */
export function nodesToFileSystemTree(nodes: ProjectNode[], rootId: string): FileSystemTree {
  return buildTreeSegment(nodes, rootId)
}

export async function mountFiles(
  instance: WebContainer,
  nodes: ProjectNode[],
  rootId: string,
): Promise<void> {
  const tree = nodesToFileSystemTree(nodes, rootId)
  await instance.mount(tree)
}

function projectRelativePath(nodes: ProjectNode[], file: ProjectNode, rootId: string): string {
  const parts: string[] = []
  let cur: ProjectNode | undefined = file
  while (cur && cur.id !== rootId) {
    const node: ProjectNode = cur
    parts.unshift(node.name)
    cur = node.parentId ? nodes.find((x) => x.id === node.parentId) : undefined
  }
  return parts.join('/')
}

async function ensureParentDirs(instance: WebContainer, relPath: string): Promise<void> {
  const parts = relPath.split('/').filter(Boolean)
  if (parts.length <= 1) return
  parts.pop()
  let acc = ''
  for (const p of parts) {
    acc = acc ? `${acc}/${p}` : p
    try {
      await instance.fs.mkdir(acc, { recursive: true })
    } catch {
      /* уже есть */
    }
  }
}

/** Записывает все файлы проекта в workdir (без полного remount — сохраняет node_modules). */
export async function writeAllProjectFiles(
  instance: WebContainer,
  nodes: ProjectNode[],
  rootId: string,
): Promise<void> {
  const files = nodes.filter((n) => n.kind === 'file')
  for (const f of files) {
    const rel = projectRelativePath(nodes, f, rootId)
    if (!rel) continue
    await ensureParentDirs(instance, rel)
    await instance.fs.writeFile(rel, fileNodeToContents(f))
  }
}

export async function syncProjectFilesToWebContainer(
  nodes: ProjectNode[],
  rootId: string,
): Promise<void> {
  const w = wcInstance
  if (!w || !didInitialMount || !rootId) return
  try {
    await writeAllProjectFiles(w, nodes, rootId)
  } catch (e) {
    appendSystemTerminalLog(`sync: ${e instanceof Error ? e.message : String(e)}`)
  }
}

function rootFileContent(nodes: ProjectNode[], rootId: string, name: string): string | undefined {
  return nodes.find((n) => n.kind === 'file' && n.parentId === rootId && n.name === name)?.content
}

function findServerEntry(nodes: ProjectNode[], rootId: string): string | null {
  const rootFiles = new Set(
    nodes.filter((n) => n.kind === 'file' && n.parentId === rootId).map((n) => n.name),
  )
  for (const c of SERVER_ENTRY_CANDIDATES) {
    if (rootFiles.has(c)) return c
  }
  return null
}

function shouldRunNpmInstall(nodes: ProjectNode[], rootId: string): boolean {
  const pkg = rootFileContent(nodes, rootId, 'package.json')
  if (!pkg?.trim()) return false
  if (lastInstalledPackageJson === null) return true
  return lastInstalledPackageJson !== pkg
}

function pipeProcessOutput(process: WebContainerProcess): void {
  let buffer = ''
  void (async () => {
    try {
      const reader = process.output.getReader()
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += value
        let idx: number
        while ((idx = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, idx)
          buffer = buffer.slice(idx + 1)
          const t = line.replace(/\r$/, '').trimEnd()
          if (t.length) appendSystemTerminalLog(t)
        }
      }
      const tail = buffer.replace(/\r$/, '').trimEnd()
      if (tail.length) appendSystemTerminalLog(tail)
    } catch (e) {
      appendSystemTerminalLog(`stream: ${e instanceof Error ? e.message : String(e)}`)
    }
  })()
}

function killNodeProcessOnly(): void {
  if (!nodeProcess) return
  try {
    nodeProcess.kill()
  } catch {
    /* ignore */
  }
  nodeProcess = null
}

function attachRuntimeListeners(instance: WebContainer): void {
  if (listenersAttached) return
  listenersAttached = true

  instance.on('server-ready', (port, url) => {
    appendSystemTerminalLog(`HTTP server ready · port ${port} · ${url}`)
    useWebcontainerPreviewStore.getState().setServerPreviewUrl(url)
    useWebcontainerPreviewStore.getState().setServerStatus('running')
  })

  instance.on('port', (port, type, url) => {
    if (type === 'open') {
      useWebcontainerPreviewStore.getState().setServerPreviewUrl(url)
      useWebcontainerPreviewStore.getState().setServerStatus('running')
      appendSystemTerminalLog(`port open ${port} → ${url}`)
    }
  })

  instance.on('error', (err) => {
    appendSystemTerminalLog(`WebContainer error: ${err.message}`)
  })
}

function logBrowserIsolationStatus(): void {
  if (typeof self === 'undefined') return
  const active = Boolean(self.crossOriginIsolated)
  appendTerminalLog('info', `[INFO] Browser Isolation Status: ${active ? 'ACTIVE' : 'BLOCKED'}`)
}

async function ensureWebContainer(): Promise<WebContainer> {
  if (wcInstance) {
    attachRuntimeListeners(wcInstance)
    return wcInstance
  }
  if (bootPromise) return bootPromise

  // Clear browser cache before starting WebContainer
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cacheKeys = await caches.keys()
      await Promise.all(cacheKeys.map(key => caches.delete(key)))
      appendSystemTerminalLog('Browser cache cleared for WebContainer startup')
    } catch (e) {
      appendSystemTerminalLog(`Cache clear failed: ${e instanceof Error ? e.message : String(e)}`)
    }
  }

  logBrowserIsolationStatus()

  if (typeof self !== 'undefined') {
    const blocked = !self.crossOriginIsolated
    useWebcontainerPreviewStore.getState().setBrowserIsolationBlocked(blocked)
    if (blocked) {
      appendTerminalLog(
        'warn',
        'WebContainer requires Cross-Origin Isolation. Check vite.config.ts and clear browser cache.',
      )
      appendTerminalLog(
        'info',
        '💡 СОВЕТ: Для работы серверного превью ОТКЛЮЧИТЕ VPN (он блокирует заголовки безопасности)',
      )
    }
  }

  bootPromise = (async () => {
    try {
      const instance = await WebContainer.boot({ coep: 'require-corp' })
      wcInstance = instance
      attachRuntimeListeners(instance)
      return instance
    } catch (e) {
      bootPromise = null
      const msg = e instanceof Error ? e.message : String(e)
      const critical = /SharedArrayBuffer|cross-origin|isolation|COOP|COEP|Atomics\.wait/i.test(msg)
      if (critical) {
        appendTerminalLog(
          'error',
          '⚠️ WebContainer заблокирован VPN/антивирусом. Отключите VPN или используйте локальный запуск: npm run server',
        )
      }
      throw e
    }
  })()

  return bootPromise
}

export function stopWebContainerServer(): void {
  killNodeProcessOnly()
  useWebcontainerPreviewStore.getState().setServerPreviewUrl(null)
  useWebcontainerPreviewStore.getState().setServerStatus('stopped')
  appendSystemTerminalLog('Сервер остановлен.')
}

/**
 * Полный цикл: mount (один раз), при необходимости npm install, затем node <entry>.
 */
export async function runWebContainerServer(nodes: ProjectNode[], rootId: string): Promise<void> {
  const store = useWebcontainerPreviewStore.getState()
  killNodeProcessOnly()
  store.setServerPreviewUrl(null)
  warnIfInsecureOriginForWebContainer()

  if (!rootId || !nodes.length) {
    store.setServerStatus('error')
    appendSystemTerminalLog('Проект пуст — нечего монтировать.')
    return
  }

  try {
    store.setServerStatus('starting')
    appendSystemTerminalLog('Boot WebContainer…')
    const instance = await ensureWebContainer()

    if (!didInitialMount) {
      appendSystemTerminalLog('Mount файлов проекта…')
      await mountFiles(instance, nodes, rootId)
      didInitialMount = true
    } else {
      appendSystemTerminalLog('Синхронизация файлов…')
      await writeAllProjectFiles(instance, nodes, rootId)
    }

    const pkgContent = rootFileContent(nodes, rootId, 'package.json')
    if (pkgContent?.trim() && shouldRunNpmInstall(nodes, rootId)) {
      store.setServerStatus('installing')
      appendSystemTerminalLog('npm install…')
      const installProc = await instance.spawn('npm', ['install'])
      pipeProcessOutput(installProc)
      const code = await installProc.exit
      if (code !== 0) {
        store.setServerStatus('error')
        appendSystemTerminalLog(`npm install завершился с кодом ${code}`)
        return
      }
      lastInstalledPackageJson = pkgContent
    }

    const entry = findServerEntry(nodes, rootId)
    if (!entry) {
      store.setServerStatus('error')
      appendSystemTerminalLog(
        'Не найден серверный файл в корне: server.js, index.mjs, index.js, …',
      )
      return
    }

    appendSystemTerminalLog(`node ${entry}`)
    store.setServerStatus('starting')
    const proc = await instance.spawn('node', [entry])
    nodeProcess = proc
    pipeProcessOutput(proc)

    void proc.exit.then((code) => {
      nodeProcess = null
      const st = useWebcontainerPreviewStore.getState()
      st.setServerPreviewUrl(null)
      if (code !== 0) {
        appendSystemTerminalLog(`node завершился с кодом ${code}`)
        st.setServerStatus('error')
      } else {
        appendSystemTerminalLog('node завершился (код 0).')
        st.setServerStatus('stopped')
      }
    })
  } catch (e) {
    store.setServerStatus('error')
    appendSystemTerminalLog(e instanceof Error ? e.message : String(e))
  }
}

/** Сброс сессии (например, при уходе со страницы редактора). */
export function teardownWebContainerSession(): void {
  killNodeProcessOnly()
  if (wcInstance) {
    try {
      wcInstance.teardown()
    } catch {
      /* ignore */
    }
  }
  wcInstance = null
  bootPromise = null
  listenersAttached = false
  didInitialMount = false
  lastInstalledPackageJson = null
  useWebcontainerPreviewStore.getState().resetServerSessionState()
}
