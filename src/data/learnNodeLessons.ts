import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 4: Node.js & Backend — логически продолжает клиентский JS: сервер, I/O, безопасность. */
export const NODE_LESSONS: LearnLesson[] = [
  {
    id: 'node-01-intro-node',
    courseId: 'node',
    title: 'Введение в Node.js',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Серверный JavaScript и движок V8' },
      {
        type: 'p',
        text: 'Node.js — это не отдельный язык, а среда выполнения JavaScript вне браузера, построенная на движке V8 (тот же, что использует Chromium). V8 компилирует JS в машинный код, применяя оптимизации вроде инлайнинга и скрытых классов для повторяющихся структур объектов. Понимание того, что под капотом исполняется именно V8, помогает отлаживать утечки памяти и неожиданные задержки: профилировщик Node привязан к той же модели объектов и сборщику мусора, что и в Chrome.',
      },
      {
        type: 'p',
        text: 'Ключевое отличие Node от браузера — отсутствие DOM, window и ограничений однопоточной модели с главным потоком UI. Вместо этого ядро Node предоставляет модули fs, net, http, child_process и привязку к libuv — библиотеке, которая реализует пул потоков для блокирующих операций и очередь событий для остального. Таким образом, «однопоточный» JavaScript в Node не означает, что диск и сеть всегда блокируют цикл: большинство I/O в Node асинхронно и делегируется системным вызовам.',
      },
      {
        type: 'p',
        text: 'Event Loop (цикл событий) в Node устроен сложнее, чем в браузере: помимо макрозадач (таймеры, I/O callbacks) и микрозадач (Promise.then, queueMicrotask), существуют фазы poll, check, close callbacks и приоритет process.nextTick, который выполняется раньше микрозадач и может «голодать» I/O при злоупотреблении. Для серверной нагрузки критично не выполнять тяжёлую синхронную работу в колбэках на главном потоке: она задержит обработку всех остальных запросов.',
      },
      {
        type: 'h2',
        text: 'Модульность и экосистема npm',
      },
      {
        type: 'p',
        text: 'С версии поддержки ES-модулей Node различает CommonJS (require) и ESM (import). В продакшене важно явно указывать `"type": "module"` в package.json или использовать расширения .mjs/.cjs, чтобы избежать двусмысленности. Реестр npm — крупнейшая экосистема пакетов; при выборе зависимостей оценивайте частоту обновлений, размер транзитивного дерева и наличие security advisories.',
      },
      {
        type: 'p',
        text: 'Связь с фронтенд-треком (HTML/CSS/JS) такова: те же языковые конструкции (async/await, деструктуризация, модули) переносятся на сервер, но меняется контекст — вместо манипуляции DOM вы проектируете протоколы, схемы данных и политики доступа. Следующие уроки опираются на этот фундамент при построении HTTP-сервисов.',
      },
      {
        type: 'ul',
        items: [
          'V8: JIT, оптимизирующий компилятор, GC — общие темы с браузером.',
          'libuv: event loop, пул потоков, async I/O.',
          'Не блокировать event loop тяжёлыми CPU-задачами без worker_threads.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте clinic.js или встроенный --inspect с Chrome DevTools для профилирования задержек event loop; флаги NODE_OPTIONS могут влиять на пул потоков libuv.',
      },
      {
        type: 'selfcheck',
        items: [
          'Объясните, чем nextTick отличается от setImmediate и от очереди Promise.',
          'Почему fs.readFileSync в обработчике HTTP-запроса опасен под нагрузкой?',
          'Назовите три модуля Node, которых нет в браузерной среде.',
          'Как связаны package.json и разрешение модулей в Node?',
        ],
      },
    ],
    sampleCode: `// Псевдокод: порядок в одном тике (упрощённо)
setTimeout(() => console.log('timer'), 0);
Promise.resolve().then(() => console.log('micro'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');
// sync → nextTick → micro → timer`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Node: Event Loop (демо в браузере)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Очереди задач</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Микро- и макрозадачи</h1>
      <p id="log"></p>
      <button type="button" id="run">Запустить демо</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0c1222; color: #e2e8f0; padding: 1.5rem; }
#log { white-space: pre-wrap; font-family: ui-monospace, monospace; font-size: 0.9rem; }
button { margin-top: 1rem; padding: 0.5rem 1rem; border-radius: 8px; border: none; background: #22c55e; color: #052e16; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `const logEl = document.getElementById('log');
function line(s) {
  logEl.textContent += s + '\\n';
}
document.getElementById('run')?.addEventListener('click', () => {
  logEl.textContent = '';
  line('1 sync start');
  Promise.resolve().then(() => line('4 microtask'));
  queueMicrotask(() => line('5 queueMicrotask'));
  setTimeout(() => line('6 macrotask'), 0);
  line('2 sync end');
  Promise.resolve().then(() => line('3 second micro'));
});`,
        },
      ],
    },
  },
  {
    id: 'node-02-express',
    courseId: 'node',
    title: 'Работа с Express.js',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Минималистичный HTTP-фреймворк' },
      {
        type: 'p',
        text: 'Express — де-факто стандарт для создания HTTP-серверов на Node: тонкая обёртка над модулем http с маршрутизацией по методам и путям, поддержкой параметров (:id), вложенных роутеров и единообразной цепочкой middleware. Философия «минимализма» означает, что из коробки нет ORM и встроенной валидации — вы подключаете то, что нужно проекту, что снижает связность, но требует дисциплины при выборе библиотек.',
      },
      {
        type: 'p',
        text: 'Роутинг в Express строится на сопоставлении пути и HTTP-метода. Обработчики получают объекты req (входящий запрос) и res (ответ); третий аргумент next передаёт управление следующему middleware или завершает цепочку ошибкой. Для REST API часто используют express.json() для парсинга тела запроса и явные коды статусов (201 Created, 204 No Content, 404 Not Found).',
      },
      {
        type: 'p',
        text: 'Отличие от статической выдачи файлов в браузерном треке: на сервере вы определяете контракт API — формат JSON, коды ошибок, заголовки кэширования. Клиент (React, SPA или мобильное приложение) потребляет эти эндпоинты; поэтому версионирование (/api/v1/...) и стабильность схем ответов не менее важны, чем вёрстка на фронте.',
      },
      {
        type: 'h2', text: 'Структура приложения' },
      {
        type: 'p',
        text: 'В учебных проектах допустим один файл app.js; в продакшене разделяйте маршруты по модулям, выносите конфигурацию порта и секретов в переменные окружения, подключайте логгер (pino, winston). Обработка «не найдено» и глобальный обработчик ошибок должны быть последними в цепочке, иначе клиент получит неинформативные ответы.',
      },
      {
        type: 'p',
        text: 'Связь с предыдущими курсами: вы уже знакомы с fetch на клиенте; здесь вы реализуете сторону сервера, которая принимает те же GET/POST и возвращает JSON. Понимание статусов HTTP и заголовков Content-Type переносится напрямую из основ веба.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для типобезопасности рассмотрите tRPC или OpenAPI-генерацию клиентов; для Express 5 следите за изменениями в обработке асинхронных ошибок (обёртка asyncHandler).',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем app.use отличается от app.get?',
          'Зачем вызывать next(err) в middleware?',
          'Как вернуть JSON с кодом 201?',
          'Где в коде разместить express.json() и почему?',
        ],
      },
    ],
    sampleCode: `import express from 'express';
const app = express();
app.use(express.json());
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, ts: Date.now() });
});
app.post('/api/echo', (req, res) => {
  res.status(200).json({ body: req.body });
});
app.listen(3000, () => console.log('listening on 3000'));`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Express: макет API (код в комментарии)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>REST в браузере</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Имитация REST</h1>
      <button type="button" id="get">GET /health</button>
      <button type="button" id="post">POST /echo</button>
      <pre id="out"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #111827; color: #f9fafb; padding: 1.5rem; }
button { margin-right: 0.5rem; padding: 0.45rem 0.9rem; border-radius: 8px; border: 1px solid #374151; background: #1f2937; color: #e5e7eb; cursor: pointer; }
pre { margin-top: 1rem; background: #030712; padding: 1rem; border-radius: 10px; overflow: auto; }`,
        },
        {
          name: 'script.js',
          content: `const out = document.getElementById('out');
const mem = { health: { ok: true }, echo: null };
document.getElementById('get')?.addEventListener('click', () => {
  out.textContent = JSON.stringify(mem.health, null, 2);
});
document.getElementById('post')?.addEventListener('click', () => {
  mem.echo = { message: 'hello', n: Date.now() };
  out.textContent = JSON.stringify(mem.echo, null, 2);
});`,
        },
      ],
    },
  },
  {
    id: 'node-03-middleware-security',
    courseId: 'node',
    title: 'Middleware и Безопасность',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Слой защиты и парсинга' },
      {
        type: 'p',
        text: 'Middleware в Express — функции (req, res, next) => void, образующие конвейер: запрос проходит через CORS, логирование, аутентификацию, валидацию, затем доходит до конечного обработчика. Порядок подключения критичен: например, CORS должен отвечать на preflight OPTIONS до того, как маршрут вернёт 404.',
      },
      {
        type: 'p',
        text: 'CORS (Cross-Origin Resource Sharing) — механизм браузера, а не «настройка сервера для красоты». Сервер выставляет заголовки Access-Control-Allow-Origin и др.; при жёсткой политике указывайте конкретный origin вместо *, если используются куки с credentials. Для API без браузера CORS не применяется, но для SPA это обязательная тема.',
      },
      {
        type: 'p',
        text: 'Helmet задаёт безопасные заголовки (X-Content-Type-Options, X-Frame-Options и др.), снижая риски XSS и clickjacking. Он не заменяет валидацию входных данных и параметризованные SQL-запросы. Парсинг JSON через express.json({ limit: \'100kb\' }) ограничивает атаки на исчерпание памяти; для multipart используйте multer с лимитами.',
      },
      {
        type: 'p',
        text: 'Централизованный обработчик ошибок (четыре аргумента (err, req, res, next)) позволяет не дублировать try/catch в каждом маршруте: асинхронные обработчики должны передавать отклонения в next(err). Это соединяется с клиентским JS: предсказуемый формат { error: { code, message } } упрощает разбор на фронте.',
      },
      {
        type: 'h2', text: 'Угрозы и смягчение' },
      {
        type: 'p',
        text: 'Регулярно обновляйте зависимости (npm audit), избегайте eval с пользовательским вводом, применяйте rate limiting на уровне reverse proxy или express-rate-limit. Эти практики дополняют знания о формах и XSS из HTML-курса, перенесённые на серверный контекст.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: сочетайте helmet с явной настройкой Content Security Policy под ваш фронт; слишком строгий CSP сломает inline-скрипты — используйте nonce или хэши.',
      },
      {
        type: 'selfcheck',
        items: [
          'Опишите сценарий preflight OPTIONS.',
          'Зачем limit у express.json?',
          'Как пробросить ошибку из async-роута в центральный handler?',
          'Чем SameSite=Strict помогает против CSRF?',
        ],
      },
    ],
    sampleCode: `import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
const app = express();
app.use(helmet());
app.use(cors({ origin: 'https://app.example.com', credentials: true }));
app.use(express.json({ limit: '256kb' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: { code: 'INTERNAL' } });
});`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Безопасность: чеклист',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Чеклист безопасности API</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Чеклист middleware</h1>
      <ul id="list"></ul>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #fefce8; color: #422006; padding: 1.5rem; line-height: 1.5; }
