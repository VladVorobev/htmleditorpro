import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 5: Modern Frontend — React и инструменты после базового HTML/CSS/JS. */
export const REACT_LESSONS: LearnLesson[] = [
  {
    id: 'react-01-basics',
    courseId: 'react',
    title: 'Основы React',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Декларативный UI' },
      {
        type: 'p',
        text: 'React — библиотека для построения пользовательских интерфейсов на основе компонентов: небольших функций или классов, возвращающих дерево элементов (часто через JSX). JSX — синтаксический сахар над вызовами createElement; он компилируется в выражения, совместимые с движком JS. В отличие от императивного DOM (createElement, appendChild), вы описываете «как должен выглядеть UI при данных», а согласование с реальным DOM выполняет reconciler.',
      },
      {
        type: 'p',
        text: 'Virtual DOM — абстракция дерева элементов, позволяющая диффовать предыдущее и следующее состояние и применять минимальный набор операций к реальному DOM. Это не «всегда быстрее прямого DOM», но снижает когнитивную нагрузку и ошибки при сложных обновлениях. Concurrent React и Fiber-архитектура позволяют прерывать и приоритизировать обновления.',
      },
      {
        type: 'p',
        text: 'Props (свойства) передаются сверху вниз и по соглашению неизменяемы для дочернего компонента: изменение UI инициируется родителем через новые props или внутреннее состояние. Однонаправленный поток данных упрощает отладку и предсказуемость по сравнению с двусторонней привязкой без дисциплины.',
      },
      {
        type: 'h2',
        text: 'Компоненты и композиция',
      },
      {
        type: 'p',
        text: 'Функциональные компоненты — де-факто стандарт; хуки (useState, useEffect и др.) заменили классы для большинства сценариев. Композиция предпочтительна наследованию: обёртки, render props и children позволяют переиспользовать поведение без жёсткой иерархии классов.',
      },
      {
        type: 'p',
        text: 'Связь с HTML/CSS курсами: JSX напоминает HTML, но className вместо class, camelCase для CSS-свойств в style, и обязательность закрытия тегов. Вы переносите знания селекторов и блочной модели в модули CSS или CSS-in-JS.',
      },
      {
        type: 'ul',
        items: [
          'Ключи key в списках стабилизируют идентичность элементов.',
          'Фрагменты <>...</> избегают лишних узлов DOM.',
          'StrictMode в dev подсвечивает побочные эффекты.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: React Compiler (React 19+) автоматизирует мемоизацию; до этого используйте useMemo/useCallback осознанно, не «на всё подряд».',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем props отличаются от state?',
          'Зачем key в map()?',
          'Почему нельзя менять props напрямую?',
          'Что такое референциальная прозрачность в React?',
        ],
      },
    ],
    sampleCode: `function Welcome({ name }: { name: string }) {
  return <h1 className="title">Привет, {name}</h1>;
}
export function App() {
  return <Welcome name="Академия" />;
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'React-стиль: шаблон',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Компонентный макет</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main id="root"></main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0c1222; color: #e2e8f0; min-height: 100vh; margin: 0; display: grid; place-items: center; }
.title { font-size: 1.75rem; }
.card { padding: 1.25rem; border-radius: 16px; background: #1e293b; border: 1px solid #334155; }`,
        },
        {
          name: 'script.js',
          content: `function Welcome(name) {
  const h1 = document.createElement('h1');
  h1.className = 'title';
  h1.textContent = 'Привет, ' + name;
  return h1;
}
function Card(child) {
  const d = document.createElement('div');
  d.className = 'card';
  d.appendChild(child);
  return d;
}
const root = document.getElementById('root');
root.appendChild(Card(Welcome('Академия')));`,
        },
      ],
    },
  },
  {
    id: 'react-02-usestate',
    courseId: 'react',
    title: 'Состояние (useState)',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Реактивность' },
      {
        type: 'p',
        text: 'useState возвращает пару [текущее значение, setter]. Вызов setter инициирует повторный рендер компонента с новым состоянием. Обновления могут батчиться (группироваться) в обработчиках событий и в асинхронных границах React 18+, чтобы уменьшить число лишних отрисовок.',
      },
      {
        type: 'p',
        text: 'Функциональная форма setState (prev => next) предпочтительна при вычислении следующего состояния из предыдущего, чтобы избежать гонок при быстрых последовательных обновлениях. Для сложных объектов используйте неизменяемые обновления (spread, структурное разделение) или useReducer.',
      },
      {
        type: 'p',
        text: 'Локальное состояние должно оставаться минимальным: не дублируйте данные, которые можно вычислить из props или из другого состояния — это источник рассинхронизации. Подъём состояния (lifting state up) переносит общие данные к ближайшему общему предку.',
      },
      {
        type: 'p',
        text: 'Связь с курсом JS: замыкания в рендере «захватывают» состояние на момент вызова; useEffect разделяет побочные эффекты (следующий урок). Понимание иммутабельности помогает при работе с массивами и объектами в setState.',
      },
      {
        type: 'h2',
        text: 'Паттерны',
      },
      {
        type: 'p',
        text: 'Для переключателей, форм и списков часто комбинируют useState с контролируемыми компонентами: value и onChange синхронизированы с состоянием. Валидация на blur или submit — типичный UX-компромисс.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: useState(lazy initializer) — const [x, setX] = useState(() => expensive()) вычисляет начальное значение один раз.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда нужна функциональная форма setState?',
          'Что такое батчинг обновлений?',
          'Почему нельзя мутировать state напрямую?',
          'Когда поднимать состояние вверх по дереву?',
        ],
      },
    ],
    sampleCode: `import { useState } from 'react';
export function Counter() {
  const [n, setN] = useState(0);
  return (
    <button type="button" onClick={() => setN((v) => v + 1)}>
      Счёт: {n}
    </button>
  );
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'useState: счётчик',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Счётчик состояния</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <p id="n">0</p>
      <button type="button" id="inc">+1</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #fdf4ff; color: #581c87; padding: 2rem; text-align: center; }
#n { font-size: 2.5rem; font-weight: 800; }
button { padding: 0.5rem 1.2rem; border-radius: 999px; border: none; background: #a855f7; color: #fff; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `let n = 0;
const el = document.getElementById('n');
document.getElementById('inc')?.addEventListener('click', () => {
  n += 1;
  el.textContent = String(n);
});`,
        },
      ],
    },
  },
  {
    id: 'react-03-useeffect',
    courseId: 'react',
    title: 'Жизненный цикл (useEffect)',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Побочные эффекты' },
      {
        type: 'p',
        text: 'useEffect(fn, deps) запускает функцию после коммита в DOM. Массив зависимостей определяет, при изменении каких значений эффект переустанавливается. Пустой массив [] означает «после первого монтирования» (аналог componentDidMount). Отсутствие второго аргумента — эффект после каждого рендера (редко нужно и легко ломает производительность).',
      },
      {
        type: 'p',
        text: 'Функция очистки (return () => {...}) внутри useEffect вызывается перед размонтированием и перед повторным запуском эффекта — критично для отписки от таймеров, WebSocket и слушателей событий. StrictMode в development намеренно двойной вызывает эффекты, чтобы выявить утечки.',
      },
      {
        type: 'p',
        text: 'Запросы к API: обычно помещают в useEffect с зависимостью от id ресурса; отмена через AbortController в cleanup предотвращает гонки при быстром смене параметров. Это соединяет с async/await из JS-курса, но помните: сам async-обработчик нельзя передать напрямую в useEffect — оборачивайте во внутреннюю async функцию.',
      },
      {
        type: 'p',
        text: 'useLayoutEffect синхронен до отрисовки браузером — для измерений DOM и анимаций, где важно избежать мерцания. useInsertionEffect — для CSS-in-JS инъекций. Для большинства сетевых задач достаточно useEffect.',
      },
      {
        type: 'p',
        text: 'Связь с браузером: те же fetch и обработка ошибок, но жизненный цикл компонента требует аккуратной отмены и обработки состояния загрузки/ошибки в UI.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: React Query / TanStack Query инкапсулируют кэш, рефетч и инвалидацию — для сложных данных предпочтительнее самописных useEffect.',
      },
      {
        type: 'selfcheck',
        items: [
          'Зачем cleanup в useEffect?',
          'Что произойдёт при пустом deps vs без deps?',
          'Как отменить fetch при размонтировании?',
          'Когда нужен useLayoutEffect?',
        ],
      },
    ],
    sampleCode: `import { useEffect, useState } from 'react';
