import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 7: SQL и реляционные БД — продолжение трека по данным после Node/SQLite. */
export const SQL_LESSONS: LearnLesson[] = [
  {
    id: 'sql-01-intro',
    courseId: 'sql',
    title: 'Введение в SQL',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Реляционная модель' },
      {
        type: 'p',
        text: 'Реляционная база данных хранит информацию в таблицах (отношениях): строки — это записи о сущностях, столбцы — атрибуты с фиксированными типами. Такая модель опирается на теорию реляционной алгебры Кодда: целостность данных обеспечивается ограничениями, а запросы формулируются декларативно — вы описываете «что нужно», а не пошаговый алгоритм доступа к файлам.',
      },
      {
        type: 'p',
        text: 'SQL (Structured Query Language) — стандартизированный язык для определения схемы (DDL), манипуляции данными (DML) и управления доступом (DCL). Диалекты (PostgreSQL, MySQL, SQLite, SQL Server) расширяют стандарт функциями и синтаксисом, но базовые конструкции SELECT, JOIN, GROUP BY переносимы.',
      },
      {
        type: 'p',
        text: 'Типы данных: числовые (INTEGER, DECIMAL), строковые (VARCHAR, TEXT), дата/время (DATE, TIMESTAMP), логические (BOOLEAN) и двоичные (BLOB). Выбор типа влияет на размер, точность и допустимые операции; для денег предпочтительны DECIMAL, а не FLOAT.',
      },
      {
        type: 'h2',
        text: 'СУБД и жизненный цикл',
      },
      {
        type: 'p',
        text: 'Система управления БД обеспечивает параллельный доступ, журналирование транзакций и исполнение планов запросов. Понимание индексов и статистики распределения значений приходит в следующих уроках; на старте важно освоить чистое моделирование таблиц и связей.',
      },
      {
        type: 'p',
        text: 'Связь с курсом Node: те же сущности (пользователь, заказ) вы описываете в SQL; ORM лишь генерирует запросы, но диагностика производительности требует чтения сырого SQL.',
      },
      {
        type: 'ul',
        items: [
          'Первичный ключ однозначно идентифицирует строку.',
          'NULL означает «неизвестно», а не ноль или пустая строка.',
          'Ограничения UNIQUE и NOT NULL задают бизнес-правила на уровне схемы.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: в PostgreSQL используйте EXPLAIN (ANALYZE, BUFFERS) для планов; в SQLite — EXPLAIN QUERY PLAN перед оптимизацией.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем отличается реляционная модель от документной (JSON)?',
          'Почему DECIMAL предпочтительнее FLOAT для валют?',
          'Что такое схема (schema) в БД?',
        ],
      },
    ],
    sampleCode:
      'CREATE TABLE customers (\n' +
      '  id INTEGER PRIMARY KEY,\n' +
      "  email VARCHAR(255) NOT NULL UNIQUE,\n" +
      "  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n" +
      ');',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'SQL: карта сущностей',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head>\n<meta charset="UTF-8" />\n' +
            '<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
            '<title>Сущности магазина</title>\n<link rel="stylesheet" href="./style.css" />\n</head>\n<body>\n' +
            '<main><h1>Таблицы (концепт)</h1><ul id="list"></ul></main>\n' +
            '<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content:
            'body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:1.5rem}\n' +
            'li{margin:0.35rem 0}',
        },
        {
          name: 'script.js',
          content:
            "var tables = ['customers', 'products', 'orders', 'order_items'];\n" +
            "var ul = document.getElementById('list');\n" +
            'tables.forEach(function (t) {\n' +
            "  var li = document.createElement('li');\n" +
            '  li.textContent = t;\n' +
            '  ul.appendChild(li);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sql-02-select',
    courseId: 'sql',
    title: 'Основные запросы (SELECT)',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Выборка и фильтрация' },
      {
        type: 'p',
        text: 'Оператор SELECT извлекает проекцию столбцов из таблицы или выражения. Клаузула FROM задаёт источник строк; WHERE фильтрует строки до агрегации, применяя предикаты сравнения, логические операторы AND/OR/NOT и шаблоны LIKE. Сравнение с NULL требует IS NULL / IS NOT NULL, поскольку условие x = NULL не истинно по определению трёхзначной логики SQL.',
      },
      {
        type: 'p',
        text: 'ORDER BY сортирует результирующий набор по одному или нескольким выражениям; ASC по умолчанию, DESC для убывания. LIMIT (TOP в T-SQL) ограничивает число строк — полезно для пагинации в связке с OFFSET или ключом seek.',
      },
      {
        type: 'p',
        text: 'SELECT DISTINCT удаляет дубликаты по всей выбранной комбинации столбцов. Алиасы AS улучшают читаемость и задают имена вычисляемым столбцам.',
      },
      {
        type: 'p',
        text: 'Параметризованные запросы в приложении предотвращают SQL-инъекции: плейсхолдеры передаются отдельно от текста запроса, что вы уже связывали с курсом Node.',
      },
      {
        type: 'p',
        text: 'Индексы ускоряют фильтрацию и сортировку по индексированным столбцам; лишние функции в WHERE (например, YEAR(date_col)) могут блокировать использование индекса.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: избегайте SELECT * в продакшене — явный список столбцов стабилизирует контракт и снижает нагрузку при широких строках.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему «WHERE col = NULL» почти никогда не работает как ожидают?',
          'Чем отличается WHERE от HAVING?',
          'Как выбрать вторую страницу по 20 строк без OFFSET на очень больших таблицах?',
        ],
      },
    ],
    sampleCode:
      'SELECT id, title, price\n' +
      'FROM products\n' +
      "WHERE category_id = 3 AND price BETWEEN 10 AND 100\n" +
      'ORDER BY price DESC\n' +
      'LIMIT 20 OFFSET 40;',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'SELECT: конструктор',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" />\n' +
            '<title>Фильтр</title><link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><label>Категория <input id="cat" value="3" /></label>\n' +
            '<button type="button" id="go">Показать SQL</button>\n<pre id="out"></pre></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:ui-monospace,monospace;background:#18181b;color:#fafafa;padding:1.5rem}pre{background:#27272a;padding:1rem;border-radius:8px}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('go').addEventListener('click', function () {\n" +
            "  var c = document.getElementById('cat').value;\n" +
            "  document.getElementById('out').textContent =\n" +
            "    'SELECT * FROM products WHERE category_id = ' + c + ';';\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sql-03-join',
    courseId: 'sql',
    title: 'Связи (JOIN)',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Объединение таблиц' },
      {
        type: 'p',
        text: 'JOIN объединяет строки из двух или более таблиц по предикату связи. INNER JOIN оставляет только пары с совпадением ключей; LEFT OUTER сохраняет все строки левой таблицы, подставляя NULL для отсутствующих справа. RIGHT и FULL OUTER дополняют картину в зависимости от диалекта.',
      },
      {
        type: 'p',
        text: 'Ключи: первичный (PK) и внешний (FK) выражают отношения «один-ко-многим» и «многие-ко-многим» через промежуточную таблицу. ON задаёт условие соединения; смешивать его с WHERE следует осознанно: фильтры на внутренние строки часто переносят в ON для внешних соединений.',
      },
      {
        type: 'p',
        text: 'Декартово произведение (CROSS JOIN или запятая без условия) раздувает число строк — почти никогда не нужно без ограничений. Самосоединение (alias одной таблицы) моделирует иерархии, например сотрудник — менеджер.',
      },
      {
        type: 'p',
        text: 'Связь с проектированием: нормализация уменьшает избыточность, но увеличивает число JOIN в отчётах; денормализация и материализованные представления — компромисс для аналитики.',
      },
      {
        type: 'p',
        text: 'Производительность: индексы на столбцах FK и JOIN-ключах критичны; порядок соединения выбирает оптимизатор на основе статистики.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: явно указывайте INNER JOIN вместо запятой + WHERE — читаемость и меньше риска случайного декартова произведения.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда LEFT JOIN даст NULL в столбцах правой таблицы?',
          'Как смоделировать M:N связь?',
          'Чем отличается ON от WHERE для LEFT JOIN?',
        ],
      },
    ],
    sampleCode:
      'SELECT o.id, c.name AS customer, o.total\n' +
      'FROM orders o\n' +
      'INNER JOIN customers c ON c.id = o.customer_id\n' +
      "WHERE o.status = 'paid'\n" +
      'ORDER BY o.created_at DESC;',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JOIN: схема связей',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>JOIN</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><pre id="diagram"></pre></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#ecfdf5;color:#064e3b;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('diagram').textContent =\n" +
            "  'orders.customer_id  --->  customers.id (many-to-one)';",
        },
      ],
    },
  },
  {
    id: 'sql-04-aggregate',
    courseId: 'sql',
    title: 'Агрегация (GROUP BY)',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Сводки и фильтры групп' },
      {
        type: 'p',
        text: 'Агрегатные функции (COUNT, SUM, AVG, MIN, MAX) сводят множество строк к одному значению или к значениям по группам. GROUP BY задаёт ключи группировки: в SELECT и HAVING могут участвовать только выражения, функционально зависящие от группы или обёрнутые в агрегаты.',
      },
      {
        type: 'p',
        text: 'COUNT(*) считает строки; COUNT(col) игнорирует NULL в col. AVG игнорирует NULL в числителе — при необходимости используйте COALESCE осознанно.',
      },
      {
        type: 'p',
        text: 'HAVING фильтрует уже сгруппированные результаты (например, HAVING COUNT(*) > 5), тогда как WHERE отсекает строки до агрегации. В стандарте SQL-92 это разделение строгое.',
      },
      {
        type: 'p',
        text: 'Оконные функции (OVER (PARTITION BY ... ORDER BY ...)) вычисляют агрегаты по «окну» строк без сворачивания всего набора — полезно для рангов и скользящих сумм.',
      },
      {
        type: 'p',
        text: 'Связь с отчётностью: те же сводки часто дублируются в BI-инструментах, но понимание SQL остаётся базой.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: при подсчёте уникальных значений в группе используйте COUNT(DISTINCT col), а не вложенные подзапросы без нужды.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему нельзя произвольный столбец в SELECT при GROUP BY без агрегата?',
          'Когда нужен HAVING вместо WHERE?',
          'Чем ROW_NUMBER отличается от RANK?',
        ],
      },
    ],
    sampleCode:
      'SELECT category_id,\n' +
      '  COUNT(*) AS cnt,\n' +
      '  ROUND(AVG(price), 2) AS avg_price,\n' +
      '  SUM(stock) AS total_stock\n' +
      'FROM products\n' +
      'GROUP BY category_id\n' +
      'HAVING COUNT(*) >= 3\n' +
      'ORDER BY avg_price DESC;',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Агрегация: таблица',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>GROUP BY</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><table id="t"><thead><tr><th>Категория</th><th>Шт.</th><th>Сумма</th></tr></thead><tbody></tbody></table></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:0.4rem 0.6rem}',
        },
        {
          name: 'script.js',
          content:
            "var rows = [\n  ['Книги', 12, 48000],\n  ['Электроника', 5, 120000],\n];\n" +
            "var tb = document.querySelector('#t tbody');\n" +
            'rows.forEach(function (r) {\n' +
            "  var tr = document.createElement('tr');\n" +
            "  r.forEach(function (c) {\n" +
            "    var td = document.createElement('td');\n" +
            '    td.textContent = String(c);\n' +
            '    tr.appendChild(td);\n' +
            '  });\n' +
            '  tb.appendChild(tr);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sql-05-dml',
    courseId: 'sql',
    title: 'Модификация данных',
    blocks: [
      { type: 'chapter', text: 'Глава 5. INSERT, UPDATE, DELETE' },
      {
        type: 'p',
        text: 'INSERT добавляет строки: либо явный список столбцов и VALUES, либо INSERT ... SELECT для массовой загрузки из запроса. Суррогатные ключи часто генерируются SERIAL/IDENTITY или последовательностями; возврат id через RETURNING упрощает клиентский код.',
      },
      {
        type: 'p',
        text: 'UPDATE изменяет существующие строки, всегда сопровождайте осмысленным WHERE — без него обновится вся таблица. Транзакции группируют несколько DML в атомарную единицу.',
      },
      {
        type: 'p',
        text: 'DELETE удаляет строки по предикату; TRUNCATE быстро очищает таблицу в диалектах, но с иными правами и блокировками. Каскадное удаление ON DELETE CASCADE на FK автоматизирует чистку зависимых строк.',
      },
      {
        type: 'p',
        text: 'UPSERT (INSERT ON CONFLICT DO UPDATE в PostgreSQL, MERGE в SQL Server) идемпотентно вставляет или обновляет — удобно для синхронизации.',
      },
      {
        type: 'p',
        text: 'Связь с API: REST POST/PUT/PATCH отражают те же операции на уровне приложения; валидация на сервере дублирует ограничения БД.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: перед массовым UPDATE в продакшене выполняйте SELECT с тем же WHERE для проверки объёма затронутых строк.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему опасен UPDATE без WHERE?',
          'Когда нужен ON DELETE CASCADE, а когда RESTRICT?',
          'Чем MERGE отличается от отдельного SELECT + INSERT/UPDATE?',
        ],
      },
    ],
    sampleCode:
      'BEGIN;\n' +
      'UPDATE inventory\n' +
      'SET quantity = quantity - 1\n' +
      "WHERE product_id = 42 AND quantity > 0;\n" +
      'INSERT INTO order_items (order_id, product_id, qty)\n' +
      'VALUES (1001, 42, 1);\n' +
      'COMMIT;',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'DML: чеклист',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>DML</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ul id="u"></ul></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#fffbeb;color:#78350f;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['BEGIN', 'INSERT/UPDATE с WHERE', 'COMMIT или ROLLBACK'].forEach(function (s) {\n" +
            "  var li = document.createElement('li');\n" +
            '  li.textContent = s;\n' +
            "  document.getElementById('u').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sql-06-design',
    courseId: 'sql',
    title: 'Проектирование БД',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Нормализация и ключи' },
      {
        type: 'p',
        text: 'Нормальные формы (1NF–3NF и BCNF) устраняют избыточность и аномалии обновления: атомарность полей, полная функциональная зависимость от ключа, отсутствие транзитивных зависимостей неключевых атрибутов. Практика балансирует между чистой теорией и производительностью.',
      },
      {
        type: 'p',
        text: 'Первичный ключ должен быть неизменным и минимальным; суррогатные целочисленные id упрощают ORM. Внешние ключи документируют связи и защищают от «висячих» ссылок.',
      },
      {
        type: 'p',
        text: 'Моделирование «сущность–связь» переводится в таблицы; многие-ко-многим требуют связующей таблицы с составным PK или уникальным ограничением пары.',
      },
      {
        type: 'p',
        text: 'Миграции версионируют схему (Flyway, Liquibase, Prisma migrate) — обязательны в командной разработке.',
      },
      {
        type: 'p',
        text: 'Связь с облаком: схемы в managed PostgreSQL управляются теми же DDL-скриптами, что и локально.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: именуйте FK явно (fk_orders_customer_id) — отладка и автогенерация диаграмм проще.',
      },
      {
        type: 'selfcheck',
        items: [
          'Приведите пример нарушения 3NF.',
          'Зачем связующая таблица для M:N?',
          'Когда суррогатный ключ лучше натурального?',
        ],
      },
    ],
    sampleCode:
      'CREATE TABLE order_items (\n' +
      '  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n' +
      '  product_id INTEGER NOT NULL REFERENCES products(id),\n' +
      '  qty INTEGER NOT NULL CHECK (qty > 0),\n' +
      '  PRIMARY KEY (order_id, product_id)\n' +
      ');',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'ER: заметки',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>ER</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><pre id="p"></pre></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:ui-monospace,monospace;background:#0c4a6e;color:#e0f2fe;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('p').textContent = 'Customer 1--* Order *--* Product (через order_items)';",
        },
      ],
    },
  },
  {
    id: 'sql-07-transactions-indexes',
    courseId: 'sql',
    title: 'Транзакции и индексы',
    blocks: [
      { type: 'chapter', text: 'Глава 7. ACID и производительность' },
      {
        type: 'p',
        text: 'Транзакция объединяет операции в единицу ACID: атомарность (всё или ничего), согласованность (инварианты схемы), изоляция (уровни READ COMMITTED, REPEATABLE READ, SERIALIZABLE), долговечность после COMMIT. Выбор уровня изоляции балансирует аномалии и конкуренцию.',
      },
      {
        type: 'p',
        text: 'Индекс B-Tree ускоряет поиск по равенству и диапазону; составные индексы эффективны, когда левый префикс совпадает с фильтром ORDER BY. Избыточные индексы замедляют INSERT/UPDATE.',
      },
      {
        type: 'p',
        text: 'Частичные и покрывающие индексы (INCLUDE) — инструменты PostgreSQL для узких сценариев. VACUUM/ANALYZE поддерживают статистику в PostgreSQL.',
      },
      {
        type: 'p',
        text: 'Взаимные блокировки (deadlock) возникают при конкурирующих порядках захвата строк; приложение должно повторять транзакцию.',
      },
      {
        type: 'p',
        text: 'Связь с DevOps: медленные запросы видны в логах и APM; индексы — первый ответ после EXPLAIN.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не создавайте индекс «на всякий случай» без измерений — каждый индекс платится записью.',
      },
      {
        type: 'selfcheck',
        items: [
          'Что такое фантомное чтение?',
          'Почему индекс на (a,b) не всегда помогает фильтру только по b?',
          'Когда использовать SERIALIZABLE?',
        ],
      },
    ],
    sampleCode:
      'CREATE INDEX idx_orders_customer_created\n' +
      'ON orders (customer_id, created_at DESC);\n' +
      'BEGIN ISOLATION LEVEL READ COMMITTED;\n' +
      'SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;\n' +
      '-- ...\n' +
      'COMMIT;',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Транзакции: шаги',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>ACID</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ol id="o"></ol></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem;background:#fafafa}',
        },
        {
          name: 'script.js',
          content:
            "['Atomicity','Consistency','Isolation','Durability'].forEach(function (w,i){\n" +
            "  var li=document.createElement('li');li.textContent=(i+1)+'. '+w;document.getElementById('o').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sql-08-shop-project',
    courseId: 'sql',
    title: 'Мини-проект: база интернет-магазина',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Сводка курса' },
      {
        type: 'p',
        text: 'Спроектируйте схему: customers, products, categories, orders, order_items, опционально payments и shipments. Цены храните в DECIMAL; историю цен — отдельной таблицей при необходимости.',
      },
      {
        type: 'p',
        text: 'Запросы: выручка по дням, топ товаров, средний чек, остатки на складе с резервированием. Представления (VIEW) упростят отчёты для BI.',
      },
      {
        type: 'p',
        text: 'Тестовые данные: сиды для демонстрации JOIN и агрегаций; ограничения CHECK на положительные количества и суммы.',
      },
      {
        type: 'p',
        text: 'Интеграция с Node: пул соединений, миграции, параметризованные запросы; этот проект замыкает линию от SQL к API.',
      },
      {
        type: 'h2',
        text: 'Критерии',
      },
      {
        type: 'ul',
        items: [
          'Нормализация до 3NF для основных сущностей.',
          'Как минимум три осмысленных отчётных SELECT.',
          'Транзакция оформления заказа с уменьшением остатков.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: задокументируйте схему в dbdiagram.io или ERD в README — ревьюеры портфолио ценят наглядность.',
      },
      {
        type: 'selfcheck',
        items: [
          'Как избежать двойной продажи последней единицы товара?',
          'Где хранить скидку: в order_items или отдельной таблице правил?',
          'Какие индексы создадите первыми по метрикам медленных запросов?',
        ],
      },
    ],
    sampleCode:
      '-- Каркас заказа\n' +
      'CREATE TABLE orders (\n' +
      '  id SERIAL PRIMARY KEY,\n' +
      '  customer_id INTEGER NOT NULL REFERENCES customers(id),\n' +
      '  total DECIMAL(12,2) NOT NULL DEFAULT 0,\n' +
      '  created_at TIMESTAMP DEFAULT NOW()\n' +
      ');',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Магазин: DDL-набросок',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Магазин</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><h1>Таблицы проекта</h1><ul id="l"></ul></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#14532d;color:#dcfce7;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['customers','categories','products','orders','order_items'].forEach(function(t){\n" +
            "  var li=document.createElement('li');li.textContent=t;document.getElementById('l').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
]
