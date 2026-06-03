import {
  BadgeInfo,
  BookOpen,
  Bot,
  Box,
  CircleHelp,
  ExternalLink,
  FolderTree,
  GraduationCap,
  Keyboard,
  LifeBuoy,
  Rocket,
  ShieldAlert,
  Terminal,
  Wrench,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_GITHUB_URL } from '../constants/siteContact'
import { LEARN_COURSES } from '../data/learnCurriculum'
import { AppFooterFull } from './AppFooterFull'

const HELP_APP_VERSION = 'v2.5 Pro'

type HelpNavId =
  | 'quickstart'
  | 'ai'
  | 'webcontainer'
  | 'filesystem'
  | 'academy'
  | 'editor'
  | 'shortcuts'
  | 'troubleshoot'
  | 'about'

type NavItem = { id: HelpNavId; label: string; description: string; icon: LucideIcon }

const NAV_ITEMS: NavItem[] = [
  {
    id: 'quickstart',
    label: 'Быстрый старт',
    description: 'Первый файл, превью, сервер',
    icon: Rocket,
  },
  {
    id: 'ai',
    label: 'AI Studio',
    description: 'Провайдеры и промпты',
    icon: Bot,
  },
  {
    id: 'webcontainer',
    label: 'WebContainer и терминал',
    description: 'Node.js в браузере',
    icon: Box,
  },
  {
    id: 'filesystem',
    label: 'Файловая система',
    description: 'Импорт, ZIP, структура',
    icon: FolderTree,
  },
  {
    id: 'academy',
    label: 'Академия',
    description: '12 курсов и практика',
    icon: GraduationCap,
  },
  {
    id: 'editor',
    label: 'Инструменты редактора',
    description: 'Prettier, миникарта, тема',
    icon: Wrench,
  },
  {
    id: 'shortcuts',
    label: 'Горячие клавиши',
    description: 'Сочетания клавиш',
    icon: Keyboard,
  },
  {
    id: 'troubleshoot',
    label: 'Решение проблем',
    description: 'VPN, изоляция, кэш',
    icon: LifeBuoy,
  },
  {
    id: 'about',
    label: 'О проекте',
    description: 'Версия и ссылки',
    icon: BadgeInfo,
  },
]

type ShortcutDef = { keys: string[]; title: string; hint: string }

const SHORTCUTS: ShortcutDef[] = [
  {
    keys: ['Ctrl', 'S'],
    title: 'Форматирование по сохранению',
    hint: 'При включённом Auto-format выполняет Prettier для текущего файла. На macOS используйте Cmd+S.',
  },
  {
    keys: ['Ctrl', 'Z'],
    title: 'Отмена в редакторе',
    hint: 'Стандартная отмена правок в буфере Monaco для активного файла.',
  },
  {
    keys: ['Ctrl', 'Shift', 'Z'],
    title: 'Повтор в редакторе',
    hint: 'Повтор последней отменённой правки в Monaco (Cmd+Shift+Z на macOS).',
  },
  {
    keys: ['Escape'],
    title: 'Закрыть AI Studio',
    hint: 'Закрывает полноэкранную панель ассистента, если она открыта.',
  },
]

type HelpModalProps = {
  open: boolean
  onClose: () => void
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex min-h-[1.75rem] items-center justify-center rounded-md border border-gray-200 bg-gray-100 px-2 font-mono text-[11px] font-semibold text-gray-800 shadow-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100">
      {children}
    </kbd>
  )
}

function SectionHeading({
  icon: Icon,
  children,
}: {
  icon: LucideIcon
  children: React.ReactNode
}) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      {children}
    </h3>
  )
}