export function User({ id }: { id: string }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const ac = new AbortController();
    fetch('/api/users/' + id, { signal: ac.signal })
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
    return () => ac.abort();
  }, [id]);
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Эффект: имитация загрузки',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Загрузка</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <p id="status">idle</p>
      <button type="button" id="go">Загрузить</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0f172a; color: #94a3b8; padding: 2rem; }
#status { font-weight: 600; color: #38bdf8; }
button { padding: 0.45rem 1rem; border-radius: 8px; border: 1px solid #334155; background: #1e293b; color: #e2e8f0; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `const status = document.getElementById('status');
document.getElementById('go')?.addEventListener('click', () => {
  status.textContent = 'loading';
  setTimeout(() => {
    status.textContent = 'done: { ok: true }';
  }, 600);
});`,
        },
      ],
    },
  },
  {
    id: 'react-04-vite',
    courseId: 'react',
    title: 'Vite и модульная сборка',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Инструменты сборки' },
      {
        type: 'p',
        text: 'Vite использует esbuild для пре-транспиляции зависимостей и Rollup (или esbuild) для продакшен-бандла. В режиме разработки модули подаются браузеру через ESM с нативным import, что даёт мгновенный старт и горячую замену модулей (HMR) без полного пересборки всего графа, в отличие от классического Webpack с большим cold start.',
      },
      {
        type: 'p',
        text: 'Конфигурация vite.config.ts задаёт плагины (React, Tailwind), алиасы путей, опции server (прокси к API) и build (chunking, sourcemap). Переменные окружения с префиксом VITE_ доступны на клиенте через import.meta.env — остальные секреты не должны попадать в бандл.',
      },
      {
        type: 'p',
        text: 'Webpack остаётся актуален для сложных legacy-кейсов и кастомных загрузчиков; Vite выбирают за скорость DX и простоту для SPA на React/Vue/Svelte. Миграция с CRA часто снижает время сборки CI.',
      },
      {
        type: 'p',
        text: 'Связь с вашим проектом: html-editor-pro собран на Vite — вы можете изучить реальный vite.config.ts, proxy для /api и заголовки COOP/COEP для WebContainer.',
      },
      {
        type: 'h2',
        text: 'Оптимизация',
      },
      {
        type: 'p',
        text: 'Code splitting через dynamic import() снижает начальный размер; анализатор бандла (rollup-plugin-visualizer) показывает тяжёлые зависимости. Tree-shaking удаляет неиспользуемый код при ESM.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: optimizeDeps.exclude для пакетов вроде @webcontainer/api предотвращает лишнюю предобработку в dev.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем dev-сервер Vite отличается от production build?',
          'Какие переменные видны в клиентском коде?',
          'Зачем dynamic import для маршрутов?',
          'Когда Webpack всё ещё оправдан?',
        ],
      },
    ],
    sampleCode: `// vite.config.ts (фрагмент)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://127.0.0.1:8787' } },
});`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Vite: мета',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vite vs Webpack</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Сравнение</h1>
      <dl id="cmp"></dl>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #fff7ed; color: #431407; padding: 1.5rem; }
dt { font-weight: 700; margin-top: 0.75rem; }
dd { margin: 0.25rem 0 0 1rem; }`,
        },
        {
          name: 'script.js',
          content: `const data = [
  ['Vite dev', 'ESM + esbuild, быстрый HMR'],
  ['Webpack', 'Гибкая экосистема лоадеров, долгий cold start'],
  ['Production', 'Vite → Rollup; оптимизация чанков'],
];
const dl = document.getElementById('cmp');
data.forEach(([dt, dd]) => {
  const d1 = document.createElement('dt');
  d1.textContent = dt;
  const d2 = document.createElement('dd');
  d2.textContent = dd;
  dl.appendChild(d1);
  dl.appendChild(d2);
});`,
        },
      ],
    },
  },
  {
    id: 'react-05-tailwind',
    courseId: 'react',
    title: 'Tailwind CSS (Styling)',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Утилитарный CSS' },
      {
        type: 'p',
        text: 'Tailwind — utility-first фреймворк: вы собираете интерфейс из мелких классов (flex, p-4, bg-slate-900), а не пишете отдельный CSS-файл на каждый компонент. JIT-компилятор генерирует только используемые правила, что удерживает размер CSS в продакшене.',
      },
      {
        type: 'p',
        text: 'Дизайн-токены встроены в шкалу (spacing, colors): согласованность достигается ограниченным набором значений. Кастомизация через tailwind.config — темы, плагины, content paths для сканирования файлов.',
      },
      {
        type: 'p',
        text: 'Связь с курсом CSS3: вы уже знаете flex/grid и медиа-запросы; Tailwind предоставляет префиксы sm:, md:, lg: для responsive без ручного написания блоков @media. Критика «HTML-загрязнения» решается извлечением компонентов и @apply с осторожностью.',
      },
      {
        type: 'p',
        text: 'В React className часто собирают из шаблонных строк или библиотек clsx/cn для условных классов. Доступность: focus-visible, aria-атрибуты остаются на вашей ответственности.',
      },
      {
        type: 'p',
        text: 'Тёмная тема: class dark на корне и dark: префиксы; или CSS variables для плавного переключения.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: Prettier plugin tailwindcss сортирует классы в каноническом порядке — единообразие в команде.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем utility-first отличается от BEM?',
          'Как задать responsive отступ?',
          'Зачем указывать content в tailwind.config?',
          'Когда @apply уместен?',
        ],
      },
    ],
    sampleCode: `export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-lg">
      <h2 className="mb-2 text-lg font-semibold text-slate-100">{title}</h2>
      <div className="text-slate-300">{children}</div>
    </section>
  );
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Tailwind-подобная сетка',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Утилитарная карточка</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <section class="card">
        <h2 class="card-title">Заголовок</h2>
        <p class="card-body">Текст карточки в утилитарном стиле.</p>
      </section>
    </main>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; min-height: 100vh; display: grid; place-items: center; margin: 0; }
.card { border-radius: 1rem; border: 1px solid #334155; background: rgba(15, 23, 42, 0.85); padding: 1rem; box-shadow: 0 10px 40px rgba(0,0,0,.35); max-width: 22rem; }
.card-title { margin: 0 0 0.5rem; font-size: 1.125rem; font-weight: 600; color: #f8fafc; }
.card-body { margin: 0; color: #cbd5e1; line-height: 1.5; }`,
        },
        {
          name: 'script.js',
          content: `/* статичная страница — без скрипта */`,
        },
      ],
    },
  },
  {
    id: 'react-06-context',
    courseId: 'react',
    title: 'Context API и управление состоянием',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Глобальный контекст' },
      {
        type: 'p',
        text: 'Context API позволяет передавать значение глубоким потомкам без prop drilling: Provider оборачивает дерево, useContext читает значение в любом дочернем компоненте. Подходит для темы, локали, текущего пользователя и редко меняющихся настроек.',
      },
      {
        type: 'p',
        text: 'Частые обновления контекста вызывают ререндер всех потребителей — разбивают контексты по доменам (ThemeContext, UserContext) или используют селекторы/внешние сторы (Zustand, Redux Toolkit, Jotai). Мемоизация value={{...}} ошибочна без useMemo — новый объект каждый рендер инвалидирует оптимизации.',
      },
      {
        type: 'p',
        text: 'Zustand и аналоги дают минимальный бойлерплейт и подписку на срезы состояния — удобно для средних приложений. Redux — сильная экосистема DevTools и паттерн для крупных команд.',
      },
      {
        type: 'p',
        text: 'Связь с Node/API курсом: клиентское состояние должно отражать серверную истину; для серверного состояния предпочтительны React Query + ключи инвалидации, а не дублирование в глобальном store.',
      },
      {
        type: 'p',
        text: 'Серверные компоненты (React 19 / фреймворки) меняют границы: часть дерева рендерится на сервере; глобальный клиентский стор применяется только к интерактивным «островкам».',
      },
      {
        type: 'protip',
        text: 'Pro Tip: комбинируйте Context с useReducer для формально сложных переходов состояния (конечные автоматы).',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда prop drilling терпим, а когда нет?',
          'Почему тяжёлый объект в value без useMemo опасен?',
          'Чем Zustand отличается от Redux?',
          'Как React Query сочетается с локальным useState?',
        ],
      },
    ],
    sampleCode: `import { createContext, useContext, useMemo, useState } from 'react';
const ThemeCtx = createContext<'light' | 'dark'>('light');
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [t, setT] = useState<'light' | 'dark'>('light');
  const value = useMemo(() => ({ t, setT }), [t]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}
export function useTheme() {
  return useContext(ThemeCtx);
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Тема: переключатель',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Тема</title>
    <link rel="stylesheet" href="./style.css" id="theme" />
  </head>
  <body>
    <main>
      <h1>Контекст темы (имитация)</h1>
      <button type="button" id="toggle">Сменить тему</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; padding: 2rem; transition: background 0.2s, color 0.2s; }
body.light { background: #fafafa; color: #171717; }
body.dark { background: #171717; color: #fafafa; }`,
        },
        {
          name: 'script.js',
          content: `let dark = false;
const b = document.body;
b.className = 'light';
document.getElementById('toggle')?.addEventListener('click', () => {
  dark = !dark;
  b.className = dark ? 'dark' : 'light';
});`,
        },
      ],
    },
  },
  {
    id: 'react-07-router',
    courseId: 'react',
    title: 'React Router',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Навигация в SPA' },
      {
        type: 'p',
        text: 'React Router (современные data APIs в v6+) сопоставляет URL с деревом маршрутов, поддерживает вложенные маршруты, ленивые чанки и загрузчики данных (loader). История навигации использует History API (pushState) вместо полной перезагрузки страницы.',
      },
      {
        type: 'p',
        text: 'Динамические сегменты :id, параметры поиска useSearchParams, вложенные <Outlet /> для общих лейаутов — типичные паттерны. Защищённые маршруты проверяют аутентификацию и редиректят на /login.',
      },
      {
        type: 'p',
        text: 'Связь с курсом Node: клиентский роутер не заменяет серверные маршруты API; для SSR (Remix, Next) маршрутизация согласована с сервером.',
      },
      {
        type: 'p',
        text: '404 и error boundaries: на уровне маршрута можно задать errorElement для отображения сбоев загрузки данных.',
      },
      {
        type: 'p',
        text: 'Глубокие ссылки: basename для деплоя под подпутём; HashRouter устаревает, но иногда нужен на статическом хостинге без fallback на index.html.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: useNavigate(-1) для истории; replace: true чтобы не засорять стек при редиректах после логина.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем Outlet отличается от children?',
          'Как прочитать параметр :id?',
          'Зачем loader в createBrowserRouter?',
          'Когда нужен basename?',
        ],
      },
    ],
    sampleCode: `import { createBrowserRouter, RouterProvider, Outlet, Link } from 'react-router-dom';
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div>
        <nav><Link to="/docs">Доки</Link></nav>
        <Outlet />
      </div>
    ),
    children: [{ index: true, element: <p>Главная</p> }, { path: 'docs', element: <p>Docs</p> }],
  },
]);
export function App() {
  return <RouterProvider router={router} />;
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Hash-навигация (упрощённо)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Мини-роутер</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <nav>
        <a href="#/">Главная</a>
        <a href="#/about">О курсе</a>
      </nav>
      <section id="view"></section>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #f4f4f5; color: #18181b; padding: 1.5rem; }
nav a { margin-right: 1rem; color: #2563eb; }
#view { margin-top: 1rem; padding: 1rem; background: #fff; border-radius: 12px; border: 1px solid #e4e4e7; }`,
        },
        {
          name: 'script.js',
          content: `const view = document.getElementById('view');
const routes = {
  '#/': 'Главная страница SPA.',
  '#/about': 'О курсе: React Router в полной версии.',
};
function render() {
  const h = location.hash || '#/';
  view.textContent = routes[h] || '404';
}
window.addEventListener('hashchange', render);
render();`,
        },
      ],
    },
  },
  {
    id: 'react-08-dashboard',
    courseId: 'react',
    title: 'Мини-проект: Dashboard',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Интеграция' },
      {
        type: 'p',
        text: 'Итоговый мини-проект — интерактивная панель: сетка карточек (Tailwind), таблица или график метрик, состояние фильтров и моковые данные. Роутинг разделяет разделы (обзор, настройки); контекст хранит тему.',
      },
      {
        type: 'p',
        text: 'Доступность: фокус, клавиатура, контраст. Производительность: виртуализация длинных списков (@tanstack/react-virtual) при необходимости.',
      },
      {
        type: 'p',
        text: 'Дальнейшее развитие: подключение к REST API из курса Node, JWT, real-time через WebSocket. Следующий курс (AI Engineering) покажет интеграцию ассистента в UI.',
      },
      {
        type: 'p',
        text: 'Этот трек не повторяет базовый HTML/CSS/JS, а накладывает декларативный UI, инструменты и архитектуру на уже изученные основы веба.',
      },
      {
        type: 'h2',
        text: 'Чеклист сдачи',
      },
      {
        type: 'ul',
        items: [
          'Три раздела навигации и общий лейаут.',
          'Хотя бы одна форма с валидацией.',
          'Адаптив: мобильная и десктопная сетка.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: зафиксируйте скриншоты Lighthouse (Performance, Accessibility) до и после оптимизаций.',
      },
      {
        type: 'selfcheck',
        items: [
          'Какие метрики Core Web Vitals вы улучшили?',
          'Где храните секреты API?',
          'Как тестируете компоненты (Vitest + Testing Library)?',
        ],
      },
    ],
    sampleCode: `export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="w-64 border-r border-slate-800 p-4">Nav</aside>
      <main className="p-6">{children}</main>
    </div>
  );
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Dashboard: макет',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dashboard</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div class="layout">
      <aside class="nav">
        <strong>Panel</strong>
        <a href="#">Обзор</a>
        <a href="#">Отчёты</a>
      </aside>
      <main class="content">
        <h1>Обзор</h1>
        <div class="cards">
          <div class="card">Метрика A</div>
          <div class="card">Метрика B</div>
          <div class="card">Метрика C</div>
        </div>
      </main>
    </div>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; }
.layout { display: grid; grid-template-columns: 220px 1fr; min-height: 100vh; }
.nav { border-right: 1px solid #334155; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
.nav a { color: #93c5fd; text-decoration: none; }
.content { padding: 1.5rem; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 1rem; margin-top: 1rem; }
.card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; min-height: 80px; }`,
        },
        {
          name: 'script.js',
          content: `/* статичный макет */`,
        },
      ],
    },
  },
]