ul { max-width: 40rem; }`,
        },
        {
          name: 'script.js',
          content: `const items = [
  'Helmet для заголовков',
  'CORS с явным origin',
  'Лимит тела JSON',
  'Центральный error handler',
  'Rate limit на /login',
];
const ul = document.getElementById('list');
items.forEach((t) => {
  const li = document.createElement('li');
  li.textContent = t;
  ul?.appendChild(li);
});`,
        },
      ],
    },
  },
  {
    id: 'node-04-api-data',
    courseId: 'node',
    title: 'Работа с API и Данными',
    blocks: [
      { type: 'chapter', text: 'Глава 4. REST и персистентность' },
      {
        type: 'p',
        text: 'REST (Representational State Transfer) — архитектурный стиль, а не протокол: ресурсы идентифицируются URI, операции сопоставляются с HTTP-методами (GET идемпотентен, POST создаёт, PUT/PATCH обновляют, DELETE удаляет). Идемпотентность и кэшируемость GET — важные свойства для CDN и клиентских повторов.',
      },
      {
        type: 'p',
        text: 'SQLite — встраиваемая СУБД в одном файле: идеальна для учебных сервисов, прототипов и низконагруженных API. В Node популярны better-sqlite3 (синхронный API в worker thread pool) и sqlite3 с асинхронным API. Всегда используйте параметризованные запросы (?, :name), чтобы исключить SQL-инъекции — аналогично тому, как на клиенте экранируют пользовательский ввод.',
      },
      {
        type: 'p',
        text: 'Слой доступа к данным (repository) отделяет SQL от HTTP: маршруты вызывают функции findById, create, list с явными типами или JSDoc. Транзакции (BEGIN … COMMIT) обеспечивают атомарность при нескольких операциях. Миграции схемы (knex, drizzle-kit) фиксируют историю изменений таблиц — в продакшене неизменяемые DDL-скрипты предпочтительнее ручного ALTER.',
      },
      {
        type: 'p',
        text: 'Связь с фронтендом: JSON как универсальный формат обмена; пагинация через query (?page=&limit=), фильтрация и сортировка — документируйте контракт. GraphQL и gRPC — альтернативы REST для сложных клиентов; для учебного стека REST остаётся наиболее прозрачным.',
      },
      {
        type: 'p',
        text: 'Нормализация данных и индексы в SQLite ускоряют выборки; EXPLAIN QUERY PLAN помогает найти узкие места. Эти темы продолжают логику структурирования информации из курса по HTML (семантика) на уровне хранения.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для высокой конкуренции записей рассмотрите PostgreSQL; SQLite подходит для read-mostly и одного писателя.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему GET не должен менять состояние?',
          'Приведите пример SQL-инъекции и способ защиты.',
          'Когда нужна транзакция?',
          'Чем PATCH отличается от PUT в типичном REST?',
        ],
      },
    ],
    sampleCode: `// Параметризованный запрос (концептуально)
