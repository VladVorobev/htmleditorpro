import type { FileType, ProjectNode } from '../types/project'

export function uid() {
  return `${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`
}

export function now() {
  return Date.now()
}

export function ext(name: string) {
  const i = name.lastIndexOf('.')
  return i >= 0 ? name.slice(i).toLowerCase() : ''
}

export function guessFileType(name: string): FileType {
  const e = ext(name)
  if (e === '.html' || e === '.htm') return 'html'
  if (e === '.css') return 'css'
  if (e === '.js' || e === '.mjs' || e === '.cjs') return 'js'
  if (e === '.json') return 'json'
  if (e === '.md' || e === '.markdown') return 'md'
  if (e === '.svg') return 'svg'
  if (e === '.txt') return 'txt'
  if (['.png', '.jpg', '.jpeg', '.gif', '.webp'].includes(e)) return 'image'
  if (['.pdf', '.doc', '.docx'].includes(e)) return 'document'
  return 'txt'
}

export function badgeForType(t: FileType) {
  if (t === 'html') return 'HTML'
  if (t === 'css') return 'CSS'
  if (t === 'js') return 'JS'
  if (t === 'json') return 'JSON'
  if (t === 'md') return 'MD'
  if (t === 'svg') return 'SVG'
  if (t === 'image') return 'IMG'
  if (t === 'document') return 'DOC'
  return 'TXT'
}

export function defaultContent(fileName: string, t: FileType) {
  if (t === 'html') {
    return `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Website</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <header>
      <h1>HTML‑редактор (диплом)</h1>
    </header>
    <main>
      <p>Редактируйте код слева — превью обновляется автоматически.</p>
      <button id="btn">Click</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>
`
  }
  if (t === 'css') {
    return `/* ${fileName} */
* { box-sizing: border-box; }
body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; padding: 24px; background:#f7f8fb; color:#0f172a; }
header { padding: 12px 14px; border: 1px solid rgba(0,0,0,.08); border-radius: 14px; background:#fff; }
main { margin-top: 14px; padding: 12px 14px; border: 1px solid rgba(0,0,0,.08); border-radius: 14px; background:#fff; }
button { padding: 10px 14px; border-radius: 14px; border: 1px solid rgba(0,0,0,.12); background:#4f8cff; color:#fff; cursor:pointer; }
`
  }
  if (t === 'js') {
    return `// ${fileName}
document.getElementById('btn')?.addEventListener('click', () => {
  console.log('Button clicked at', new Date().toISOString());
});
`
  }
  if (t === 'json') return `{\n  "name": "My Website",\n  "version": 1\n}\n`
  if (t === 'md') return `# ${fileName}\n\nMarkdown preview supported.\n`
  if (t === 'svg')
    return `<!-- ${fileName} -->\n<svg xmlns="http://www.w3.org/2000/svg" width="520" height="240" viewBox="0 0 520 240">\n  <defs>\n    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0" stop-color="#4f8cff"/>\n      <stop offset="1" stop-color="#46d39a"/>\n    </linearGradient>\n  </defs>\n  <rect x="20" y="20" width="480" height="200" rx="22" fill="url(#g)"/>\n  <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" fill="#0b1220">\n    SVG Preview\n  </text>\n</svg>\n`
  if (t === 'txt' && /\.sql$/i.test(fileName)) {
    return `-- ${fileName} (синхронизируется в WebContainer)\nCREATE TABLE IF NOT EXISTS demo (id INTEGER PRIMARY KEY, name TEXT);\n`
  }
  return ''
}

export function minifyBestEffort(content: string, t: FileType) {
  const src = String(content)
  if (t === 'json') {
    try {
      return JSON.stringify(JSON.parse(src))
    } catch {
      return src
    }
  }
  if (t === 'html' || t === 'svg') {
    return src
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/>\s+</g, '><')
      .trim()
  }
  if (t === 'css') {
    return src
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/;\s*}/g, '}')
      .trim()
  }
  if (t === 'js') {
    return src
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/[^\n]*/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  }
  if (t === 'md' || t === 'txt') return src.trim()
  return src
}

export function childrenOf(nodes: ProjectNode[], parentId: string | null) {
  return nodes
    .filter((n) => n.parentId === parentId)
    .slice()
    .sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'folder' ? -1 : 1
      return a.name.localeCompare(b.name)
    })
}

export function collectTreeVisible(
  nodes: ProjectNode[],
  rootId: string,
  expanded: Set<string>,
) {
  const out: Array<{ node: ProjectNode; depth: number }> = []
  const walk = (pid: string, depth: number) => {
    for (const ch of childrenOf(nodes, pid)) {
      out.push({ node: ch, depth })
      if (ch.kind === 'folder' && expanded.has(ch.id)) walk(ch.id, depth + 1)
    }
  }
  walk(rootId, 0)
  return out
}

export function safeName(name: string) {
  return name.replace(/[\\/:*?"<>|]/g, '_')
}

const INVALID_FILE_NAME_CHARS = new RegExp('[<>:"|?*\\\\/]')
export function isValidProjectName(name: string) {
  const v = name.trim()
  if (!v) return false
  if (INVALID_FILE_NAME_CHARS.test(v)) return false
  return true
}
