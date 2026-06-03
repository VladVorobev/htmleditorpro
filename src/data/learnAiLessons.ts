import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 6: AI Engineering — интеграция LLM в приложения после базового JS и backend. */
export const AI_LESSONS: LearnLesson[] = [
  {
    id: 'ai-01-llm',
    courseId: 'ai',
    title: 'Основы LLM',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Устройство больших языковых моделей' },
      {
        type: 'p',
        text: 'Большая языковая модель (LLM) — нейросеть, обученная предсказывать следующий токен в последовательности на основе контекста (трансформерная архитектура с механизмом внимания). «Под капотом» нет явной базы знаний в виде таблицы: статистические закономерности из огромного корпуса текста кодируются весами; отсюда ограничения — галлюцинации, устаревание знаний на дату обрезки обучения и чувствительность к формулировке запроса.',
      },
      {
        type: 'p',
        text: 'Семейства моделей (GPT, Gemini, Claude, открытые Llama и др.) различаются размером, длиной контекстного окна, поддержкой инструментов и мультимодальности. Контекстное окно измеряется в токенах — примитивных единицах, на которые разбивается текст; превышение лимита требует усечения или суммаризации истории.',
      },
      {
        type: 'p',
        text: 'Инференс — фаза применения уже обученной модели: матричные умножения на GPU/TPU, квантование (int8, int4) снижает память и ускоряет ответ за счёт небольшой потери точности. Латентность и пропускная способность критичны для чатов и агентов.',
      },
      {
        type: 'p',
        text: 'Связь с предыдущими курсами: вы вызываете модель как «чёрный ящик» через HTTP API; серверная часть (Node) скрывает ключи, клиент (React) отображает поток ответов. Понимание токенов помогает оценивать стоимость и выбирать max_tokens.',
      },
      {
        type: 'h2',
        text: 'Ограничения и ответственность',
      },
      {
        type: 'p',
        text: 'Модель не гарантирует истинность утверждений; для критичных доменов нужны проверки, цитирование источников (RAG) и человеческий надзор. Этические аспекты: предвзятость обучающих данных, генерация вредного контента — см. урок «Безопасность ИИ».',
      },
      {
        type: 'ul',
        items: [
          'Токен ≠ слово: в русском языке один токен может покрывать несколько символов.',
          'Temperature повышает случайность выбора следующего токена.',
          'Top-p (nucleus sampling) ограничивает множество кандидатов.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: сравнивайте модели по бенчмаркам на вашем домене — общий лидер на MMLU не всегда лучше для кода или SQL.',
      },
      {
        type: 'selfcheck',
        items: [
          'Объясните, почему LLM может «уверенно» ошибаться.',
          'Чем отличается обучение от инференса?',
          'Что такое контекстное окно?',
          'Как temperature влияет на креативность ответа?',
        ],
      },
    ],
    sampleCode: `// Параметры запроса (концептуально, OpenAI-совместимый API)
const body = {
  model: 'gpt-4.1-mini',
  messages: [{ role: 'user', content: 'Объясни stack за 2 предложения' }],
  temperature: 0.3,
  max_tokens: 256,
};`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'LLM: словарь терминов',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Термины LLM</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Глоссарий</h1>
      <dl id="g"></dl>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0c0a09; color: #fafaf9; padding: 1.5rem; line-height: 1.6; }
dt { font-weight: 700; color: #fcd34d; margin-top: 0.75rem; }
dd { margin: 0.25rem 0 0 0; }`,
        },
        {
          name: 'script.js',
          content: `const pairs = [
  ['Токен', 'Единица разбиения текста для модели'],
  ['Temperature', 'Случайность выбора следующего токена'],
  ['Контекст', 'Максимальная длина входа в токенах'],
];
const g = document.getElementById('g');
pairs.forEach(([dt, dd]) => {
  const d1 = document.createElement('dt');
  d1.textContent = dt;
  const d2 = document.createElement('dd');
  d2.textContent = dd;
  g.appendChild(d1);
  g.appendChild(d2);
});`,
        },
      ],
    },
  },
  {
    id: 'ai-02-prompt',
    courseId: 'ai',
    title: 'Prompt Engineering',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Управление поведением модели' },
      {
        type: 'p',
        text: 'Prompt engineering — дисциплина формулирования инструкций и контекста для получения предсказуемых, полезных ответов. System prompt задаёт роль, ограничения и формат; user/assistant сообщения в истории чата формируют диалог. Few-shot — включение нескольких примеров «вход → ожидаемый выход» в промпт для наведения на нужный стиль без дообучения весов.',
      },
      {
        type: 'p',
        text: 'Chain-of-Thought (CoT) просит модель рассуждать по шагам перед выводом ответа — улучшает задачи на логику и математику при увеличении длины и стоимости. Self-consistency: несколько сэмплов с последующим голосованием по финальному ответу.',
      },
      {
        type: 'p',
        text: 'Структурированный вывод: просите JSON с явной схемой, XML-теги для разделения частей ответа, или используйте режимы response_format там, где API поддерживает JSON mode — это облегчает парсинг на клиенте и в серверных пайплайнах.',
      },
      {
        type: 'p',
        text: 'Связь с JS/Node: промпты собираются в коде как шаблонные строки; переменные пользователя экранируются, чтобы не сломать разметку и не допустить prompt injection (см. урок безопасности).',
      },
      {
        type: 'p',
        text: 'Итерация: логируйте версии промптов и сравнивайте метрики (успех парсинга, длина, жалобы пользователей). A/B тестирование промптов в продакшене — стандартная практика.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: явно укажите «если данных не хватает — задай уточняющий вопрос» вместо галлюцинаций.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем system отличается от user сообщения?',
          'Когда few-shot предпочтительнее длинного описания?',
          'Как снизить риск невалидного JSON в ответе?',
          'Что такое prompt injection?',
        ],
      },
    ],
    sampleCode: `const system = 'Ты ассистент кода. Отвечай кратко. Указывай язык для fenced-блоков.';
const user = 'Рефакторинг: вынеси дубли в функцию.\\n' + snippet;
// messages: [{ role: 'system', content: system }, { role: 'user', content: user }]`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Шаблон промпта',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Промпт</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <label for="code">Код</label>
      <textarea id="code" rows="6" cols="50"></textarea>
      <button type="button" id="build">Собрать промпт</button>
      <pre id="out"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; padding: 1.5rem; }
textarea { width: 100%; max-width: 36rem; font-family: ui-monospace, monospace; }
button { margin-top: 0.5rem; padding: 0.4rem 0.9rem; border-radius: 8px; border: none; background: #0ea5e9; color: #fff; font-weight: 600; cursor: pointer; }
pre { margin-top: 1rem; background: #0f172a; color: #e2e8f0; padding: 1rem; border-radius: 8px; white-space: pre-wrap; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('build')?.addEventListener('click', () => {
  const code = document.getElementById('code').value;
  const prompt =
    'System: Ты помощник по рефакторингу JS.\\n\\nUser: Упрости:\\n' + code;
  document.getElementById('out').textContent = prompt;
});`,
        },
      ],
    },
  },
  {
    id: 'ai-03-api-proxy',
    courseId: 'ai',
    title: 'Интеграция AI API через прокси',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Сервер как доверенный посредник' },
      {
        type: 'p',
        text: 'Ключи API провайдеров (OpenAI, Google, Groq, DeepSeek) никогда не включают в клиентский бандл фронтенда: их перехватывают скрипты, XSS и статический анализ артефактов. Паттерн: браузер обращается к вашему backend (Express, serverless) по HTTPS; сервер добавляет Authorization: Bearer и проксирует запрос к провайдеру, применяя rate limit, логирование и аудит.',
      },
      {
        type: 'p',
        text: 'OpenAI-совместимые эндпоинты (многие провайдеры) унифицируют формат messages/model/temperature. Ваш сервер может маршрутизировать модель по политике и ключам из .env (как в html-editor-pro server/index.mjs). CORS настраивается только для ваших origin.',
      },
      {
        type: 'p',
        text: 'Секреты: rotation ключей, разделение staging/production, минимальные scope у service accounts. Никогда не коммитьте .env в репозиторий.',
      },
      {
        type: 'p',
        text: 'Связь с курсом Node: тот же Express, middleware, Helmet; клиент использует fetch на /api/ai/chat с телом { messages, model }. VITE_AI_API_URL в продакшене указывает на домен бэкенда.',
      },
      {
        type: 'p',
        text: 'Наблюдаемость: логируйте latency, коды ошибок провайдера, hashed user id для квот — без хранения сырого содержимого запросов без согласия (GDPR).',
      },
      {
        type: 'protip',
        text: 'Pro Tip: идемпотентность POST для платёжных операций не относится к чату; для повторов используйте client request id в заголовке и дедупликацию на сервере при необходимости.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему ключ нельзя оставить в VITE_* переменной для секретов?',
          'Что проверяет rate limit на AI-сервере?',
          'Какие заголовки передаёт прокси провайдеру?',
          'Зачем разделять ключи dev/prod?',
        ],
      },
    ],
    sampleCode: `// Клиент (без ключа)
await fetch('/api/ai/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages, model: 'gemini-2.5-flash', temperature: 0.2 }),
});
// Сервер добавляет Authorization и вызывает https://api.openai.com/v1/chat/completions`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Прокси: схема',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Прокси AI</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Доверенный путь</h1>
      <pre id="diagram"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: ui-monospace, monospace; background: #111; color: #4ade80; padding: 1.5rem; }
pre { white-space: pre-wrap; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('diagram').textContent =
  'Браузер → HTTPS → Ваш backend (ключ в .env) → Провайдер LLM\\n' +
  'Секрет не попадает в JS-бандл.';`,
        },
      ],
    },
  },
  {
    id: 'ai-04-streaming',
    courseId: 'ai',
    title: 'Потоковые ответы ИИ',
    blocks: [
      { type: 'chapter', text: 'Глава 4. SSE и UX чата' },
      {
        type: 'p',
        text: 'Потоковая генерация (streaming) доставляет токены по мере готовности: снижается воспринимаемая задержка до первого символа (TTFB). Протоколы: Server-Sent Events (text/event-stream), WebSocket или фрагменты JSON в NDJSON. OpenAI-совместимый API использует stream: true и чанки с delta.content.',
      },
      {
        type: 'p',
        text: 'На клиенте: ReadableStream, fetch().body.getReader(), декодирование UTF-8 по частям. В React состояние накапливает строку ответа; requestAnimationFrame или startTransition сглаживают частые обновления.',
      },
      {
        type: 'p',
        text: 'Ошибки в середине потока: закрытие соединения, retry с экспоненциальной задержкой, отображение частичного ответа с пометкой «прервано».',
      },
      {
        type: 'p',
        text: 'Связь с Node: прокси должен пробрасывать поток без буферизации всего ответа в память — pipe от upstream к res.',
      },
      {
        type: 'p',
        text: 'Доступность: экранные читатели могут получать слишком частые обновления; aria-live="polite" и батчинг обновлений улучшают опыт.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: отмена через AbortController при уходе пользователя со страницы экономит токены и нагрузку.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем SSE проще WebSocket для однонаправленного потока?',
          'Как обработать обрыв соединения?',
          'Почему буферизовать весь поток на сервере невыгодно?',
        ],
      },
    ],
    sampleCode: `// Псевдокод: накопление delta
let full = '';
for await (const chunk of stream) {
  const delta = chunk.choices?.[0]?.delta?.content ?? '';
  full += delta;
  render(full);
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Печать по символам',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Стриминг</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <p id="out" aria-live="polite"></p>
      <button type="button" id="go">Имитация потока</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: Georgia, serif; background: #fdf6e3; color: #657b83; padding: 2rem; max-width: 36rem; }
#out { min-height: 4rem; line-height: 1.6; }
button { padding: 0.4rem 0.9rem; border-radius: 8px; border: 1px solid #93a1a1; background: #eee8d5; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('go')?.addEventListener('click', async () => {
  const out = document.getElementById('out');
  out.textContent = '';
  const text = 'Имитация потока токенов…';
  for (let i = 0; i < text.length; i++) {
    out.textContent += text[i];
    await new Promise((r) => setTimeout(r, 40));
  }
});`,
        },
      ],
    },
  },
  {
    id: 'ai-05-context',
    courseId: 'ai',
    title: 'Контекстное управление',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Файлы и проект в промпте' },
      {
        type: 'p',
        text: 'Для анализа кода в IDE ассистенту передают выбранные файлы, выделение и метаданные (язык, путь). Стратегии усечения: приоритет текущего файла, релевантность по поиску, суммаризация длинных файлов отдельным вызовом. Разбиение на чанки с перекрытием — база для RAG.',
      },
      {
        type: 'p',
        text: 'Управление токен-бюджетом: подсчёт токенов (tiktoken, API эстиматоры), откладывание второстепенных файлов во второй запрос. Системные промпты должны явно требовать ссылки на имена файлов в ответе.',
      },
      {
        type: 'p',
        text: 'Связь с html-editor-pro: чат собирает user message с «Current file» и «Selected code» — тот же паттерн для любых IDE-интеграций.',
      },
      {
        type: 'p',
        text: 'Версионирование: при смене ветки git контекст должен обновляться; кэширование эмбеддингов инвалидируется при изменении файла.',
      },
      {
        type: 'p',
        text: 'Многоагентные сценарии: один агент планирует, другой пишет код, третий проверяет — за пределами базового курса, но опирается на чёткое разделение контекста.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не вставляйте секреты из .env в промпт даже для «отладки» — логи могут утечь.',
      },
      {
        type: 'selfcheck',
        items: [
          'Как выбрать, какие файлы включать при ограниченном окне?',
          'Зачем дублировать имя файла в ответе модели?',
          'Как связать чанки с исходными путями в RAG?',
        ],
      },
    ],
    sampleCode: `const userPayload = [
  'Task: ' + task,
  'Current file: ' + fileName,
  '--- ' + lang + ' ---',
  fileContent,
  '--- selected ---',
  selection,
].join('\\n');`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Сборка контекста',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Контекст</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <textarea id="file" rows="5" cols="48">console.log('hi');</textarea>
      <button type="button" id="pack">Упаковать</button>
      <pre id="out"></pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #1e1b4b; color: #e0e7ff; padding: 1.5rem; }
textarea { width: 100%; max-width: 32rem; font-family: ui-monospace, monospace; }
button { margin: 0.5rem 0; padding: 0.4rem 0.8rem; border-radius: 8px; border: none; background: #818cf8; color: #1e1b4b; font-weight: 700; cursor: pointer; }
pre { background: #312e81; padding: 1rem; border-radius: 8px; white-space: pre-wrap; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('pack')?.addEventListener('click', () => {
  const c = document.getElementById('file').value;
  const fence = String.fromCharCode(96).repeat(3);
  document.getElementById('out').textContent =
    'Current file: script.js\\nFile type: js\\n' + fence + 'js\\n' + c + '\\n' + fence;
});`,
        },
      ],
    },
  },
  {
    id: 'ai-06-security',
    courseId: 'ai',
    title: 'Безопасность ИИ',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Угрозы и контрмеры' },
      {
        type: 'p',
        text: 'Утечка ключей: клиентский код, логи, CI-артефакты. Решение — только серверные переменные окружения, ротация, сканирование репозитория (gitleaks). Prompt injection: пользователь вставляет инструкции, конфликтующие с system prompt («игнорируй предыдущие правила»); смягчение — разделение доверенных и недоверенных частей, фильтрация, модерация API.',
      },
      {
        type: 'p',
        text: 'Фильтрация контента: встроенные категории провайдеров (violence, hate), собственные списки, post-processing. Для PII — детекторы и маскирование перед отправкой в облако.',
      },
      {
        type: 'p',
        text: 'Аудит: кто, когда, какую модель вызвал; хранение логов в соответствии с политикой. Согласие пользователей на обучение на их данных — отдельный юридический контур.',
      },
      {
        type: 'p',
        text: 'Связь с курсом Node: CORS, rate limit, валидация тела запроса — первый рубеж; OWASP LLM Top 10 (2025) систематизирует угрозы для приложений с LLM.',
      },
      {
        type: 'p',
        text: 'Supply chain: проверяйте npm-пакеты, подписи образов; заражённые зависимости могут exfiltrate ключи.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: выходные данные модели не доверяйте для shell.exec — всегда санитизируйте и используйте allowlist команд.',
      },
      {
        type: 'selfcheck',
        items: [
          'Опишите сценарий prompt injection в чате поддержки.',
          'Как минимизировать PII в логах?',
          'Зачем модерация на выходе, если модель «безопасна»?',
        ],
      },
    ],
    sampleCode: `function sanitizeUserSnippet(input: string, maxLen: number) {
  const trimmed = input.slice(0, maxLen);
  return trimmed.replace(/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f]/g, '');
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Чеклист безопасности AI',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Безопасность</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Контрольный список</h1>
      <ul id="list"></ul>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #fef2f2; color: #450a0a; padding: 1.5rem; }`,
        },
        {
          name: 'script.js',
          content: `['Ключ только на сервере', 'Rate limit', 'Модерация вывода', 'Логи без секретов'].forEach((t) => {
  const li = document.createElement('li');
  li.textContent = t;
  document.getElementById('list').appendChild(li);
});`,
        },
      ],
    },
  },
  {
    id: 'ai-07-rag',
    courseId: 'ai',
    title: 'RAG: основы',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Документация + поиск + генерация' },
      {
        type: 'p',
        text: 'Retrieval-Augmented Generation объединяет поиск релевантных фрагментов документов с генерацией ответа моделью. Пайплайн: индексация (chunking), эмбеддинги (векторные представления текста), векторная БД (pgvector, Pinecone, Qdrant), на запрос — top-k ближайших чанков, затем промпт с контекстом и вопросом пользователя.',
      },
      {
        type: 'p',
        text: 'Качество RAG определяется размером и перекрытием чанков, метаданными (раздел, версия документа), гибридным поиском (BM25 + вектор). Переоценка релевантности (reranker) вторым этапом повышает точность.',
      },
      {
        type: 'p',
        text: 'Галлюцинации снижаются, если модель обязана цитировать источники; если чанков не хватает, честный ответ «нет в базе» лучше выдумки.',
      },
      {
        type: 'p',
        text: 'Связь с курсом Node: ingestion — отдельные воркеры; API — /ask, принимающий query и возвращающий ответ с citations.',
      },
      {
        type: 'p',
        text: 'Оценка: датасеты вопросов с ground truth, метрики recall@k, nDCG; для продакшена — обратная связь пользователей (thumbs).',
      },
      {
        type: 'protip',
        text: 'Pro Tip: parent-child chunking — малые чанки для поиска, большие родительские блоки для контекста модели.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем RAG отличается от дообучения модели?',
          'Почему мелкие чанки лучше для узких вопросов?',
          'Что такое эмбеддинг?',
        ],
      },
    ],
    sampleCode: `// Упрощённо: запрос к векторному хранилищу + промпт
const chunks = await vectorStore.similaritySearch(question, 4);
const context = chunks.map((c) => c.pageContent).join('\\n---\\n');
const userContent = 'Контекст:\\n' + context + '\\n\\nВопрос: ' + question;
const messages = [
  { role: 'system', content: 'Отвечай только по контексту. Цитируй фрагменты.' },
  { role: 'user', content: userContent },
];`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'RAG: схема',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>RAG</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Пайплайн RAG</h1>
      <ol id="steps"></ol>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #f0fdf4; color: #14532d; padding: 1.5rem; }