// db.prepare('SELECT * FROM notes WHERE id = ?').get(id)
import Database from 'better-sqlite3';
const db = new Database('app.db');
db.exec(\`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    body TEXT
  );
\`);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'REST: заметки (клиент)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Заметки (локально)</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Локальный store заметок</h1>
      <input id="title" placeholder="Заголовок" />
      <button type="button" id="add">Добавить</button>
      <ul id="notes"></ul>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; padding: 1.5rem; }
input { padding: 0.4rem; margin-right: 0.5rem; width: 14rem; }
button { padding: 0.4rem 0.8rem; border-radius: 8px; border: none; background: #6366f1; color: #fff; cursor: pointer; }
ul { margin-top: 1rem; padding-left: 1.2rem; }`,
        },
        {
          name: 'script.js',
          content: `/** @type {{id:number;title:string}[]} */
let notes = [];
let id = 1;
function render() {
  const ul = document.getElementById('notes');
  ul.innerHTML = '';
  notes.forEach((n) => {
    const li = document.createElement('li');
    li.textContent = n.title;
    ul.appendChild(li);
  });
}
document.getElementById('add')?.addEventListener('click', () => {
  const t = document.getElementById('title').value.trim();
  if (!t) return;
  notes.push({ id: id++, title: t });
  document.getElementById('title').value = '';
  render();
});
render();`,
        },
      ],
    },
  },
  {
    id: 'node-05-fs',
    courseId: 'node',
    title: 'Файловая система (fs)',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Чтение и запись без блокировок' },
      {
        type: 'p',
        text: 'Модуль fs предоставляет доступ к файловой системе ОС. В Node рекомендуется использовать промисифицированный API из fs/promises или async-обёртки, избегая блокирующих вызовов readFileSync в горячих путях. Для больших файлов предпочтительны потоки (createReadStream), о которых следующий урок.',
      },
      {
        type: 'p',
        text: 'Пути следует нормализовать через path.join и проверять, что разрешённый путь остаётся внутри разрешённого корня (защита от path traversal ../). При работе с пользовательскими именами файлов запрещайте управляющие символы и зарезервированные имена Windows.',
      },
      {
        type: 'p',
        text: 'Метаданные (stat) дают размер, время модификации и тип (файл/каталог); для наблюдения за изменениями — fs.watch (с оговорками на разных ОС) или внешние утилиты. Логирование операций I/O помогает расследовать повреждения данных.',
      },
      {
        type: 'p',
        text: 'Кодировка: для текста UTF-8 по умолчанию; для бинарных данных используйте Buffer без указания encoding. Сжатие (zlib) часто комбинируется со стримами при выдаче статики.',
      },
      {
        type: 'p',
        text: 'Связь с веб-курсом: загрузка файлов в браузере — клиентская сторона; на сервере вы сохраняете поток в диск или объектное хранилище (S3-совместимое). Понимание fs необходимо для шаблонизаторов, генерации отчётов и раздачи user-generated content.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для атомарной записи пишите во временный файл и переименовывайте (rename) — многие ФС делают rename атомарным в пределах тома.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему readFileSync опасен в обработчике запросов?',
          'Как защититься от path traversal?',
          'Чем отличается readdir от opendir (новый API)?',
          'Когда нужен fs.promises vs createReadStream?',
        ],
      },
    ],
    sampleCode: `import { readFile, writeFile, mkdir } from 'fs/promises';
import path from 'path';
const safe = (root, userPath) => {
  const resolved = path.resolve(root, userPath);
  if (!resolved.startsWith(path.resolve(root))) throw new Error('path escape');
  return resolved;
};`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'FS: виртуальное дерево',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Виртуальная ФС</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Имитация каталога</h1>
      <button type="button" id="add">Добавить файл</button>
      <pre id="tree"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: ui-monospace, monospace; background: #18181b; color: #fafafa; padding: 1.5rem; }
