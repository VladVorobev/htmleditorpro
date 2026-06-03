import type { LearnLesson } from './learnCurriculumTypes'

/** Курс 12: тестирование и QA. Jest и нагрузка — через npm в терминале WebContainer (порт 3000 для demo-сервера). */
export const TESTING_LESSONS: LearnLesson[] = [
  {
    id: 'test-01-pyramid',
    courseId: 'testing',
    title: 'Пирамида тестирования',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Уровни уверенности' },
      {
        type: 'p',
        text: 'Пирамида: много быстрых модульных тестов, меньше интеграционных, ещё меньше E2E. Снизу — дешёвые к запуску; верх — дорогие и хрупкие к изменениям UI.',
      },
      {
        type: 'p',
        text: 'Сдвиг влево (shift-left): раннее обнаружение дефектов снижает стоимость исправления.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не гонитесь за 100% покрытием строками — критичные ветви и контракты важнее.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему E2E не должны дублировать все сценарии юнитов?',
        ],
      },
    ],
    sampleCode: '// unit -> integration -> e2e',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: пирамида',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Pyramid</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body>\n' +
            '<main><pre id="p"></pre></main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'style.css',
          content: 'body{font-family:system-ui,sans-serif;padding:1.5rem;background:#f8fafc}',
        },
        {
          name: 'script.js',
          content:
            'document.getElementById("p").textContent = "E2E (мало) \\n  интеграция \\n    юнит (много)";',
        },
      ],
    },
  },
  {
    id: 'test-02-jest',
    courseId: 'testing',
    title: 'Юнит-тесты (Jest)',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Запуск в Node' },
      {
        type: 'p',
        text: 'Jest предоставляет describe/it, матчеры expect, моки и покрытие. В WebContainer: npm install, затем npx jest в терминале IDE.',
      },
      {
        type: 'p',
        text: 'Тесты изолированы: без сети и диска, если замокать зависимости.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: --watch удобен локально; в CI — однократный прогон.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем test отличается от it?',
          'Зачем beforeEach?',
        ],
      },
    ],
    sampleCode: 'test("sum", () => { expect(1 + 2).toBe(3); });',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: Jest',
      entryFileName: 'package.json',
      files: [
        {
          name: 'package.json',
          content:
            '{\n' +
            '  "name": "jest-demo",\n' +
            '  "private": true,\n' +
            '  "scripts": { "test": "jest" },\n' +
            '  "devDependencies": { "jest": "^29.7.0" }\n' +
            '}\n',
        },
        {
          name: 'jest.config.cjs',
          content: 'module.exports = { testEnvironment: "node" };\n',
        },
        {
          name: 'sum.js',
          content: 'function sum(a, b) {\n  return a + b;\n}\nmodule.exports = { sum };\n',
        },
        {
          name: 'sum.test.js',
          content:
            'const { sum } = require("./sum");\n' +
            "describe('sum', function () {\n" +
            "  it('adds', function () {\n" +
            '    expect(sum(1, 2)).toBe(3);\n' +
            '  });\n' +
            '});\n',
        },
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Jest</title></head>\n<body>\n' +
            '<p>В терминале WebContainer: npm install, затем npm test</p>\n</body>\n</html>',
        },
      ],
    },
  },
  {
    id: 'test-03-components',
    courseId: 'testing',
    title: 'Тестирование компонентов',
    blocks: [
      { type: 'chapter', text: 'Глава 3. UI' },
      {
        type: 'p',
        text: 'Testing Library проверяет поведение с точки зрения пользователя: getByRole, getByLabelText. Избегайте привязки к внутреннему DOM компонента библиотеки.',
      },
      {
        type: 'p',
        text: 'В учебном проекте без DOM-среды в Jest достаточно тестов чистых функций; для React — jsdom-environment или отдельный инструмент.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: снимки (snapshot) используйте осознанно — они часто дают шум.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему data-testid — последний выбор?',
        ],
      },
    ],
    sampleCode: '// screen.getByRole("button", { name: /submit/i })',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: UI заметка',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>UI test</title></head>\n<body>\n' +
            '<main><button type="button" id="go">Отправить</button><p id="out"></p></main>\n<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'script.js',
          content:
            'document.getElementById("go").addEventListener("click", function () {\n' +
            '  document.getElementById("out").textContent = "ok";\n' +
            '});\n',
        },
        {
          name: 'ui-check.test.js',
          content:
            'test("placeholder", function () {\n' +
            '  expect(1).toBe(1);\n' +
            '});\n',
        },
        {
          name: 'package.json',
          content:
            '{\n' +
            '  "name": "ui-test-note",\n' +
            '  "private": true,\n' +
            '  "scripts": { "test": "jest" },\n' +
            '  "devDependencies": { "jest": "^29.7.0" }\n' +
            '}\n',
        },
        {
          name: 'jest.config.cjs',
          content: 'module.exports = { testEnvironment: "node" };\n',
        },
      ],
    },
  },
  {
    id: 'test-04-e2e',
    courseId: 'testing',
    title: 'E2E (Playwright, концепция)',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Сквозные сценарии' },
      {
        type: 'p',
        text: 'Playwright и Cypress управляют браузером: клики, ввод, сетевые перехваты. В WebContainer IDE полный Playwright тяжёл; ниже — имитация шагов сценария в Node без браузера.',
      },
      {
        type: 'p',
        text: 'Селекторы устойчивы к рефакторингу, если опираются на роли и доступные имена.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: параллельный запуск шардов в CI ускоряет E2E.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему E2E не заменяют контрактные тесты API?',
        ],
      },
    ],
    sampleCode: '// await page.goto("/"); await page.getByRole("button").click();',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: E2E шаги',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>E2E</title></head>\n<body>\n' +
            '<p>Сценарий: открыть -> клик -> проверить текст (см. e2e-steps.js в Node)</p>\n</body>\n</html>',
        },
        {
          name: 'e2e-steps.js',
          content:
            'var steps = ["goto /", "click button", "expect text"];\n' +
            'console.log("E2E plan:", steps.join(" -> "));\n',
        },
      ],
    },
  },
  {
    id: 'test-05-tdd',
    courseId: 'testing',
    title: 'TDD',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Красный-зелёный-рефакторинг' },
      {
        type: 'p',
        text: 'TDD: сначала пишется падающий тест, затем минимальный код для прохождения, затем рефакторинг с сохранением зелёного состояния.',
      },
      {
        type: 'p',
        text: 'Подходит не ко всем задачам (UI-исследование, прототипы), но силён для алгоритмов и библиотек.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: маленькие шаги коммитов синхронизируют с микроциклами TDD.',
      },
      {
        type: 'selfcheck',
        items: [
          'Когда TDD замедляет вместо ускорения?',
        ],
      },
    ],
    sampleCode: '// 1) red test 2) green code 3) refactor',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: TDD заметка',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>TDD</title></head>\n<body><ol id="o"></ol><script src="./script.js"></script></body></html>',
        },
        {
          name: 'script.js',
          content:
            '["red","green","refactor"].forEach(function(s,i){\n' +
            '  var li=document.createElement("li");li.textContent=(i+1)+". "+s;document.getElementById("o").appendChild(li);\n' +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'test-06-debug',
    courseId: 'testing',
    title: 'Отладка и логи',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Наблюдаемость' },
      {
        type: 'p',
        text: 'debugger, breakpoints в DevTools, console.log структурированно; в Node — inspect и логирование уровней.',
      },
      {
        type: 'p',
        text: 'Терминал IDE дублирует вывод процессов WebContainer — используйте для проверки npm test.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: условные breakpoints снижают шум при больших циклах.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем console.log отличается от логгера с уровнями?',
        ],
      },
    ],
    sampleCode: 'debugger;\nconsole.log({ userId, step: "after" });',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: отладка',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Debug</title></head>\n<body>\n' +
            '<script src="./script.js"></script>\n</body>\n</html>',
        },
        {
          name: 'script.js',
          content:
            'console.log("Откройте DevTools -> Console для вывода");\n' +
            'window.__demo = { ok: true };\n',
        },
      ],
    },
  },
  {
    id: 'test-07-load',
    courseId: 'testing',
    title: 'Нагрузочное тестирование',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Запросы в Node' },
      {
        type: 'p',
        text: 'Нагрузка: RPS, latency p95/p99, ошибки. Простая симуляция: модуль http с циклом запросов к localhost:3000 (после запуска server.js).',
      },
      {
        type: 'p',
        text: 'Для серьёзных сценариев — k6, Locust, Artillery.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не гоните нагрузочный тест против продакшена без изоляции.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем p95 отличается от среднего?',
        ],
      },
    ],
    sampleCode: 'http.get("http://127.0.0.1:3000/api/health", (r) => {});',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: нагрузка',
      entryFileName: 'package.json',
      files: [
        {
          name: 'package.json',
          content:
            '{\n' +
            '  "name": "load-demo",\n' +
            '  "private": true,\n' +
            '  "scripts": { "start": "node server.js", "load": "node load-gen.js" },\n' +
            '  "dependencies": { "express": "^4.21.2" }\n' +
            '}\n',
        },
        {
          name: 'server.js',
          content:
            'var express = require("express");\n' +
            'var app = express();\n' +
            'app.get("/api/health", function (_req, res) {\n' +
            '  res.json({ ok: true });\n' +
            '});\n' +
            'var port = Number(process.env.PORT) || 3000;\n' +
            'app.listen(port, function () {\n' +
            '  console.log("health on " + port);\n' +
            '});\n',
        },
        {
          name: 'load-gen.js',
          content:
            'var http = require("http");\n' +
            'var n = 20;\n' +
            'var port = Number(process.env.PORT) || 3000;\n' +
            'var done = 0;\n' +
            'for (var i = 0; i < n; i++) {\n' +
            '  http.get("http://127.0.0.1:" + port + "/api/health", function (res) {\n' +
            '    done++;\n' +
            '    if (done === n) console.log("load done: " + n + " reqs");\n' +
            '  }).on("error", function (e) {\n' +
            '    console.error("run server first: npm start", e.message);\n' +
            '  });\n' +
            '}\n',
        },
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Load</title></head>\n<body>\n' +
            '<p>Терминал 1: npm install && npm start. Терминал 2: npm run load.</p>\n' +
            '</body>\n</html>',
        },
      ],
    },
  },
  {
    id: 'test-08-mini',
    courseId: 'testing',
    title: 'Мини-проект: тест модуля',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Закрепление' },
      {
        type: 'p',
        text: 'Расширьте sum.js или напишите модуль validateEmail с тестами на граничные случаи. Цель: npm test проходит в WebContainer.',
      },
      {
        type: 'h2',
        text: 'Итог программы',
      },
      {
        type: 'p',
        text: 'Тестирование закрывает цикл качества вместе с DevOps и безопасностью из предыдущих курсов.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: добавьте npm test в CI перед деплоем.',
      },
      {
        type: 'selfcheck',
        items: [
          'Какие три кейса вы добавите в validateEmail?',
        ],
      },
    ],
    sampleCode: 'expect(validateEmail("a@b.co")).toBe(true);',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Testing: мини-модуль',
      entryFileName: 'package.json',
      files: [
        {
          name: 'package.json',
          content:
            '{\n' +
            '  "name": "test-mini",\n' +
            '  "private": true,\n' +
            '  "scripts": { "test": "jest" },\n' +
            '  "devDependencies": { "jest": "^29.7.0" }\n' +
            '}\n',
        },
        { name: 'jest.config.cjs', content: 'module.exports = { testEnvironment: "node" };\n' },
        {
          name: 'validate.js',
          content:
            'function validateEmail(s) {\n' +
            '  return typeof s === "string" && s.indexOf("@") > 0 && s.indexOf(".") > 0;\n' +
            '}\n' +
            'module.exports = { validateEmail };\n',
        },
        {
          name: 'validate.test.js',
          content:
            'const { validateEmail } = require("./validate");\n' +
            "describe('validateEmail', function () {\n" +
            "  it('accepts simple', function () {\n" +
            '    expect(validateEmail("a@b.co")).toBe(true);\n' +
            '  });\n' +
            "  it('rejects empty', function () {\n" +
            '    expect(validateEmail("")).toBe(false);\n' +
            '  });\n' +
            '});\n',
        },
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Mini test</title></head>\n<body><p>npm install && npm test</p></body>\n</html>',
        },
      ],
    },
  },
]