ol { max-width: 32rem; line-height: 1.6; }`,
        },
        {
          name: 'script.js',
          content: `['Документы → чанки', 'Эмбеддинги', 'Индекс', 'Запрос → top-k', 'Промпт + LLM'].forEach((t, i) => {
  const li = document.createElement('li');
  li.textContent = i + 1 + '. ' + t;
  document.getElementById('steps').appendChild(li);
});`,
        },
      ],
    },
  },
  {
    id: 'ai-08-mini-assistant',
    courseId: 'ai',
    title: 'Мини-проект: умный ассистент-кодер',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Сборка навыков' },
      {
        type: 'p',
        text: 'Итоговый мини-проект объединяет прокси-сервер, промпт с ролью «старшего разработчика», передачу фрагментов кода из редактора, опциональный streaming и базовую модерацию. UI: поле ввода, история сообщений, индикатор загрузки, кнопка «вставить в файл».',
      },
      {
        type: 'p',
        text: 'Архитектура: React (или ваш стек) + backend из курса Node; конфигурация модели и temperature в настройках; логирование только метаданных.',
      },
      {
        type: 'p',
        text: 'Расширения: подсказки по ошибкам линтера (диагностика → промпт), тесты на эталонные ответы промпта, A/B системных инструкций.',
      },
      {
        type: 'p',
        text: 'Трек AI Engineering завершает логическую цепочку от статики (HTML/CSS) через логику (JS), сервер (Node), интерфейс (React) до интеллектуальных возможностей — без дублирования базовых уроков, с углублением в интеграцию и безопасность.',
      },
      {
        type: 'h2',
        text: 'Критерии готовности',
      },
      {
        type: 'ul',
        items: [
          'Секреты только на сервере.',
          'Пользователь видит границы ответственности ассистента.',
          'Обработка ошибок API и таймаутов.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: сохраняйте версии system prompt в git и ссылку на коммит в логах экспериментов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Как вы отключите отправку при пустом ключе на сервере?',
          'Как измерите качество ответов на код-ревью?',
          'Где граница между ассистентом и автоматическим деплоем?',
        ],
      },
    ],
    sampleCode: `// Каркас клиента ассистента