button { padding: 0.4rem 0.8rem; border-radius: 6px; border: 1px solid #3f3f46; background: #27272a; color: #fafafa; cursor: pointer; }
pre { margin-top: 1rem; }`,
        },
        {
          name: 'script.js',
          content: `const tree = { '/': ['readme.txt', 'src/'] };
function render() {
  document.getElementById('tree').textContent = JSON.stringify(tree, null, 2);
}
document.getElementById('add')?.addEventListener('click', () => {
  tree['/'].push('file-' + Math.floor(Math.random() * 1000) + '.txt');
  render();
});
render();`,
        },
      ],
    },
  },
  {
    id: 'node-06-streams-buffers',
    courseId: 'node',
    title: 'Стримы и Буферы',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Потоковая обработка' },
      {
        type: 'p',
        text: 'Buffer — представление сырой памяти фиксированной длины; в современном коде предпочтительны Uint8Array и встроенные методы кодирования, но Buffer остаётся в API Node. Понимание endianness и кодировок (hex, base64) важно при работе с криптографией и сетевыми протоколами.',
      },
      {
        type: 'p',
        text: 'Потоки (streams) в Node реализуют модель readable / writable / duplex / transform. Пайпинг (src.pipe(dst)) связывает выход одного потока со входом другого с обратным давлением (backpressure): при заполнении буфера приёмник сигнализирует источнику снизить темп. Это предотвращает исчерпание памяти при копировании гигабайтных файлов.',
      },
      {
        type: 'p',
        text: 'Transform-потоки (например, zlib.createGzip()) позволяют сжимать «на лету» при отдаче HTTP-ответа. Async iterators (for await) упрощают потребление readable-потоков в асинхронных функциях.',
      },
      {
        type: 'p',
        text: 'Ошибки на потоках нужно подписывать явно (stream.on(\'error\')); необработанная ошибка может завершить процесс. В HTTP-сервере разрыв клиента также генерирует события, которые следует логировать без падения всего приложения.',
      },
      {
        type: 'p',
        text: 'Связь с браузером: Streams API в WHATWG родственна концепциям Node, но API отличается; при переносе кода учитывайте адаптеры. Для загрузки больших тел запросов в Express используйте потоковый парсер или внешнее хранилище.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: pipeline() из stream/promises корректно завершает цепочку и пробрасывает ошибки; предпочитайте её ручному pipe.',
      },
      {
        type: 'selfcheck',
        items: [
          'Что такое backpressure в потоках?',
          'Зачем нужен highWaterMark?',
          'Когда использовать Transform вместо Duplex?',
          'Как кодировать строку в base64 в Buffer?',
        ],
      },
    ],
    sampleCode: `import { createReadStream, createWriteStream } from 'fs';
import { pipeline } from 'stream/promises';
import { createGzip } from 'zlib';
await pipeline(
  createReadStream('in.txt'),
  createGzip(),
  createWriteStream('in.txt.gz'),
);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Поток символов',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Chunk reader</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Порционное чтение (имитация)</h1>
      <textarea id="src" rows="4" cols="50">Длинный текст...</textarea>
      <button type="button" id="go">Обработать чанками</button>
      <pre id="out"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #ecfdf5; color: #064e3b; padding: 1.5rem; }
textarea { width: 100%; max-width: 32rem; display: block; margin-bottom: 0.5rem; }
button { padding: 0.4rem 0.8rem; border-radius: 8px; border: none; background: #059669; color: #fff; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('go')?.addEventListener('click', () => {
  const t = document.getElementById('src').value;
  const chunk = 8;
  const lines = [];
  for (let i = 0; i < t.length; i += chunk) {
    lines.push('[' + t.slice(i, i + chunk) + ']');
  }
  document.getElementById('out').textContent = lines.join('\\n');
});`,
        },
      ],
    },
  },
  {
    id: 'node-07-jwt',
    courseId: 'node',
    title: 'Аутентификация (JWT)',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Токены и доверие' },
      {
        type: 'p',
        text: 'JWT (JSON Web Token) — компактное представление утверждений в виде трёх частей, разделённых точкой: заголовок (алгоритм), полезная нагрузка (claims), подпись. Подпись HMAC-SHA256 строится общим секретом; асимметричные алгоритмы (RS256) используют пару ключей — удобно при нескольких сервисах-потребителях.',
      },
      {
        type: 'p',
        text: 'Токены не шифруют данные по умолчанию — только подписывают целостность. Не помещайте в payload секреты и персональные данные без шифрования. Срок жизни (exp) и audience (aud) ограничивают окно атаки и область применения токена.',
      },
      {
        type: 'p',
        text: 'В Express проверка JWT обычно оформляется как middleware: извлечь Bearer из Authorization, верифицировать подпись и exp, поместить claims в req.user. Для обновления сессий применяют refresh-токены (долгоживущие, хранимые httpOnly Secure) и короткоживущие access-токены.',
      },
      {
        type: 'p',
        text: 'Сравнение с cookie-сессиями: JWT удобен для stateless API и микросервисов, но отзыв токена сложнее — нужны чёрные списки или короткий TTL. OWASP рекомендует хранить токены в памяти SPA или httpOnly cookies, а не localStorage при риске XSS.',
      },
      {
        type: 'p',
        text: 'Связь с клиентским JS: вы уже изучали fetch с заголовками; здесь вы формируете серверную политику, когда требовать Authorization и как отвечать 401 vs 403.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте jose или jsonwebtoken с явным allowlist алгоритмов; атаки «alg: none» исторически встречались на плохих реализациях.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем отличается аутентификация от авторизации?',
          'Почему хранение JWT в localStorage рискованно?',
          'Зачем поле exp?',
          'Когда выбрать RS256 вместо HS256?',
        ],
      },
    ],
    sampleCode: `import jwt from 'jsonwebtoken';
