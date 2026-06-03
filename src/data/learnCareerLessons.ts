import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 9: профессиональное развитие — дополняет технические треки софт-скиллами и карьерой. */
export const CAREER_LESSONS: LearnLesson[] = [
  {
    id: 'career-01-patterns',
    courseId: 'career',
    title: 'Архитектурные паттерны',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Структура больших систем' },
      {
        type: 'p',
        text: 'Паттерн — проверенное решение типичной задачи проектирования в ограниченном контексте. MVC разделяет модель данных, представление и контроллер, снижая связность UI и бизнес-логики; в вебе границы размываются (ViewModel, front-controller), но принцип разделения ответственности сохраняется.',
      },
      {
        type: 'p',
        text: 'Singleton гарантирует единственный экземпляр (часто контейнер DI или логгер); злоупотребление глобальным состоянием усложняет тестирование. Observer (pub/sub) связывает издателей и подписчиков слабо — основа реактивных UI и event bus.',
      },
      {
        type: 'p',
        text: 'Антипаттерн — кажущееся решение с долгосрочными издержками (God Object, спагетти-колбэки). Критично понимать компромиссы: избыточная абстракция тоже вредит.',
      },
      {
        type: 'p',
        text: 'Связь с React/Node: контроллеры и сервисные слои в backend, композиция компонентов вместо наследования на фронте.',
      },
      {
        type: 'p',
        text: 'Каталоги паттернов (Gang of Four, Enterprise Integration Patterns) дают общий язык команде.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не внедряйте паттерн ради названия — начните с простого кода и извлекайте абстракцию при втором срабатывании правила трёх.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда Singleton оправдан, а когда лучше dependency injection?',
          'Чем Observer отличается от простого callback?',
          'Как MVC соотносится с REST API?',
        ],
      },
    ],
    sampleCode:
      '// Идея Observer (упрощённо)\n' +
      'class EventBus {\n' +
      '  constructor() { this.listeners = new Map(); }\n' +
      '  on(evt, fn) {\n' +
      '    if (!this.listeners.has(evt)) this.listeners.set(evt, []);\n' +
      '    this.listeners.get(evt).push(fn);\n' +
      '  }\n' +
      '  emit(evt, payload) {\n' +
      '    (this.listeners.get(evt) || []).forEach((fn) => fn(payload));\n' +
      '  }\n' +
      '}',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Паттерны: глоссарий',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Паттерны</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><dl id="d"></dl></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;padding:1.5rem}dt{font-weight:700;margin-top:0.75rem}',
        },
        {
          name: 'script.js',
          content:
            "var data=[['MVC','разделение UI и логики'],['Singleton','один экземпляр'],['Observer','подписка на события']];\n" +
            "var dl=document.getElementById('d');\n" +
            'data.forEach(function(row){\n' +
            "  var dt=document.createElement('dt');dt.textContent=row[0];\n" +
            "  var dd=document.createElement('dd');dd.textContent=row[1];\n" +
            '  dl.appendChild(dt);dl.appendChild(dd);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'career-02-clean-code',
    courseId: 'career',
    title: 'Чистый код и SOLID',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Поддерживаемость' },
      {
        type: 'p',
        text: 'Чистый код читается как проза предметной области: имена раскрывают намерение, функции коротки и делают одно, уровни абстракции не смешиваются. Дублирование (DRY) выносят в функции и модули, но не абстрагируют преждевременно.',
      },
      {
        type: 'p',
        text: 'SOLID: Single responsibility — один повод для изменения; Open/closed — расширение без правок ядра; Liskov — подтипы заменяемы; Interface segregation — узкие интерфейсы; Dependency inversion — зависимость от абстракций.',
      },
      {
        type: 'p',
        text: 'Рефакторинг без изменения поведения (по тестам) снижает технический долг. Запахи кода (длинный метод, большой класс) — сигналы к действию.',
      },
      {
        type: 'p',
        text: 'Связь с code review: единый стиль (Prettier, ESLint) снимает споры о формате и оставляет место смыслу.',
      },
      {
        type: 'p',
        text: 'Документация в коде — почему, а не что; избыточные комментарии дублируют очевидное.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: правило бойскаута — оставляйте код чуть чище, чем нашли; микрорефакторинг в каждом PR накапливается.',
      },
      {
        type: 'selfcheck',
        items: [
          'Приведите нарушение LSP из практики.',
          'Когда дублирование допустимо (DRY exceptions)?',
          'Чем интерфейс отличается от реализации в TypeScript?',
        ],
      },
    ],
    sampleCode:
      '// До: длинная функция\n' +
      '// После: разбивка + говорящие имена\n' +
      'function calculateOrderTotal(items, taxRate) {\n' +
      '  const subtotal = sumLineAmounts(items);\n' +
      '  return applyTax(subtotal, taxRate);\n' +
      '}',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'SOLID: мнемоника',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>SOLID</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ul id="u"></ul></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem;background:#ecfeff}',
        },
        {
          name: 'script.js',
          content:
            "['S — одна ответственность','O — открыт для расширения','L — подстановка подтипов','I — разделение интерфейсов','D — инверсия зависимостей'].forEach(function(s){\n" +
            "  var li=document.createElement('li');li.textContent=s;document.getElementById('u').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'career-03-algorithms',
    courseId: 'career',
    title: 'Алгоритмы и структуры данных',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Сложность и выбор структуры' },
      {
        type: 'p',
        text: 'О-нотация описывает рост времени или памяти при увеличении размера входа: O(1) константно, O(log n) деление пополам, O(n) линейный проход, O(n log n) эффективная сортировка, O(n²) вложенные циклы по одному массиву. Константы скрыты, но на малых n важны.',
      },
      {
        type: 'p',
        text: 'Массив даёт индекс за O(1), вставка в середину — O(n). Хэш-таблица — средний O(1) поиск при хорошей хэш-функции. Бинарный поиск требует отсортированности.',
      },
      {
        type: 'p',
        text: 'Графы: BFS/DFS для обхода; кратчайшие пути — Дейкстра при неотрицательных весах. Динамическое программирование переиспользует подзадачи.',
      },
      {
        type: 'p',
        text: 'На интервью просят объяснить решение и оценить сложность; оптимизация после наивного решения приветствуется.',
      },
      {
        type: 'p',
        text: 'Связь с SQL: понимание индексов и sort-merge join опирается на те же идеи логарифма и линейного сканирования.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: сначала убедитесь в корректности на граничных случаях (пустой ввод, один элемент), затем оптимизируйте.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда хэш-таблица деградирует до O(n)?',
          'Чем merge sort отличается от quicksort по стабильности и худшему случаю?',
          'Зачем знать два указателя на отсортированном массиве?',
        ],
      },
    ],
    sampleCode:
      '// Бинарный поиск (идея)\n' +
      'function binarySearch(arr, x) {\n' +
      '  let lo = 0;\n' +
      '  let hi = arr.length - 1;\n' +
      '  while (lo <= hi) {\n' +
      '    const mid = (lo + hi) >> 1;\n' +
      '    if (arr[mid] === x) return mid;\n' +
      '    if (arr[mid] < x) lo = mid + 1;\n' +
      '    else hi = mid - 1;\n' +
      '  }\n' +
      '  return -1;\n' +
      '}',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Сложность: таблица',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>O()</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><table id="t"><thead><tr><th>Операция</th><th>Время</th></tr></thead><tbody></tbody></table></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'table{border-collapse:collapse}td,th{border:1px solid #999;padding:0.35rem}',
        },
        {
          name: 'script.js',
          content:
            "var rows=[['Поиск в Map','средн. O(1)'],['Сортировка','O(n log n)'],['Перебор пары','O(n²)']];\n" +
            "var tb=document.querySelector('#t tbody');\n" +
            'rows.forEach(function(r){\n' +
            "  var tr=document.createElement('tr');\n" +
            "  r.forEach(function(c){var td=document.createElement('td');td.textContent=c;tr.appendChild(td);});\n" +
            '  tb.appendChild(tr);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'career-04-interview',
    courseId: 'career',
    title: 'Техническое интервью',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Подготовка и live coding' },
      {
        type: 'p',
        text: 'Структура собеседования: скрининг HR, техническое интервью (алгоритмы, системный дизайн, поведенческие вопросы), финал с командой. Форматы: онлайн-редактор, whiteboard, take-home с ограничением по времени.',
      },
      {
        type: 'p',
        text: 'Live coding: озвучивайте мысли, уточняйте входы и краевые случаи, пишите тесты или примеры прогонов. Не молчите при ошибке — отлаживайте вслух.',
      },
      {
        type: 'p',
        text: 'Системный дизайн для middle+: API, БД, кэш, масштабирование, отказоустойчивость. Рисуйте диаграммы и оценивайте узкие места.',
      },
      {
        type: 'p',
        text: 'STAR для поведенческих вопросов: Situation, Task, Action, Result — конкретика и измеримый эффект.',
      },
      {
        type: 'p',
        text: 'Репетиция с таймером снижает стресс; разбор типовых задач на LeetCode/HackerRank — база, но не единственный навык.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: в конце спросите о команде, стеке и ожиданиях — показывает заинтересованность и помогает решить оффер.',
      },
      {
        type: 'selfcheck',
        items: [
          'Как вести себя, если не знаете ответ?',
          'Зачем задавать вопросы работодателю?',
          'Как балансировать скорость и аккуратность на live coding?',
        ],
      },
    ],
    sampleCode:
      '// План перед кодом (псевдо)\n' +
      '// 1) уточнить вход/выход\n' +
      '// 2) примеры и края\n' +
      '// 3) наивное решение + сложность\n' +
      '// 4) улучшение\n' +
      '// 5) проверка',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Интервью: чеклист',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Interview</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ol id="o"></ol></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem;line-height:1.6}',
        },
        {
          name: 'script.js',
          content:
            "['Уточнить задачу','Написать пример','Оценить сложность','Код','Тесты'].forEach(function(s,i){\n" +
            "  var li=document.createElement('li');li.textContent=(i+1)+'. '+s;document.getElementById('o').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'career-05-soft-skills',
    courseId: 'career',
    title: 'Soft Skills, Agile и Scrum',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Командная работа' },
      {
        type: 'p',
        text: 'Эффективная коммуникация: ясные письменные статусы, конструктивная критика кода без оценки личности, активное слушание на созвонах. Асинхронность в распределённых командах требует дисциплины документации.',
      },
      {
        type: 'p',
        text: 'Agile — итеративная поставка ценности; Scrum задаёт роли (Product Owner, Scrum Master, Dev Team), события (спринт, планирование, ретро) и артефакты (бэклог). Kanban визуализирует поток и WIP.',
      },
      {
        type: 'p',
        text: 'Оценка story points — относительная, не часы; velocity помогает планировать. Ретроспектива ищет улучшения процесса, не виноватых.',
      },
      {
        type: 'p',
        text: 'Конфликты разрешайте по фактам и целям продукта; эскалация по цепочке руководства прозрачно.',
      },
      {
        type: 'p',
        text: 'Связь с Git: Definition of Done включает код, тесты, ревью, деплой на staging.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: пишите короткие апдейты «сделал / делаю / блокеры» — экономит время стендапа.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем Scrum отличается от Kanban?',
          'Зачем ретроспектива, если дедлайны горят?',
          'Как отказать коллеге в нереалистичной просьбе вежливо?',
        ],
      },
    ],
    sampleCode:
      '// Не код: формат daily standup (идея)\n' +
      '// Вчера: закрыл задачу AUTH-12\n' +
      '// Сегодня: начинаю интеграцию с платежами\n' +
      '// Блокер: жду доступ к sandbox API',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Scrum: события',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Scrum</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ul id="u"></ul></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#fdf4ff;color:#701a75;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['Sprint planning','Daily','Review','Retro'].forEach(function(s){\n" +
            "  var li=document.createElement('li');li.textContent=s;document.getElementById('u').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'career-06-portfolio',
    courseId: 'career',
    title: 'Портфолио и резюме',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Позиционирование на рынке' },
      {
        type: 'p',
        text: 'Резюме: одна страница для junior/middle, факты и цифры (сократил latency на 40%), ключевые технологии под вакансию. Сопроводительное письмо — не копия резюме, а ответ на требования объявления.',
      },
      {
        type: 'p',
        text: 'Портфолио: 3–5 сильных проектов с README (задача, стек, скриншоты, ссылка на демо, инструкция запуска). Открытый код на GitHub с чистой историей и тестами впечатляет сильнее десятка заглушек.',
      },
      {
        type: 'p',
        text: 'LinkedIn и профильные сообщества: ключевые слова для рекрутеров, рекомендации, публикации разборов задач.',
      },
      {
        type: 'p',
        text: 'Связь с дипломом: html-editor-pro как кейс полного стека — опишите архитектуру, безопасность AI, WebContainer.',
      },
      {
        type: 'p',
        text: 'Регулярное обновление резюме после каждого значимого достижения снижает забывчивость деталей.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: запишите 2-минутное «elevator pitch» о себе на видео — тренировка формулировок для интервью.',
      },
      {
        type: 'selfcheck',
        items: [
          'Что убрать из резюме после первого года работы?',
          'Зачем README в каждом репозитории портфолио?',
          'Как показать вклад в командный проект?',
        ],
      },
    ],
    sampleCode:
      '## Проект: HTML Editor PRO\n\n' +
      '- Стек: React, Vite, Node, Supabase\n' +
      '- Особенность: AI через защищённый backend\n' +
      '- Ссылка: https://example.com\n' +
      '- Исходники: github.com/user/repo',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'README: структура',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>README</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><pre id="p"></pre></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:ui-monospace,monospace;padding:1.5rem;background:#0f172a;color:#e2e8f0}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('p').textContent = '# Название\\n## Задача\\n## Запуск\\n## Скриншоты';",
        },
      ],
    },
  },
  {
    id: 'career-07-freelance-product',
    courseId: 'career',
    title: 'Фриланс и продуктовая разработка',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Траектории карьеры' },
      {
        type: 'p',
        text: 'Фриланс даёт гибкость и разнообразие заказов, но нестабильный поток, самоорганизацию налогов и поиск клиентов. Продуктовая компания предлагает глубину домена, команду и часто предсказуемый доход.',
      },
      {
        type: 'p',
        text: 'Аутсорс-бюро сочетает проекты и некоторую стабильность; стартапы — высокий риск и потенциально капитал. Госсектор и банки — формальные процессы и безопасность.',
      },
      {
        type: 'p',
        text: 'Выбор зависит от темперамента, семейной ситуации и рыночного спроса; гибрид и part-time растут.',
      },
      {
        type: 'p',
        text: 'Для фриланса критичны договор, ТЗ, этапы оплаты и лимит правок; портфолио и отзывы на площадках.',
      },
      {
        type: 'p',
        text: 'В продукте ценятся понимание метрик продукта (A/B, retention), не только код.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: начинающим чаще полезен найм в команду с ментором; фриланс без базы дисциплины рискован.',
      },
      {
        type: 'selfcheck',
        items: [
          'Какие риски фриланса для джуна?',
          'Чем продуктовая разработка отличается от заказной?',
          'Когда имеет смысл уходить в ИП?',
        ],
      },
    ],
    sampleCode:
      '// Критерии выбора (заметки)\n' +
      'const criteria = {\n' +
      '  incomeStability: 1,\n' +
      '  learning: 5,\n' +
      '  autonomy: 3,\n' +
      '};\n' +
      '// Оцените 1–5 и суммируйте приоритеты.',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Путь: веса',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Путь</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><p id="p"></p></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:2rem;background:#fff7ed;color:#9a3412}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('p').textContent = 'Оцените: доход, рост, баланс, риск — затем сравните фриланс vs продукт.';",
        },
      ],
    },
  },
  {
    id: 'career-08-senior-plan',
    courseId: 'career',
    title: 'Финальный проект: путь к Senior',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Индивидуальный план развития' },
      {
        type: 'p',
        text: 'Senior — не только годы, а ответственность за архитектуру, менторство, коммуникацию со стейкхолдерами и качество поставки. Составьте дорожную карту на 12–24 месяца: пробелы по стеку, системному дизайну, английскому, лидерским практикам.',
      },
      {
        type: 'p',
        text: 'SMART-цели: измеримые вехи (например, провести три внутренних воркшопа, внедрить SLO для сервиса). Регулярный пересмотр каждые квартала.',
      },
      {
        type: 'p',
        text: 'Ментор или peer review целей повышает реалистичность; сообщества и конференции расширяют кругозор.',
      },
      {
        type: 'p',
        text: 'Академия HTML Editor PRO даёт ширину от вёрстки до AI и DevOps; ваш план связывает это в историю роста для интервью.',
      },
      {
        type: 'h2',
        text: 'Завершение программы',
      },
      {
        type: 'p',
        text: 'Поздравляем с прохождением треков: вы получили карту современной веб-разработки; дальше — непрерывное обучение и применение на реальных задачах.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: храните план в репозитории или Notion с датами — публичный прогресс мотивирует сильнее заметок в столе.',
      },
      {
        type: 'selfcheck',
        items: [
          'Какие три навыка вы усилите в первую очередь?',
          'Как измерите прогресс через полгода?',
          'Кто может дать обратную связь по вашему плану?',
        ],
      },
    ],
    sampleCode:
      'const plan = {\n' +
      '  horizonMonths: 18,\n' +
      '  pillars: ["глубина стека", "системный дизайн", "коммуникация"],\n' +
      '  milestones: [\n' +
      "    { month: 6, goal: 'лидировать фичу end-to-end' },\n" +
      "    { month: 12, goal: 'дизайн сервиса с нуля на ревью' },\n" +
      '  ],\n' +
      '};',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Мой план Senior',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>План</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main>\n' +
            '<h1>Дорожная карта</h1>\n' +
            '<textarea id="t" rows="12" cols="56" placeholder="Цели на год: навыки, проекты, метрики..."></textarea>\n' +
            '</main><script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem;background:#ecfdf5;color:#064e3b}textarea{width:100%;max-width:40rem;padding:0.75rem;border-radius:8px;border:1px solid #86efac}',
        },
        {
          name: 'script.js',
          content:
            "try { document.getElementById('t').value = localStorage.getItem('careerPlan') || ''; } catch (e) {}\n" +
            "document.getElementById('t').addEventListener('change', function () {\n" +
            "  try { localStorage.setItem('careerPlan', this.value); } catch (e) {}\n" +
            '});\n',
        },
      ],
    },
  },
]
