import { useProjectStore } from '../store/projectStore'
import type { ProjectNode } from '../types/project'
import { now, uid } from './projectUtils'

/**
 * Полный fullstack welcome-проект: Express + CORS + SQLite через sql.js (WASM).
 * Нативный пакет `sqlite3` в WebContainer не собирается — в package.json указан sql.js.
 */
export function buildDemoFullstackProject(): {
  projectName: string
  nodes: ProjectNode[]
  rootId: string
  currentFileId: string
  openTabs: string[]
  expanded: string[]
  entryHtmlId: string
} {
  const rootId = uid()
  const indexId = uid()
  const serverId = uid()
  const pkgId = uid()
  const setupSqlId = uid()
  const readmeId = uid()

  const packageJson = `{
  "name": "notes-fullstack-demo",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.21.2",
    "sql.js": "^1.11.0"
  }
}
`

  const setupSql = `-- Схема БД заметок (SQLite / sql.js)
CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
`

  const serverJs = `import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import initSqlJs from 'sql.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

const dbPath = path.join(__dirname, 'notes.db');

const SQL = await initSqlJs();

let db;
if (fs.existsSync(dbPath)) {
  const buf = fs.readFileSync(dbPath);
  db = new SQL.Database(new Uint8Array(buf));
} else {
  db = new SQL.Database();
  const setup = fs.readFileSync(path.join(__dirname, 'setup.sql'), 'utf8');
  db.run(setup);
  saveDb();
}

function saveDb() {
  const data = db.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

function rowsToJson(execResult) {
  if (!execResult.length) return [];
  const { columns, values } = execResult[0];
  return values.map((row) => {
    const o = {};
    columns.forEach((c, i) => {
      o[c] = row[i];
    });
    return o;
  });
}

app.get('/api/notes', (_req, res) => {
  try {
    const r = db.exec(
      "SELECT id, title, body, created_at FROM notes ORDER BY id DESC",
    );
    res.json(rowsToJson(r));
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

app.post('/api/notes', (req, res) => {
  try {
    const title = String(req.body?.title ?? '').trim() || 'Без названия';
    const body = String(req.body?.body ?? '');
    db.run('INSERT INTO notes (title, body) VALUES (?, ?)', [title, body]);
    saveDb();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

app.delete('/api/notes/:id', (req, res) => {
  try {
    db.run('DELETE FROM notes WHERE id = ?', [req.params.id]);
    saveDb();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(\`Notes API + static on port \${port}\`);
});
`

  const indexHtml = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Заметки — Fullstack Demo</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
            colors: {
              ink: { 950: '#0c1222', 900: '#111827', 50: '#f8fafc' },
            },
          },
        },
      };
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
  </head>
  <body class="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-slate-100 antialiased">
    <div class="mx-auto max-w-2xl px-4 py-10">
      <header class="mb-10 text-center">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/90">WebContainer + Express</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Заметки</h1>
        <p class="mt-2 text-sm text-slate-400">Данные в SQLite (sql.js) на сервере в превью</p>
      </header>

      <form id="form" class="mb-8 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
        <label class="block text-xs font-medium text-slate-400">Заголовок</label>
        <input
          name="title"
          class="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm outline-none ring-indigo-500/40 focus:ring-2"
          placeholder="Новая заметка"
        />
        <label class="mt-3 block text-xs font-medium text-slate-400">Текст</label>
        <textarea
          name="body"
          rows="3"
          class="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-sm outline-none ring-indigo-500/40 focus:ring-2"
          placeholder="Описание…"
        ></textarea>
        <button
          type="submit"
          class="mt-4 w-full rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
        >
          Добавить
        </button>
      </form>

      <div id="list" class="space-y-3"></div>
      <p id="err" class="mt-4 hidden text-center text-sm text-rose-400"></p>
    </div>

    <script>
      const listEl = document.getElementById('list');
      const errEl = document.getElementById('err');
      const form = document.getElementById('form');

      function showErr(msg) {
        errEl.textContent = msg;
        errEl.classList.toggle('hidden', !msg);
      }

      async function loadNotes() {
        showErr('');
        try {
          const r = await fetch('/api/notes');
          if (!r.ok) throw new Error(await r.text());
          const notes = await r.json();
          listEl.innerHTML = '';
          if (!notes.length) {
            listEl.innerHTML =
              '<p class="text-center text-sm text-slate-500">Пока нет заметок</p>';
            return;
          }
          for (const n of notes) {
            const card = document.createElement('div');
            card.className =
              'group flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur';
            card.innerHTML =
              '<div class="min-w-0"><p class="font-semibold text-white">' +
              escapeHtml(n.title) +
              '</p><p class="mt-1 text-sm text-slate-400 whitespace-pre-wrap">' +
              escapeHtml(n.body || '') +
              '</p><p class="mt-2 text-xs text-slate-500">' +
              escapeHtml(n.created_at || '') +
              '</p></div><button type="button" data-id="' +
              n.id +
              '" class="shrink-0 rounded-lg border border-white/15 px-2 py-1 text-xs text-rose-300 hover:bg-rose-500/10">Удалить</button>';
            listEl.appendChild(card);
          }
          listEl.querySelectorAll('button[data-id]').forEach((btn) => {
            btn.addEventListener('click', () => del(btn.getAttribute('data-id')));
          });
        } catch (e) {
          showErr('Ошибка загрузки: ' + e.message);
        }
      }

      function escapeHtml(s) {
        return String(s)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;');
      }

      async function del(id) {
        if (!id || !confirm('Удалить заметку?')) return;
        showErr('');
        try {
          const r = await fetch('/api/notes/' + id, { method: 'DELETE' });
          if (!r.ok) throw new Error(await r.text());
          await loadNotes();
        } catch (e) {
          showErr('Ошибка удаления: ' + e.message);
        }
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        showErr('');
        const fd = new FormData(form);
        try {
          const r = await fetch('/api/notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: fd.get('title'),
              body: fd.get('body'),
            }),
          });
          if (!r.ok) throw new Error(await r.text());
          form.reset();
          await loadNotes();
        } catch (err) {
          showErr('Ошибка сохранения: ' + err.message);
        }
      });

      loadNotes();
    </script>
  </body>
