import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 8: Git и DevOps — поставка и сопровождение кода после разработки фич. */
export const GIT_LESSONS: LearnLesson[] = [
  {
    id: 'git-01-basics',
    courseId: 'git',
    title: 'Основы Git',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Распределённый контроль версий' },
      {
        type: 'p',
        text: 'Git хранит снимки состояния файлов (коммиты), связанные родительскими ссылками в направленном ациклическом графе. Каждый коммит неизменяем; новые изменения — новые объекты. Локальный репозиторий полноценен: ветка, история, слияние без постоянного сервера.',
      },
      {
        type: 'p',
        text: 'git init создаёт репозиторий; git add ставит файлы в индекс (staging); git commit фиксирует снимок с сообщением. git push отправляет коммиты на удалённый origin; git pull объединяет fetch и слияние с текущей веткой.',
      },
      {
        type: 'p',
        text: 'Рабочая директория, индекс и HEAD — три уровня; git status и git diff показывают переходы между ними. .gitignore исключает артефакты сборки и секреты.',
      },
      {
        type: 'p',
        text: 'Связь с карьерой: история коммитов — часть ревью; осмысленные сообщения (Conventional Commits) облегчают changelog.',
      },
      {
        type: 'p',
        text: 'Хэши SHA-1 идентифицируют объекты; короткие префиксы допустимы, пока однозначны.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: git add -p интерактивно разбивает изменения по hunks — удобно, когда в одном файле смешаны несвязанные правки.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем индекс отличается от рабочей копии?',
          'Почему не коммитят node_modules и .env?',
          'Что делает git fetch без merge?',
        ],
      },
    ],
    sampleCode:
      'git init\n' +
      'git add .\n' +
      "git commit -m 'feat: add login form'\n" +
      'git remote add origin https://github.com/org/app.git\n' +
      'git push -u origin main',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Git: шпаргалка',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Git</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><pre id="c"></pre></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:ui-monospace,monospace;background:#1a1a1a;color:#4ade80;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('c').textContent = 'init → add → commit → push';",
        },
      ],
    },
  },
  {
    id: 'git-02-branches',
    courseId: 'git',
    title: 'Ветки и слияния',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Параллельная разработка' },
      {
        type: 'p',
        text: 'Ветка — указатель на коммит; git branch создаёт, git switch/checkout переключает. fast-forward происходит, когда целевая ветка просто продвигается; иначе merge создаёт merge-коммит с двумя родителями.',
      },
      {
        type: 'p',
        text: 'Конфликты возникают при правках одних и же строк: маркеры <<<<<<<, =======, >>>>>>> требуют ручного разрешения. rebase переписывает историю линейно (опасно для опубликованных веток без согласования).',
      },
      {
        type: 'p',
        text: 'git merge --no-ff сохраняет точку слияния явно; squash объединяет коммиты фичи в один перед merge в main.',
      },
      {
        type: 'p',
        text: 'Стратегия trunk-based vs Git Flow — выбор команды; важны короткоживущие ветки и частые интеграции.',
      },
      {
        type: 'p',
        text: 'Связь с CI: долгоживущие ветки увеличивают риск конфликтов и дефектов интеграции.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: перед слиянием обновите main и выполните merge или rebase от него — уменьшите сюрпризы на PR.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда merge создаёт конфликт, а когда fast-forward?',
          'Чем rebase опасен для общей remote-ветки?',
          'Зачем git merge --abort?',
        ],
      },
    ],
    sampleCode:
      'git switch -c feature/payments\n' +
      '# ... commits ...\n' +
      'git switch main\n' +
      'git pull\n' +
      'git merge feature/payments',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Ветки: схема',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Branches</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><p id="p"></p></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#312e81;color:#e0e7ff;padding:2rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('p').textContent = 'main ───●───●─── merge ───●\\n      \\\\         /\\n       feature ●───●';",
        },
      ],
    },
  },
  {
    id: 'git-03-github',
    courseId: 'git',
    title: 'GitHub Workflow',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Совместная работа' },
      {
        type: 'p',
        text: 'Pull Request (Merge Request в GitLab) — запрос на вливание ветки с обзором diff, обсуждением и проверками. Code review снижает дефекты и распространяет знания; мелкие PR предпочтительнее крупных.',
      },
      {
        type: 'p',
        text: 'Issues трекают баги и задачи; связь с коммитами через closes #123 в сообщении. Шаблоны PR и чеклисты стандартизируют качество.',
      },
      {
        type: 'p',
        text: 'Защита ветки: обязательные ревью, успешный CI, подписанные коммиты. CODEOWNERS назначает ревьюеров по путям.',
      },
      {
        type: 'p',
        text: 'Fork + PR — модель open source; внутри компании — общий репозиторий и feature-ветки.',
      },
      {
        type: 'p',
        text: 'Связь с карьерой: аккуратные PR и вежливые комментарии — часть профессионального имиджа.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: draft PR для ранней обратной связи до завершения фичи.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем issue отличается от discussion?',
          'Зачем squash merge в main?',
          'Кто должен нажимать merge после approve?',
        ],
      },
    ],
    sampleCode:
      '# Описание PR\n' +
      '## Что сделано\n' +
      '- добавлен расчёт скидки\n' +
      '\n' +
      '## Как тестировать\n' +
      '1. npm test\n' +
      '2. ручная проверка корзины\n' +
      '\n' +
      'Closes #42',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'PR: чеклист',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>PR</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ul id="u"></ul></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['Описание','Скриншоты','Тесты','Ссылка на issue'].forEach(function(s){\n" +
            "  var li=document.createElement('li');li.textContent=s;document.getElementById('u').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'git-04-docker',
    courseId: 'git',
    title: 'Основы Docker',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Контейнеризация' },
      {
        type: 'p',
        text: 'Контейнер изолирует процесс и файловую систему, используя ядро хоста; легче виртуальной машины. Образ строится слоями из Dockerfile; реестр хранит версии образов.',
      },
      {
        type: 'p',
        text: 'docker build создаёт образ; docker run запускает контейнер с портами -p, переменными -e, томами для данных. docker compose описывает несколько сервисов (приложение + БД).',
      },
      {
        type: 'p',
        text: 'Многоэтапные сборки уменьшают размер финального образа, отбрасывая dev-зависимости. Непривилегированный пользователь внутри контейнера повышает безопасность.',
      },
      {
        type: 'p',
        text: 'Связь с Node: CMD запускает node dist/index.js; healthcheck для оркестраторов.',
      },
      {
        type: 'p',
        text: 'Контейнеры не заменяют резервное копирование и секреты: последние передают через orchestrator или vault.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: .dockerignore исключает node_modules из контекста сборки — быстрее и меньше слоёв.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем образ отличается от контейнера?',
          'Зачем multi-stage build?',
          'Почему не хранить секреты в ENV слоях образа?',
        ],
      },
    ],
    sampleCode:
      'FROM node:22-alpine AS build\n' +
      'WORKDIR /app\n' +
      'COPY package*.json ./\n' +
      'RUN npm ci\n' +
      'COPY . .\n' +
      'RUN npm run build\n' +
      'FROM node:22-alpine\n' +
      'WORKDIR /app\n' +
      'COPY --from=build /app/dist ./dist\n' +
      'CMD ["node", "dist/index.js"]',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Docker: слои',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Docker</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ol id="o"></ol></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#0c4a6e;color:#bae6fd;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['FROM базовый образ','COPY контекст','RUN команды','CMD точка входа'].forEach(function(s,i){\n" +
            "  var li=document.createElement('li');li.textContent=(i+1)+'. '+s;document.getElementById('o').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'git-05-cicd',
    courseId: 'git',
    title: 'CI/CD (введение)',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Автоматизация поставки' },
      {
        type: 'p',
        text: 'Continuous Integration: на каждый push выполняются линтер, тесты, сборка; артефакты кэшируются. Continuous Delivery — автоматизация до staging; Continuous Deployment — до продакшена при зелёных проверках.',
      },
      {
        type: 'p',
        text: 'GitHub Actions, GitLab CI, Jenkins — пайплайны как код в YAML; матрицы для нескольких версий Node. Секреты хранятся в зашифрованных хранилищах репозитория.',
      },
      {
        type: 'p',
        text: 'Качество: падение сборки блокирует merge; coverage пороги предотвращают регресс тестов.',
      },
      {
        type: 'p',
        text: 'Связь с Docker: build-and-push образа в registry, затем deploy на Kubernetes или PaaS.',
      },
      {
        type: 'p',
        text: 'Откат: версионирование релизов и feature flags снижают страх деплоя.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: кэшируйте npm ci между job — сокращение времени пайплайна на минуты.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем CI отличается от CD?',
          'Зачем отдельный job для линтера?',
          'Где хранить NPM_TOKEN для CI?',
        ],
      },
    ],
    sampleCode:
      '# .github/workflows/ci.yml (идея)\n' +
      'name: ci\n' +
      'on: [push, pull_request]\n' +
      'jobs:\n' +
      '  test:\n' +
      '    runs-on: ubuntu-latest\n' +
      '    steps:\n' +
      '      - uses: actions/checkout@v4\n' +
      '      - run: npm ci\n' +
      '      - run: npm test',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'CI: этапы',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>CI</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><div id="d"></div></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:ui-monospace,monospace;padding:1.5rem;background:#171717;color:#fafafa}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('d').textContent = 'checkout → install → lint → test → build';",
        },
      ],
    },
  },
  {
    id: 'git-06-hosting',
    courseId: 'git',
    title: 'Хостинг и облака',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Где крутить приложение' },
      {
        type: 'p',
        text: 'Vercel и Netlify оптимизированы для статики и serverless-функций фронтенда; Railway, Render, Fly.io упрощают долгоживущие процессы и БД. AWS/GCP/Azure дают полный контроль и сложность.',
      },
      {
        type: 'p',
        text: "Переменные окружения, кастомные домены, TLS через Let's Encrypt — стандарт. Регион размещения влияет на задержку и соответствие законам о данных.",
      },
      {
        type: 'p',
        text: 'Связь с VITE_AI_API_URL: фронт на одном домене, API на поддомене или path — настройте CORS и cookie.',
      },
      {
        type: 'p',
        text: 'Стоимость: бесплатные tier с лимитами; мониторьте sleep-холодные старты serverless.',
      },
      {
        type: 'p',
        text: 'Инфраструктура как код (Terraform) фиксирует облачные ресурсы воспроизводимо.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: отдельные проекты staging/production с копией данных обезличенной для тестов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда PaaS предпочтительнее VPS?',
          'Что такое cold start у serverless?',
          'Зачем CDN перед статикой?',
        ],
      },
    ],
    sampleCode:
      '// Пример переменных окружения (идея)\n' +
      'DATABASE_URL=postgres://user:pass@host:5432/db\n' +
      'NODE_ENV=production\n' +
      'PORT=3000',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Деплой: сравнение',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Hosting</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><table id="t"></table></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'table{border-collapse:collapse}td{border:1px solid #ccc;padding:0.4rem}',
        },
        {
          name: 'script.js',
          content:
            "var rows=[['Vercel','фронт, serverless'],['Railway','Node + БД'],['AWS','всё, сложнее']];\n" +
            "var t=document.getElementById('t');\n" +
            'rows.forEach(function(r){\n' +
            "  var tr=document.createElement('tr');\n" +
            "  r.forEach(function(c){var td=document.createElement('td');td.textContent=c;tr.appendChild(td);});\n" +
            '  t.appendChild(tr);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'git-07-monitoring',
    courseId: 'git',
    title: 'Мониторинг и логирование',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Наблюдаемость' },
      {
        type: 'p',
        text: 'Логи (stdout/stderr), метрики (запросы/сек, latency, ошибки) и трассы (distributed tracing) составляют три столпа observability. Структурированный JSON-лог упрощает поиск в ELK, Loki, CloudWatch.',
      },
      {
        type: 'p',
        text: 'Уровни: error, warn, info, debug; корреляция по request-id сквозь сервисы. Алерты по SLO (допустимый процент ошибок и latency) будят дежурных.',
      },
      {
        type: 'p',
        text: 'APM (Datadog, New Relic, OpenTelemetry) показывает узкие места в коде и БД.',
      },
      {
        type: 'p',
        text: 'Связь с AI-сервером: логировать [AI] события без секретов и полных тел пользовательских промптов без согласия.',
      },
      {
        type: 'p',
        text: 'Здоровье: /health и /ready для оркестраторов; различайте «процесс жив» и «готов принимать трафик».',
      },
      {
        type: 'protip',
        text: 'Pro Tip: единый формат времени UTC (ISO 8601) в логах избавляет от путаницы часовых поясов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем метрика отличается от лога?',
          'Зачем trace-id?',
          'Что класть в /ready vs /health?',
        ],
      },
    ],
    sampleCode:
      "import pino from 'pino';\n" +
      "const log = pino({ level: 'info' });\n" +
      "log.info({ reqId: 'abc', ms: 42 }, 'request_done');",
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Логи: уровни',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Logs</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><pre id="p"></pre></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;background:#fef3c7;color:#78350f;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "document.getElementById('p').textContent = ['error','warn','info','debug'].join(' < ');",
        },
      ],
    },
  },
  {
    id: 'git-08-deploy-project',
    courseId: 'git',
    title: 'Мини-проект: полный цикл деплоя',
    blocks: [
      { type: 'chapter', text: 'Глава 8. От репозитория до продакшена' },
      {
        type: 'p',
        text: 'Соберите минимальное приложение (статический фронт + API на Node), контейнеризируйте, настройте CI на тесты, публикацию образа и деплой на выбранный PaaS. Документируйте переменные окружения и откат.',
      },
      {
        type: 'p',
        text: 'Критерии: автоматический деплой из main, ручной approve для prod (опционально), мониторинг 5xx.',
      },
      {
        type: 'p',
        text: 'Связь с курсом SQL: управляемая БД в облаке, миграции в пайплайне или отдельном job.',
      },
      {
        type: 'h2',
        text: 'Итог трека DevOps',
      },
      {
        type: 'p',
        text: 'Вы закрыли цикл: код в Git, проверки в CI, артефакт в registry, работающий сервис с логами — основа профессиональной поставки.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: зафиксируйте в README точные команды деплоя и ссылку на демо — рекрутёры проверяют живые проекты.',
      },
      {
        type: 'selfcheck',
        items: [
          'Как откатиться, если деплой сломал прод?',
          'Где хранить DATABASE_URL безопасно?',
          'Как убедиться, что CI действительно блокирует merge?',
        ],
      },
    ],
    sampleCode:
      '# Минимальный пайплайн\n' +
      '1) npm test\n' +
      '2) docker build -t myapp:1.0 .\n' +
      '3) docker push registry/myapp:1.0\n' +
      '4) deploy с новым тегом',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Чеклист релиза',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Release</title>\n' +
            '<link rel="stylesheet" href="./style.css" /></head><body><main><ol id="o"></ol></main>\n' +
            '<script src="./script.js"></script></body></html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem}',
        },
        {
          name: 'script.js',
          content:
            "['Тесты зелёные','Образ собран','Секреты в панели','Миграции','Smoke-тест'].forEach(function(s,i){\n" +
            "  var li=document.createElement('li');li.textContent=(i+1)+'. '+s;document.getElementById('o').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
]
