import type { FileType, ProjectNode } from '../types/project'
import { buildInitialProject } from './initialProject'
import { defaultContent, now, uid } from './projectUtils'

export type TemplateApplyResult = {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expandedIds: string[]
  entryHtmlId: string
}

const mkFile = (rootId: string, name: string, ft: FileType, content: string): ProjectNode => ({
  id: uid(),
  kind: 'file',
  name,
  parentId: rootId,
  fileType: ft,
  content,
  createdAt: now(),
  updatedAt: now(),
})

export async function applyProjectTemplateChoice(choice: string): Promise<TemplateApplyResult | null> {
  const c = choice.trim()
  const base = buildInitialProject()

  if (c === '1') {
    const index = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Landing</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <nav class="nav">
      <a class="brand" href="./index.html">Landing</a>
      <a href="./about.html">О проекте</a>
      <a href="./docs.html">Документация</a>
    </nav>
    <header class="hero">
      <h1>HTML‑редактор для создания WEB‑страниц</h1>
      <p>Дипломный проект: IDE в браузере с live preview и AI‑помощником.</p>
      <div class="cta">
        <a class="btn" href="./about.html">Смотреть</a>
        <button class="btn outline" id="toast">Показать уведомление</button>
      </div>
    </header>
    <section class="grid">
      <article class="card"><h2>Файлы и папки</h2><p>Древовидная структура проекта, вкладки, экспорт ZIP.</p></article>
      <article class="card"><h2>Live Preview</h2><p>Обновление в реальном времени, перехват console и ошибок.</p></article>
      <article class="card"><h2>AI helper</h2><p>Генерация фрагментов кода и быстрые подсказки.</p></article>
    </section>
    <footer class="footer">© ${new Date().getFullYear()} Diploma</footer>
    <script src="./script.js"></script>
  </body>
</html>`
    const about = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>О проекте</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <nav class="nav">
      <a class="brand" href="./index.html">Landing</a>
      <a href="./about.html">О проекте</a>
      <a href="./docs.html">Документация</a>
    </nav>
    <main class="page">
      <h1>О проекте</h1>
      <p>Редактор поддерживает HTML/CSS/JS, форматирование, Problems, ZIP‑экспорт и AI‑подсказки.</p>
      <p><a href="./docs.html">Перейти к документации</a></p>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`
    const docs = `# Документация\n\n- **Создание файлов**: кнопка "+ File" или "Upload".\n- **Entry HTML**: выберите HTML файл и нажмите "Set entry HTML".\n- **Preview**: обновляется автоматически.\n\n## Горячие клавиши Monaco\n- Ctrl+F: поиск\n- Alt+Shift+F: форматирование (если включено/добавлено)\n`
    const css = `*{box-sizing:border-box}body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;margin:0;padding:24px;background:#f7f8fb;color:#0f172a}a{color:#2563eb;text-decoration:none}a:hover{text-decoration:underline}.nav{display:flex;gap:14px;align-items:center;padding:12px 14px;border:1px solid rgba(0,0,0,.08);border-radius:14px;background:#fff}.nav .brand{font-weight:900;margin-right:auto}.hero{margin-top:14px;padding:22px;border:1px solid rgba(0,0,0,.08);border-radius:18px;background:#fff}.cta{display:flex;gap:12px;margin-top:14px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:14px;border:1px solid rgba(0,0,0,.12);background:#4f8cff;color:#fff;cursor:pointer}.btn.outline{background:#fff;color:#0f172a}.grid{margin-top:14px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.card{padding:14px;border:1px solid rgba(0,0,0,.08);border-radius:18px;background:#fff}.page{margin-top:14px;padding:18px;border:1px solid rgba(0,0,0,.08);border-radius:18px;background:#fff}.footer{margin-top:14px;opacity:.7;font-size:12px}`
    const js = `document.getElementById('toast')?.addEventListener('click', () => {
  console.log('Hello from Landing template!');
  alert('Готово! Это пример интерактива.');
});`

    const nodes = base.nodes.filter((n) => n.kind !== 'file')
    nodes.push(
      mkFile(base.rootId, 'index.html', 'html', index),
      mkFile(base.rootId, 'about.html', 'html', about),
      mkFile(base.rootId, 'docs.md', 'md', docs),
      mkFile(base.rootId, 'style.css', 'css', css),
      mkFile(base.rootId, 'script.js', 'js', js),
    )
    const entry = nodes.find((n) => n.kind === 'file' && n.name === 'index.html')!
    return {
      projectName: 'Landing',
      nodes,
      rootId: base.rootId,
      currentFileId: entry.id,
      openTabs: [entry.id],
      expandedIds: [base.rootId],
      entryHtmlId: entry.id,
    }
  }

  if (c === '2') {
    const nodes = base.nodes.filter((n) => n.kind !== 'file')
    nodes.push(
      mkFile(base.rootId, 'index.html', 'html', defaultContent('index.html', 'html')),
      mkFile(
        base.rootId,
        'about.html',
        'html',
        `<!doctype html><html lang="ru"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>About</title><link rel="stylesheet" href="./style.css"/></head><body><h1>About</h1><p>Portfolio page.</p><a href="./index.html">Home</a></body></html>`,
      ),
      mkFile(
        base.rootId,
        'contacts.html',
        'html',
        `<!doctype html><html lang="ru"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Contacts</title><link rel="stylesheet" href="./style.css"/></head><body><h1>Contacts</h1><p>email@example.com</p><a href="./index.html">Home</a></body></html>`,
      ),
      mkFile(base.rootId, 'style.css', 'css', defaultContent('style.css', 'css')),
      mkFile(base.rootId, 'script.js', 'js', defaultContent('script.js', 'js')),
    )
    const entry = nodes.find((n) => n.kind === 'file' && n.name === 'index.html')!
    return {
      projectName: 'Portfolio',
      nodes,
      rootId: base.rootId,
      currentFileId: entry.id,
      openTabs: [entry.id],
      expandedIds: [base.rootId],
      entryHtmlId: entry.id,
    }
  }

  const entry = base.nodes.find((n) => n.kind === 'file' && n.name === 'index.html')!
  return {
    projectName: 'My Website',
    nodes: base.nodes,
    rootId: base.rootId,
    currentFileId: entry.id,
    openTabs: [entry.id],
    expandedIds: [base.rootId],
    entryHtmlId: entry.id,
  }
}