function Prose({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-sm leading-relaxed text-gray-600 last:mb-0 dark:text-gray-300">{children}</p>
}

function Callout({
  tone,
  title,
  children,
}: {
  tone: 'info' | 'warn' | 'danger'
  title: string
  children: React.ReactNode
}) {
  const tones = {
    info: 'border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-800/80 dark:bg-blue-950/30 dark:text-blue-100',
    warn: 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/25 dark:text-amber-100',
    danger: 'border-red-200 bg-red-50 text-red-950 dark:border-red-900/80 dark:bg-red-950/30 dark:text-red-100',
  } as const
  return (
    <div className={`rounded-xl border p-4 text-sm leading-relaxed ${tones[tone]}`}>
      <p className="mb-1 font-semibold">{title}</p>
      <div className="opacity-95">{children}</div>
    </div>
  )
}

function CodeLine({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-gray-200/80 px-1.5 py-0.5 font-mono text-[12px] text-gray-800 dark:bg-gray-800 dark:text-gray-200">
      {children}
    </code>
  )
}

function QuickstartSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={Rocket}>Быстрый старт</SectionHeading>
        <Prose>
          Ниже приведена типовая последовательность действий для начала работы в среде HTML Editor PRO: создание точки входа,
          редактирование кода и получение визуального результата без выхода из интерфейса IDE.
        </Prose>
        <ol className="mt-4 space-y-4">
          {[
            {
              n: 1,
              title: 'Создайте или откройте файл',
              body: 'Через дерево файлов добавьте файл (кнопка + File) либо воспользуйтесь шаблоном Templates. Убедитесь, что у проекта задан корректный entry HTML (кнопка Set entry HTML для выбранного файла).',
            },
            {
              n: 2,
              title: 'Редактирование',
              body: 'Monaco Editor поддерживает подсветку синтаксиса, Emmet и встроенную диагностику. Изменения в активном файле участвуют в Live Preview.',
            },
            {
              n: 3,
              title: 'Статическое Live Preview',
              body: 'В панели превью выберите режим Static: iframe собирает документ из файлов проекта и обновляется с учётом debounce. Подходит для HTML/CSS/JS без сервера.',
            },
            {
              n: 4,
              title: 'Серверный режим (Node.js)',
              body: 'Переключите превью на Server, нажмите Run Server: среда WebContainer смонтирует файлы, при наличии package.json выполнит установку зависимостей и запустит процесс. Типичный порт для учебных примеров — 3000; превью проксируется к адресу контейнера.',
            },
          ].map((step) => (
            <li key={step.n} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white dark:bg-indigo-500">
                {step.n}
              </span>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{step.title}</p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

function AiSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={Bot}>AI Studio: архитектура и безопасность</SectionHeading>
        <Prose>
          AI Studio — встроенный диалоговый ассистент для генерации и рефакторинга кода. Запросы обрабатываются через отдельный
          backend: ключи API провайдеров хранятся на сервере и не попадают в бандл клиента. Клиент передаёт только текст
          сообщений и параметры модели.
        </Prose>
        <Prose>
          Перед отправкой запроса уточните контекст: включите передачу текущего файла и при необходимости выделенного фрагмента.
          Это повышает релевантность ответа и снижает количество уточняющих итераций.
        </Prose>
      </section>

      <section>
        <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Четыре провайдера
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              name: 'Google Gemini',
              text: 'Рекомендуемая модель по умолчанию (например, gemini-2.5-flash): баланс скорости и качества для учебных задач и прототипирования.',
            },
            {
              name: 'OpenAI',
              text: 'Семейство GPT: уместна для сложных объяснений и длинных рефакторингов. Требует действительного OPENAI_API_KEY на backend.',
            },
            {
              name: 'Groq',
              text: 'Высокая скорость инференса на аппаратных ускорителях. При ответах 403 проверьте регион, VPN и политику доступа провайдера.',
            },
            {
              name: 'DeepSeek',
              text: 'Экономичные модели для кода и рассуждений. Ошибка 402 обычно указывает на исчерпание баланса API — переключитесь на другого провайдера.',
            },
          ].map((c) => (
            <div
              key={c.name}
              className="rounded-xl border border-gray-200 bg-white/60 p-4 transition-shadow duration-200 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/40"
            >
              <p className="font-semibold text-indigo-600 dark:text-indigo-300">{c.name}</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Практика промптов
        </h4>
        <Prose>
          Формулируйте цель, ограничения и формат результата. Укажите стек (чистый HTML, React, Express), желаемую доступность
          и язык комментариев. Для правок приложите фрагмент кода через контекст «текущий файл».
        </Prose>
        <ul className="mt-3 space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <li className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800/50">
            <span className="font-medium text-gray-900 dark:text-white">Генерация разметки: </span>
            «Сверстай шапку сайта: логотип слева, меню из трёх пунктов справа, адаптивно, без внешних библиотек».
          </li>
          <li className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800/50">
            <span className="font-medium text-gray-900 dark:text-white">Рефакторинг: </span>
            «Разбей этот файл на функции, убери дублирование, сохрани поведение и добавь краткий JSDoc».
          </li>
          <li className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800/50">
            <span className="font-medium text-gray-900 dark:text-white">Отладка: </span>
            «В консоли ошибка при загрузке; предложи минимальное исправление и объясни причину».
          </li>
        </ul>
        <Callout tone="warn" title="Академическая дисциплина">
          Проверяйте предложения модели перед включением в итоговый проект: LLM могут галлюцинировать API и пропускать граничные
          случаи. Используйте ответ как черновик, подтверждайте тестами и превью.
        </Callout>
      </section>
    </div>
  )
}

function WebContainerSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={Box}>WebContainer: Node.js в песочнице браузера</SectionHeading>
        <Prose>
          Технология WebContainer (StackBlitz) исполняет узкоспециализированную среду Node.js внутри вкладки браузера с
          виртуальной файловой системой. Для работы требуется cross-origin isolation и доступ к SharedArrayBuffer, поэтому
          приложение должно отдаваться с корректными заголовками COOP/COEP на стороне хостинга.
        </Prose>
        <Prose>
          Файлы проекта синхронизируются в контейнер; далее выполняются команды так же, как на локальной машине:{' '}
          <CodeLine>npm install</CodeLine>, <CodeLine>npm start</CodeLine>, <CodeLine>node server.js</CodeLine>. Точка входа и
          скрипты задаются в <CodeLine>package.json</CodeLine>.
        </Prose>
      </section>

      <section>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          <Terminal className="h-4 w-4" aria-hidden />
          Пакеты и порты
        </h4>
        <ul className="list-inside list-disc space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <li>
            Зависимости перечисляйте в <CodeLine>dependencies</CodeLine> и <CodeLine>devDependencies</CodeLine>; lock-файл
            ускоряет повторные установки.
          </li>
          <li>
            Для превью сервер обычно слушает порт <strong className="text-gray-900 dark:text-white">3000</strong> или значение{' '}
            <CodeLine>process.env.PORT</CodeLine> — согласуйте с настройками прокси в IDE.
          </li>
          <li>
            Логи процесса и системные сообщения отображаются в нижней панели терминала; используйте их для диагностики ошибок
            запуска.
          </li>
        </ul>
      </section>

      <section>
        <Callout tone="info" title="Заголовки изоляции (пример)">
          <pre className="mt-2 overflow-x-auto rounded-lg bg-gray-900 p-3 font-mono text-[11px] text-emerald-300 dark:bg-black/40">
            {`Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp`}
          </pre>
        </Callout>
      </section>
    </div>
  )
}

function FilesystemSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={FolderTree}>Файловая система проекта</SectionHeading>
        <Prose>
          Дерево файлов отражает виртуальную структуру проекта в памяти и в облачном хранилище (после синхронизации). Поддерживаются
          создание, переименование и удаление узлов, а также контекстные операции через правый клик.
        </Prose>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h4 className="font-semibold text-gray-900 dark:text-white">Загрузка папки (Folder Upload)</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Кнопка <strong>Upload Folder</strong> импортирует иерархию каталогов и файлов с сохранением относительных путей.
              Удобно для переноса готового шаблона или статического сайта из файловой системы ОС.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h4 className="font-semibold text-gray-900 dark:text-white">Экспорт ZIP</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              <strong>Download ZIP</strong> формирует архив текущего состояния проекта для сдачи работы, резервного копирования
              или развёртывания на внешнем хостинге.
            </p>
          </div>
        </div>
        <Prose>
          Перетаскивание файлов на окно редактора (drag-and-drop) добавляет их в корень проекта. Следите за уникальностью имён и
          корректностью entry HTML после импорта.
        </Prose>
      </section>
    </div>
  )
}

function AcademySection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={GraduationCap}>Академия обучения</SectionHeading>
        <Prose>
          Раздел <strong className="text-gray-900 dark:text-white">Академия</strong> содержит линейные курсы с теоретическими
          блоками и практическими заготовками. Каждый урок может включать образец кода и кнопку импорта проекта в редактор для
          выполнения упражнения в той же среде, что и основной рабочий проект.
        </Prose>
        <Prose>
          Рекомендуется проходить курсы последовательно: от HTML/CSS/JS к Node, React, ИИ, SQL, Git и карьерному модулю, затем к
          модулям информационной безопасности, мобильной веб-адаптации (React Native Web) и тестированию.
        </Prose>
        <div className="mt-4">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Перейти к Академии
            <ExternalLink className="h-4 w-4 opacity-90" aria-hidden />
          </Link>
        </div>
      </section>

      <section>
        <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Двенадцать направлений программы
        </h4>
        <ul className="max-h-[min(420px,50vh)] space-y-2 overflow-y-auto rounded-xl border border-gray-200 bg-gray-50/80 p-3 dark:border-gray-700 dark:bg-gray-800/40">
          {LEARN_COURSES.map((c) => (
            <li
              key={c.id}
              className="rounded-lg border border-transparent bg-white/80 px-3 py-2.5 text-sm transition hover:border-indigo-200 dark:bg-gray-900/40 dark:hover:border-indigo-800"
            >
              <span className="font-semibold text-gray-900 dark:text-white">{c.title}</span>
              <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">{c.tagline}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function EditorToolsSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={Wrench}>Инструменты редактора</SectionHeading>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white">Форматирование (Prettier)</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Кнопка <strong>Format</strong> выравнивает текущий файл. Режим <strong>Auto-format</strong> связывает форматирование
              с сочетанием Ctrl+S (Cmd+S), если опция активна в панели инструментов.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white">Мини-карта и навигация</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              <strong>Minimap</strong> переключает обзорную полосу кода Monaco для быстрой ориентации в длинных файлах.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white">Шрифт и перенос</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Кнопки <strong>Font +</strong> / <strong>Font −</strong> изменяют кегль; <strong>Wrap</strong> включает перенос
              длинных строк без горизонтальной прокрутки.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white">Тема оформления</h4>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Кнопка <strong>Theme</strong> переключает светлую и тёмную тему интерфейса приложения (атрибут{' '}
              <CodeLine>data-theme</CodeLine> на корне документа), в том числе для панелей справки и Академии.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function ShortcutsSection() {
  return (
    <div className="space-y-6">
      <section>
        <SectionHeading icon={Keyboard}>Горячие клавиши</SectionHeading>
        <Prose>
          Ниже приведены основные сочетания, согласованные с логикой приложения и редактором Monaco. На macOS клавиша Command
          выполняет роль Ctrl.
        </Prose>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SHORTCUTS.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/80 p-4 shadow-sm transition duration-200 hover:border-indigo-300 hover:shadow-md dark:border-gray-700 dark:from-gray-800/80 dark:to-gray-900/60 dark:hover:border-indigo-600"
            >
              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                {s.keys.map((k, i) => (
                  <span key={`${s.title}-${k}-${i}`} className="flex items-center gap-1.5">
                    {i > 0 ? <span className="text-xs text-gray-400">+</span> : null}
                    <Kbd>{k}</Kbd>
                  </span>
                ))}
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-400">{s.hint}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
          Отмена и повтор на уровне всего проекта (снимки файлов) выполняется кнопками <strong>Undo</strong> /{' '}
          <strong>Redo</strong> на панели инструментов.
        </p>
      </section>
    </div>
  )
}

function TroubleshootSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={LifeBuoy}>Решение проблем</SectionHeading>
        <Prose>
          Большинство сбоев WebContainer и превью связано с отсутствием изоляции происхождения, вмешательством прокси/VPN или
          кэшем устаревших ответов сервера. Ниже приведён упорядоченный чеклист диагностики.
        </Prose>
      </section>

      <section className="space-y-4">
        <Callout tone="danger" title="WebContainer не инициализируется">
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Убедитесь, что хостинг отдаёт COOP/COEP; при локальной разработке используйте конфигурацию Vite из репозитория.</li>
            <li>Временно отключите VPN, корпоративный прокси и расширения, модифицирующие заголовки HTTP.</li>
            <li>Выполните жёсткое обновление страницы с очисткой кэша (Ctrl+Shift+R или очистка через настройки браузера).</li>
          </ul>
        </Callout>
        <Callout tone="warn" title="Превью зависло или пустой экран">
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Проверьте консоль браузера и панель терминала IDE на сообщения [ERR].</li>
            <li>Убедитесь, что выбран корректный entry HTML и нет синтаксических ошибок в разметке.</li>
            <li>Для серверного режима проверьте, что порт и скрипт start в package.json соответствуют ожиданиям среды.</li>
          </ul>
        </Callout>
        <Callout tone="info" title="Ошибки AI (402, 403, лимиты)">
          <p>
            Сообщения с кодами 402/403 исходят от провайдера API. Проверьте ключи в server/.env, баланс биллинга и региональные
            ограничения; при необходимости переключите модель в AI Studio.
          </p>
        </Callout>
      </section>

      <section>
        <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
          <ShieldAlert className="h-4 w-4 text-amber-500" aria-hidden />
          Дополнительные материалы
        </h4>
        <ul className="space-y-2 text-sm">
          <li>
            <a
              className="inline-flex items-center gap-1 text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-300"
              href="https://webcontainers.io"
              target="_blank"
              rel="noreferrer"
            >
              Документация WebContainers
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </li>
          <li>
            <a
              className="inline-flex items-center gap-1 text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-300"
              href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer#security_requirements"
              target="_blank"
              rel="noreferrer"
            >
              MDN: требования к SharedArrayBuffer
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}

function AboutSection() {
  return (
    <div className="space-y-8">
      <section>
        <SectionHeading icon={BadgeInfo}>О проекте</SectionHeading>
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-indigo-50/90 to-white p-6 dark:border-gray-700 dark:from-indigo-950/40 dark:to-gray-900/60">
          <p className="text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-300">Версия продукта</p>
          <p className="mt-1 text-3xl font-black tracking-tight text-gray-900 dark:text-white">{HELP_APP_VERSION}</p>
          <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            HTML Editor PRO — учебно-прикладная веб-среда с Monaco, Live Preview, WebContainer, AI Studio и модулем Академии.
            Справка отражает состояние интерфейса на момент сборки клиента.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="btn inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              href={SITE_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
            >
              GitHub автора
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
            <a
              className="btn inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              href="https://webcontainers.io"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen className="h-4 w-4" aria-hidden />
              Документация WebContainers
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function renderSection(id: HelpNavId) {
  switch (id) {
    case 'quickstart':
      return <QuickstartSection />
    case 'ai':
      return <AiSection />
    case 'webcontainer':
      return <WebContainerSection />
    case 'filesystem':
      return <FilesystemSection />
    case 'academy':
      return <AcademySection />
    case 'editor':
      return <EditorToolsSection />
    case 'shortcuts':
      return <ShortcutsSection />
    case 'troubleshoot':
      return <TroubleshootSection />
    case 'about':
      return <AboutSection />
    default:
      return null
  }
}

export function HelpModal({ open, onClose }: HelpModalProps) {
  const [active, setActive] = useState<HelpNavId>('quickstart')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [active, open])

  if (!open) return null

  return (
    <div className="helpModalBackdrop" role="presentation" onClick={onClose}>
      <div
        className="helpModalPanel helpModalPanelDocs flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="helpModalHeader shrink-0 border-b border-gray-200 dark:border-gray-700">
          <div className="helpModalTitleRow min-w-0">
            <CircleHelp className="helpModalTitleIcon shrink-0" aria-hidden />
            <div className="min-w-0">
              <h2 id="help-modal-title" className="truncate text-base font-bold md:text-lg">
                Справка HTML Editor PRO
              </h2>
              <p className="truncate text-xs text-gray-500 dark:text-gray-400">Энциклопедия возможностей среды разработки</p>
            </div>
          </div>
          <button type="button" className="btn helpModalClose shrink-0" onClick={onClose} aria-label="Закрыть">
            <X className="size-5" aria-hidden />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
          <nav
            className="flex shrink-0 flex-row flex-wrap gap-1.5 border-b border-gray-200 bg-gray-50/90 p-3 dark:border-gray-700 dark:bg-gray-900/50 lg:w-56 lg:flex-col lg:flex-nowrap lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-3"
            aria-label="Разделы справки"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={`flex w-full min-w-[8.5rem] flex-1 items-start gap-2 rounded-xl px-3 py-2.5 text-left transition-all duration-200 lg:min-w-0 lg:flex-none ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-400/40 dark:bg-indigo-500 dark:ring-indigo-300/30'
                      : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800/60 dark:text-gray-200 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-indigo-500 dark:text-indigo-300'}`} />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">{item.label}</span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        isActive ? 'text-indigo-100' : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {item.description}
                    </span>
                  </span>
                </button>
              )
            })}
          </nav>

          <div
            ref={scrollRef}
            className="helpModalBody min-h-0 flex-1 overflow-y-auto bg-white dark:bg-gray-950"
            tabIndex={-1}
          >
            <div className="mx-auto max-w-3xl p-4 pb-8 md:p-6 md:pb-10">
              {renderSection(active)}
              <AppFooterFull variant="embedded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