const secret = process.env.JWT_SECRET;
const token = jwt.sign({ sub: 'user-1', role: 'editor' }, secret, { expiresIn: '15m' });
const payload = jwt.verify(token, secret);
console.log(payload.sub);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JWT: декодер (без проверки подписи)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>JWT payload</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Декодирование payload (учебное)</h1>
      <p>Вставьте JWT (три части через точку). Подпись не проверяется.</p>
      <textarea id="jwt" rows="3" cols="60"></textarea>
      <button type="button" id="dec">Декодировать</button>
      <pre id="out"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #1e1b4b; color: #e0e7ff; padding: 1.5rem; }
textarea { width: 100%; max-width: 36rem; font-family: ui-monospace, monospace; font-size: 0.85rem; }
button { margin-top: 0.5rem; padding: 0.4rem 0.8rem; border-radius: 8px; border: none; background: #818cf8; color: #1e1b4b; font-weight: 700; cursor: pointer; }
pre { margin-top: 1rem; background: #312e81; padding: 1rem; border-radius: 8px; }`,
        },
        {
          name: 'script.js',
          content: `function b64urlToJson(part) {
  const pad = part.length % 4 === 0 ? '' : '='.repeat(4 - (part.length % 4));
  const json = atob(part.replace(/-/g, '+').replace(/_/g, '/') + pad);
  return JSON.parse(json);
}
document.getElementById('dec')?.addEventListener('click', () => {
  const raw = document.getElementById('jwt').value.trim();
  const parts = raw.split('.');
  const out = document.getElementById('out');
  if (parts.length < 2) {
    out.textContent = 'Нужны минимум header и payload';
    return;
  }
  try {
    out.textContent =
      'header:\\n' + JSON.stringify(b64urlToJson(parts[0]), null, 2) + '\\n\\npayload:\\n' + JSON.stringify(b64urlToJson(parts[1]), null, 2);
  } catch (e) {
    out.textContent = String(e);
  }
});`,
        },
      ],
    },
  },
  {
    id: 'node-08-mini-notes-api',
    courseId: 'node',
    title: 'Мини-проект: Backend API заметок',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Интеграция навыков' },
      {
        type: 'p',
        text: 'Итоговый мини-проект объединяет Express, middleware безопасности, REST-эндпоинты CRUD для заметок и персистентность в SQLite. Архитектурно выделяют слои: routes → controllers → services → repositories. Такое разделение упрощает тестирование и замену хранилища.',
      },
      {
        type: 'p',
        text: 'Контракт API: GET /api/notes, GET /api/notes/:id, POST /api/notes { title, body }, PATCH /api/notes/:id, DELETE /api/notes/:id. Ответы об ошибках унифицированы. Для аутентификации добавьте middleware JWT на мутирующие маршруты.',
      },
      {
        type: 'p',
        text: 'Тестирование: supertest для HTTP-интеграционных тестов без поднятия реального порта; фикстуры БД — во временный файл или in-memory SQLite. Нагрузочное тестирование (autocannon) выявляет узкие места до продакшена.',
      },
      {
        type: 'p',
        text: 'Деплой: переменные окружения для секретов и DATABASE_URL; процесс-менеджер (pm2, systemd) или контейнер Docker. Reverse proxy (nginx, Caddy) завершает TLS и проксирует на локальный порт Node.',
      },
      {
        type: 'p',
        text: 'Этот проект завершает серверный трек и готовит к курсу по React: вы сможете подключить SPA как клиент к тому же API. Не дублируя основы HTTP из первых курсов, мы углубили серверную реализацию.',
      },
      {
        type: 'h2', text: 'Расширения' },
      {
        type: 'p',
        text: 'Дополнительно: пагинация, поиск по тексту, теги, версионирование заметок. Документируйте API в OpenAPI 3 для автогенерации клиентов.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: вынесите валидацию тел запросов в Zod или Joi и используйте одну схему на сервере и (при желании) на клиенте.',
      },
      {
        type: 'selfcheck',
        items: [
          'Нарисуйте схему слоёв вашего приложения.',
          'Какие индексы нужны таблице notes при поиске по title?',
          'Как откатить миграцию без потери данных?',
          'Что логировать при каждом запросе в продакшене?',
        ],
      },
    ],
    sampleCode: `// Скелет маршрутов (учебный)
import { Router } from 'express';
const r = Router();
r.get('/notes', async (_req, res) => {
  res.json({ items: [] });
});
r.post('/notes', async (req, res) => {
  const { title, body } = req.body;
  if (!title) return res.status(400).json({ error: { code: 'VALIDATION' } });
  res.status(201).json({ id: 1, title, body });
});
export default r;`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Мини API: спецификация',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Notes API spec</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>REST заметок</h1>
      <table>
        <thead><tr><th>Метод</th><th>Путь</th><th>Действие</th></tr></thead>
        <tbody id="tb"></tbody>
      </table>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #fafafa; color: #171717; padding: 1.5rem; }
table { border-collapse: collapse; width: 100%; max-width: 36rem; }
th, td { border: 1px solid #e5e5e5; padding: 0.5rem 0.75rem; text-align: left; }
th { background: #f5f5f5; }`,
        },
        {
          name: 'script.js',
          content: `const rows = [
  ['GET', '/api/notes', 'Список'],
  ['GET', '/api/notes/:id', 'Одна'],
  ['POST', '/api/notes', 'Создать'],
  ['PATCH', '/api/notes/:id', 'Обновить'],
  ['DELETE', '/api/notes/:id', 'Удалить'],
];
const tb = document.getElementById('tb');
rows.forEach(([m, p, a]) => {
  const tr = document.createElement('tr');
  tr.innerHTML = '<td><code>' + m + '</code></td><td><code>' + p + '</code></td><td>' + a + '</td>';
  tb.appendChild(tr);
});`,
        },
      ],
    },
  },
]
