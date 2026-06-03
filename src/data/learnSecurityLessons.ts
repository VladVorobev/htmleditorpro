import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 10: кибербезопасность веб-приложений. Практики: статический превью + Node в WebContainer (порт 3000). */
export const SECURITY_LESSONS: LearnLesson[] = [
  {
    id: 'sec-01-https',
    courseId: 'security',
    title: 'Основы безопасности',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Конфиденциальность и целостность' },
      {
        type: 'p',
        text: 'HTTPS — это HTTP поверх TLS: транспортное шифрование между клиентом и сервером, защита от подслушивания и подмены на пути. Сертификат X.509 связывает домен с открытым ключом; цепочка доверия идёт от корневых УЦ в хранилище браузера или ОС.',
      },
      {
        type: 'p',
        text: 'SSL как устаревший термин часто используют синонимом TLS; актуальные версии протокола — TLS 1.2 и 1.3. HSTS принудительно переводит HTTP на HTTPS для домена.',
      },
      {
        type: 'p',
        text: 'Шифрование данных «на диске» и «в транзите» решают разные угрозы: TLS не заменяет шифрование полей в БД, если угроза — компрометация сервера.',
      },
      {
        type: 'p',
        text: 'Связь с WebContainer: в продакшене приложение должно отдаваться по HTTPS; локальная разработка часто HTTP на localhost, что допустимо для изоляции.',
      },
      {
        type: 'p',
        text: 'Смягчение downgrade-атак: только современные шифронаборы, отключение устаревших протоколов на балансировщике.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: проверяйте конфигурацию TLS через SSL Labs или testssl.sh перед деплоем.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем целостность отличается от конфиденциальности?',
          'Зачем нужен HSTS?',
          'Почему самоподписанный сертификат не подходит для публичного сайта без доверия?',
        ],
      },
    ],
    sampleCode:
      '// Проверка в Node (идея): безопасное перенаправление\n' +
      "if (process.env.NODE_ENV === 'production' && req.headers['x-forwarded-proto'] !== 'https') {\n" +
      "  res.redirect(301, 'https://' + req.headers.host + req.url);\n" +
      '}',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: HTTPS чеклист',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" />\n' +
            '<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
            '<title>HTTPS</title>\n<link rel="stylesheet" href="./style.css" />\n</head>\n<body>\n' +
            '<main><h1>Транспортная безопасность</h1><ul id="u"></ul></main>\n' +
            '<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:1.5rem;line-height:1.6}',
        },
        {
          name: 'script.js',
          content:
            "var items = ['TLS 1.2+','Сертификат от доверенного УЦ','HSTS для принудительного HTTPS'];\n" +
            "var ul = document.getElementById('u');\n" +
            'items.forEach(function (s) {\n' +
            "  var li = document.createElement('li');\n" +
            '  li.textContent = s;\n' +
            '  ul.appendChild(li);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sec-02-xss',
    courseId: 'security',
    title: 'Атаки на Frontend (XSS, CSRF)',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Доверие к данным в DOM' },
      {
        type: 'p',
        text: 'XSS (межсайтовый скриптинг) возникает, когда недоверенные данные попадают в HTML или JavaScript без экранирования: атакующий внедряет исполняемый код в контекст жертвы. Reflected XSS — ответ сразу содержит полезную нагрузку; Stored XSS — данные сохраняются в БД; DOM-based — логика в клиентском скрипте.',
      },
      {
        type: 'p',
        text: 'Защита: контекстное экранирование, Content-Security-Policy, запрет inline-скриптов без nonce, использование textContent вместо innerHTML для пользовательского текста, санитизация HTML (DOMPurify) при необходимости форматирования.',
      },
      {
        type: 'p',
        text: 'CSRF заставляет браузер жертвы отправить запрос с её куками к сайту, где пользователь авторизован. Защита: SameSite-куки, CSRF-токены в формах, проверка Origin/Referer для state-changing запросов.',
      },
      {
        type: 'p',
        text: 'В превью IDE ниже показано различие: небезопасный innerHTML интерпретирует разметку; textContent трактует ввод как текст.',
      },
      {
        type: 'p',
        text: 'Связь с React: по умолчанию JSX экранирует значения; опасность — dangerouslySetInnerHTML.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: политика CSP default-src self и script-src nonce снижает поверхность XSS даже при ошибках экранирования.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему innerHTML опасен для строки из пользователя?',
          'Как SameSite=Lax снижает CSRF?',
          'Чем отличается экранирование в HTML от экранирования в JavaScript-строке?',
        ],
      },
    ],
    sampleCode:
      '// Безопасно\n' +
      "el.textContent = userInput;\n" +
      '// Опасно при недоверенных данных\n' +
      'el.innerHTML = userInput;',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: XSS-симуляция (учебная)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" />\n' +
            '<title>XSS demo</title>\n<link rel="stylesheet" href="./style.css" />\n</head>\n<body>\n' +
            '<main>\n<h1>Симуляция отображения ввода</h1>\n' +
            '<p>Введите строку, например: <b>жирный</b> или скрипт-тег как текст.</p>\n' +
            '<input id="inp" placeholder="ввод" />\n' +
            '<button type="button" id="unsafe">Показать через innerHTML (разметка)</button>\n' +
            '<button type="button" id="safe">Показать через textContent (текст)</button>\n' +
            '<section><h2>innerHTML</h2><div id="outUnsafe"></div></section>\n' +
            '<section><h2>textContent</h2><div id="outSafe"></div></section>\n' +
            '</main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content:
            'body{font-family:system-ui,sans-serif;background:#1c1917;color:#fafaf9;padding:1.5rem}\n' +
            'button{margin:0.25rem 0.5rem 0.25rem 0;padding:0.4rem 0.8rem;border-radius:8px;border:none;cursor:pointer;background:#ea580c;color:#fff}\n' +
            '#outUnsafe,#outSafe{border:1px solid #44403c;padding:0.75rem;border-radius:8px;min-height:2rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('unsafe').addEventListener('click', function () {\n" +
            "  var v = document.getElementById('inp').value;\n" +
            "  document.getElementById('outUnsafe').innerHTML = v;\n" +
            '});\n' +
            "document.getElementById('safe').addEventListener('click', function () {\n" +
            "  var v = document.getElementById('inp').value;\n" +
            "  document.getElementById('outSafe').textContent = v;\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sec-03-api',
    courseId: 'security',
    title: 'Безопасность API и SQL',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Параметризация и границы доверия' },
      {
        type: 'p',
        text: 'SQL-инъекция возникает при конкатенации пользовательского ввода в запрос. Параметризованные запросы (плейсхолдеры) передают значения отдельно от текста SQL, что устраняет класс инъекций.',
      },
      {
        type: 'p',
        text: 'Защита эндпоинтов: аутентификация, авторизация по ролям, rate limiting, валидация схемы тела запроса, отсутствие детальных ошибок БД в ответе клиенту.',
      },
      {
        type: 'p',
        text: 'В WebContainer пример ниже использует sql.js без внешних locateFile — локальная инициализация, порт 3000 (или PORT из среды).',
      },
      {
        type: 'p',
        text: 'Связь с курсом SQL: те же правила в приложении, что и в интерактивном клиенте БД.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: принцип наименьших привилегий для учётной записи БД в продакшене — только нужные операции.',
      },
      {
        type: 'selfcheck',
        items: [
          'Приведите пример строки, ломающей запрос при конкатенации.',
          'Зачем отдельно валидировать тип id до запроса?',
          'Почему нельзя отдавать stack trace клиенту?',
        ],
      },
    ],
    sampleCode:
      "const stmt = db.prepare('SELECT * FROM users WHERE id = ?');\n" +
      'stmt.bind([userId]);\n',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: API + sql.js',
      entryFileName: 'server.js',
      files: [
        {
          name: 'package.json',
          content:
            '{\n' +
            '  "name": "sec-api-sqljs",\n' +
            '  "private": true,\n' +
            '  "scripts": { "start": "node server.js" },\n' +
            '  "dependencies": {\n' +
            '    "express": "^4.21.2",\n' +
            '    "sql.js": "^1.11.0"\n' +
            '  }\n' +
            '}\n',
        },
        {
          name: 'server.js',
          content:
            "var express = require('express');\n" +
            "var initSqlJs = require('sql.js');\n" +
            'var app = express();\n' +
            'app.use(express.json());\n' +
            'var db;\n' +
            'initSqlJs()\n' +
            '  .then(function (SQL) {\n' +
            '    db = new SQL.Database();\n' +
            "    db.run('CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, name TEXT);');\n" +
            "    db.run('INSERT INTO items (name) VALUES (?)', ['demo']);\n" +
            "    app.get('/api/item', function (req, res) {\n" +
            '      var id = parseInt(String(req.query.id || "0"), 10);\n' +
            '      if (!Number.isFinite(id) || id < 1) {\n' +
            '        return res.status(400).json({ error: "invalid id" });\n' +
            '      }\n' +
            "      var stmt = db.prepare('SELECT id, name FROM items WHERE id = ?');\n" +
            '      stmt.bind([id]);\n' +
            '      if (!stmt.step()) {\n' +
            '        return res.status(404).json({ error: "not found" });\n' +
            '      }\n' +
            '      res.json(stmt.getAsObject());\n' +
            '    });\n' +
            '    var port = Number(process.env.PORT) || 3000;\n' +
            '    app.listen(port, function () {\n' +
            "      console.log('listening on port ' + port);\n" +
            '    });\n' +
            '  })\n' +
            '  .catch(function (e) {\n' +
            "    console.error('sql.js init failed', e);\n" +
            '    process.exit(1);\n' +
            '  });\n',
        },
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" />\n' +
            '<title>API demo</title></head>\n<body>\n' +
            '<p>Запустите в WebContainer: npm install, затем npm start. Сервер на порту 3000.</p>\n' +
            '<p>GET /api/item?id=1 — параметризованный запрос в sql.js.</p>\n' +
            '</body>\n</html>',
        },
      ],
    },
  },
  {
    id: 'sec-04-oauth',
    courseId: 'security',
    title: 'Аутентификация 2.0',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Доверие к сторонним провайдерам' },
      {
        type: 'p',
        text: 'OAuth 2.0 и OpenID Connect делегируют аутентификацию провайдеру (Google, GitHub): ваше приложение получает токены после редиректа пользователя и согласия scope. Реализация требует хранения client_secret на сервере и защиты redirect URI.',
      },
      {
        type: 'p',
        text: '2FA (двухфакторная аутентификация) добавляет второй фактор: TOTP, SMS, аппаратные ключи FIDO2/WebAuthn. Пароль плюс устройство снижает риск компрометации учётки.',
      },
      {
        type: 'p',
        text: 'Биометрия на платформах (Face ID, отпечаток) обычно оборачивает локальный ключ, не отправляя отпечаток на сервер.',
      },
      {
        type: 'p',
        text: 'Связь с JWT-курсом Node: access token короткоживущий, refresh — с ограниченным хранением.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте state и PKCE в OAuth для защиты от CSRF и перехвата кода.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем OpenID Connect отличается от «чистого» OAuth 2.0?',
          'Почему SMS как второй фактор слабее TOTP?',
          'Где хранить client_secret?',
        ],
      },
    ],
    sampleCode:
      '// Псевдокод: обмен code на токен (на сервере)\n' +
      '// POST https://oauth.provider/token\n' +
      '// grant_type=authorization_code&code=...&redirect_uri=...',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: OAuth схема',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" />\n<title>OAuth</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><pre id="p"></pre></main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:ui-monospace,monospace;background:#172554;color:#dbeafe;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('p').textContent = 'Browser -> auth provider -> redirect with code -> server exchanges code for tokens';",
        },
      ],
    },
  },
  {
    id: 'sec-05-hash',
    courseId: 'security',
    title: 'Защита данных и паролей',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Хранение секретов' },
      {
        type: 'p',
        text: 'Пароли не хранят в открытом виде: применяют медленные хэш-функции (bcrypt, Argon2, scrypt) с уникальной солью на пользователя. Соль предотвращает атаки по радужным таблицам; высокая стоимость вычисления замедляет перебор.',
      },
      {
        type: 'p',
        text: 'Секреты приложения (API keys) хранят в менеджерах секретов или переменных окружения на сервере, не в клиенте и не в Git.',
      },
      {
        type: 'p',
        text: 'PII подлежит минимизации, шифрованию at-rest и контролю доступа по ролям.',
      },
      {
        type: 'p',
        text: 'Связь с AI-курсом: промпты не должны утекать в логи без политики.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: в Node используйте bcrypt или argon2 из проверенных пакетов; настройте cost factor под целевое время хэширования.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему SHA-256 без соли плох для паролей?',
          'Чем pepper отличается от соли?',
          'Зачем ограничивать длину пароля на вводе сверху?',
        ],
      },
    ],
    sampleCode:
      "// Псевдокод Node\n" +
      "// const hash = await bcrypt.hash(password, 12);\n" +
      "// const ok = await bcrypt.compare(password, hash);\n",
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: хранение паролей',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Hash</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><ul id="u"></ul></main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#fef2f2;color:#450a0a;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['bcrypt / Argon2','уникальная соль','никогда plaintext'].forEach(function(s){\n" +
            "  var li=document.createElement('li');li.textContent=s;document.getElementById('u').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sec-06-owasp',
    courseId: 'security',
    title: 'OWASP Top 10',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Приоритеты угроз' },
      {
        type: 'p',
        text: 'OWASP Top 10 обобщает наиболее критичные риски веб-приложений: нарушения контроля доступа, криптографические сбои, инъекции, небезопасный дизайн, неправильная конфигурация безопасности, устаревшие компоненты, ошибки идентификации, целостность ПО и данных, сбои журналирования, SSRF.',
      },
      {
        type: 'p',
        text: 'Список пересматривается периодически; для API существует отдельный OWASP API Security Top 10.',
      },
      {
        type: 'p',
        text: 'Практика: сопоставьте меры из предыдущих уроков (CSP, параметризация, TLS, обновления зависимостей) с пунктами списка.',
      },
      {
        type: 'p',
        text: 'Связь с DevOps: сканирование зависимостей и контейнеров входит в SDLC.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: threat modeling (STRIDE) перед крупным релизом выявляет архитектурные дыры раньше пентеста.',
      },
      {
        type: 'selfcheck',
        items: [
          'Назовите три угрозы из Top 10, релевантных вашему стеку.',
          'Чем SSRF опасен во внутренней сети?',
          'Зачем вести инвентарь зависимостей?',
        ],
      },
    ],
    sampleCode:
      '// Пример категории A03: инъекция — смягчение: параметризованные запросы\n' +
      '// Пример A05: misconfiguration — смягчение: helmet(), отключение debug в prod',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'OWASP: карта',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>OWASP</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><h1>Top 10 (фрагмент)</h1><ol id="o"></ol></main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['A01 Broken Access Control','A03 Injection','A07 Identification Failures'].forEach(function(s,i){\n" +
            "  var li=document.createElement('li');li.textContent=(i+1)+'. '+s;document.getElementById('o').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'sec-07-webcontainer',
    courseId: 'security',
    title: 'Изоляция WebContainer (COOP/COEP)',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Границы процесса в браузере' },
      {
        type: 'p',
        text: 'WebContainer выполняет Node в песочнице браузера; для SharedArrayBuffer и атомарных примитивов требуется cross-origin isolation: заголовки Cross-Origin-Opener-Policy: same-origin и Cross-Origin-Embedder-Policy: require-corp.',
      },
      {
        type: 'p',
        text: 'Изоляция снижает риск некоторых классов Spectre-подобных атак по побочным каналам; ресурсы без CORP должны явно разрешаться.',
      },
      {
        type: 'p',
        text: 'В вашем проекте Vite настроен в vite.config.ts; при сбоях очистите кэш браузера и проверьте заголовки.',
      },
      {
        type: 'p',
        text: 'VPN и антивирусы иногда блокируют заголовки — см. предупреждения в терминале IDE.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: проверяйте document.crossOriginIsolated в консоли при отладке WebContainer.',
      },
      {
        type: 'selfcheck',
        items: [
          'Зачем COEP при WebContainer?',
          'Что проверяет crossOriginIsolated?',
          'Почему CDN-скрипты могут требовать crossorigin?',
        ],
      },
    ],
    sampleCode:
      '// В консоли превью\n' +
      '// console.log(crossOriginIsolated);\n',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: COOP/COEP памятка',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Isolation</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><h1>Cross-origin isolation</h1><p id="s"></p></main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#052e16;color:#dcfce7;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "var ok = typeof self !== 'undefined' && self.crossOriginIsolated;\n" +
            "document.getElementById('s').textContent = 'crossOriginIsolated: ' + String(ok);\n",
        },
      ],
    },
  },
  {
    id: 'sec-08-audit',
    courseId: 'security',
    title: 'Мини-проект: аудит приложения',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Чеклист для вашего проекта' },
      {
        type: 'p',
        text: 'Проведите ревью html-editor-pro: где хранятся ключи AI, как устроен CORS на backend, есть ли XSS в пользовательском контенте превью, обновляются ли зависимости.',
      },
      {
        type: 'p',
        text: 'Документируйте найденные риски и приоритет (высокий/средний/низкий), план митигации.',
      },
      {
        type: 'p',
        text: 'Автоматизация: npm audit, eslint-plugin-security, OWASP ZAP baseline.',
      },
      {
        type: 'h2',
        text: 'Итог курса',
      },
      {
        type: 'p',
        text: 'Безопасность — непрерывный процесс: от требований до эксплуатации и мониторинга инцидентов.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: приложите к диплому краткий отчёт аудита с таблицей рисков — сильный аргумент для защиты.',
      },
      {
        type: 'selfcheck',
        items: [
          'Какие три области вы проверите первыми в своём репозитории?',
          'Кто в команде владелец security requirements?',
          'Как часто пересматривать threat model?',
        ],
      },
    ],
    sampleCode:
      '// Пример строки отчёта (JSON)\n' +
      '// { "id": "SEC-01", "risk": "High", "title": "API key in client bundle" }\n',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Security: аудит (шаблон)',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Аудит</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><h1>Чеклист аудита</h1><table id="t"><thead><tr><th>Проверка</th><th>Статус</th></tr></thead><tbody></tbody></table></main>\n' +
            '<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:0.4rem}',
        },
        {
          name: 'script.js',
          content:
            "var rows = [['TLS и HSTS',''],['Секреты не в клиенте',''],['Параметризация SQL',''],['CSP и XSS','']];\n" +
            "var tb = document.querySelector('#t tbody');\n" +
            'rows.forEach(function (r) {\n' +
            "  var tr = document.createElement('tr');\n" +
            "  r.forEach(function (c) { var td = document.createElement('td'); td.textContent = c; tr.appendChild(td); });\n" +
            '  tb.appendChild(tr);\n' +
            '});\n',
        },
      ],
    },
  },
]