</html>
`

  const readme = `# Notes Fullstack Demo

## Запуск в редакторе (WebContainer)

1. Откройте **Live Preview** → режим **Server**.
2. Нажмите **Run Server** (первый раз выполнится \`npm install\`).
3. После статуса **Running** откроется URL превью — откройте главную страницу.

Сервер (\`server.js\`) раздаёт статику и REST API \`/api/notes\`.

## Почему sql.js, а не sqlite3?

**WebContainer** — это Node.js в браузере без нативных модулей. Пакет **sqlite3** (node-gyp) там не собирается.  
Используется **sql.js** (SQLite на WebAssembly) — тот же SQL, файл \`notes.db\` в виртуальной ФС.

## Локально (настоящий Node)

\`\`\`bash
npm install
node server.js
\`\`\`

Откройте http://localhost:3000

## Файлы

| Файл | Назначение |
|------|------------|
| \`server.js\` | Express, API, sql.js, раздача \`index.html\` |
| \`setup.sql\` | Создание таблицы \`notes\` |
| \`package.json\` | Зависимости |
| \`index.html\` | UI на Tailwind (CDN) |
`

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
      content: indexHtml,
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: serverId,
      kind: 'file',
      name: 'server.js',
      parentId: rootId,
      fileType: 'js',
      content: serverJs,
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: pkgId,
      kind: 'file',
      name: 'package.json',
      parentId: rootId,
      fileType: 'json',
      content: packageJson,
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: setupSqlId,
      kind: 'file',
      name: 'setup.sql',
      parentId: rootId,
      fileType: 'txt',
      content: setupSql,
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: readmeId,
      kind: 'file',
      name: 'README.md',
      parentId: rootId,
      fileType: 'md',
      content: readme,
      createdAt: now(),
      updatedAt: now(),
    },
  ]

  return {
    projectName: 'Notes Fullstack Demo',
    nodes,
    rootId,
    currentFileId: indexId,
    openTabs: [indexId, serverId],
    expanded: [rootId],
    entryHtmlId: indexId,
  }
}

/** Подменяет текущий проект в сторе на демо fullstack (можно вызвать из UI/отладки). */
export function initDemoProject() {
  const d = buildDemoFullstackProject()
  useProjectStore.getState().loadPersistedProject({
    projectName: d.projectName,
    nodes: d.nodes,
    rootId: d.rootId,
    currentFileId: d.currentFileId,
    openTabs: d.openTabs,
    expanded: d.expanded,
    entryHtmlId: d.entryHtmlId,
  })
}