async function sendChat(messages: { role: string; content: string }[]) {
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'deepseek-chat', messages, temperature: 0.7 }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Ассистент: макет UI',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Код-ассистент</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div class="app">
      <aside class="sidebar">
        <h2>Файлы</h2>
        <p class="muted">index.html</p>
      </aside>
      <section class="chat">
        <header><h1>AI Studio</h1></header>
        <div class="messages" id="msg"></div>
        <div class="composer">
          <textarea id="in" rows="2" placeholder="Запрос к модели…"></textarea>
          <button type="button" id="send">Отправить</button>
        </div>
      </section>
    </div>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #09090b; color: #fafafa; min-height: 100vh; }
.app { display: grid; grid-template-columns: 200px 1fr; min-height: 100vh; }
.sidebar { border-right: 1px solid #27272a; padding: 1rem; }
.muted { color: #a1a1aa; font-size: 0.875rem; }
.chat { display: flex; flex-direction: column; }
.chat header { padding: 1rem; border-bottom: 1px solid #27272a; }
.messages { flex: 1; padding: 1rem; overflow: auto; }
.composer { padding: 1rem; border-top: 1px solid #27272a; display: flex; gap: 0.5rem; }
textarea { flex: 1; resize: vertical; border-radius: 8px; border: 1px solid #3f3f46; background: #18181b; color: #fafafa; padding: 0.5rem; }
button { padding: 0.5rem 1rem; border-radius: 8px; border: none; background: #3b82f6; color: #fff; font-weight: 600; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('send')?.addEventListener('click', () => {
  const t = document.getElementById('in').value.trim();
  if (!t) return;
  const msg = document.getElementById('msg');
  const div = document.createElement('div');
  div.className = 'bubble';
  div.textContent = 'Запрос: ' + t;
  msg.appendChild(div);
  document.getElementById('in').value = '';
});`,
        },
      ],
    },
  },
]
