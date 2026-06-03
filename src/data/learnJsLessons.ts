import type { LearnLesson } from './learnCurriculumTypes'

export const JS_LESSONS: LearnLesson[] = [
  {
    id: 'js-01-syntax',
    courseId: 'js',
    title: 'Основы синтаксиса',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Язык в браузере' },
      {
        type: 'p',
        text: 'JavaScript — динамически типизируемый язык со строгим режимом "use strict" (включён в модулях и классах). Переменные: const для значений, которые не переприсваиваются; let для изменяемых. var устарел из-за области видимости функции и всплытия. Комментарии: // и /* */.',
      },
      { type: 'h2', text: 'Типы данных' },
      {
        type: 'ul',
        items: [
          'Примитивы: string, number, bigint, boolean, undefined, null, symbol.',
          'Объекты: объекты, массивы, функции, даты и т.д.',
          'typeof null === "object" — исторический баг; проверяйте null отдельно.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте Number.isFinite для проверки чисел вместо глобального isNaN с приведением типов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Объявите const pi и let counter; попробуйте переприсвоить и зафиксируйте ошибку.',
          'Чем отличается == от ===?',
          'Выведите typeof для "", 0, NaN, [], {}.',
          'Зачем точка с запятой в ASI-спорных местах?',
        ],
      },
    ],
    sampleCode: `'use strict';
const site = { name: 'Academy', year: 2026 };
let visitors = 0;
visitors += 1;
console.log(site.name, visitors);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: синтаксис',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>JS синтаксис</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Счётчик</h1>
      <p id="out"></p>
      <button type="button" id="add">+1</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; min-height: 100vh; display: grid; place-items: center; margin: 0; }
main { text-align: center; }
button { padding: 0.5rem 1rem; border-radius: 8px; border: none; background: #3b82f6; color: #fff; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `'use strict';
const state = { count: 0 };
const out = document.getElementById('out');
const add = document.getElementById('add');
function render() {
  if (out) out.textContent = 'Значение: ' + String(state.count);
}
add?.addEventListener('click', () => {
  state.count += 1;
  render();
});
render();`,
        },
      ],
    },
  },
  {
    id: 'js-02-operators',
    courseId: 'js',
    title: 'Операторы и условия',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Ветвление логики' },
      {
        type: 'p',
        text: 'Арифметика: + - * / % **. Сравнение: === !== < > <= >=. Логика: && || !. Тернарный условный оператор условие ? a : b. if / else if / else выполняют блоки по булеву значению. switch сравнивает строго (===) с case; не забывайте break или используйте return в функции.',
      },
      { type: 'h2', text: 'Truthy и falsy' },
      {
        type: 'ul',
        items: [
          'Falsy: false, 0, -0, 0n, "", null, undefined, NaN.',
          'Остальное truthy, включая [] и {}.',
          'Опциональная цепочка ?. и nullish coalescing ?? для безопасных значений по умолчанию.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: для значений по умолчанию предпочитайте ?? вместо ||, если 0 или "" — допустимые значения.',
      },
      {
        type: 'selfcheck',
        items: [
          'Напишите функцию grade(score), возвращающую буквенную оценку через if/else.',
          'Перепишите ту же логику на switch(true) с диапазонами.',
          'Объясните разницу ?? и || на примере с count = 0.',
          'Что выведет console.log(0 || "fallback") и console.log(0 ?? "fallback")?',
        ],
      },
    ],
    sampleCode: `function canVote(age) {
  return age >= 18 ? 'Да' : 'Нет';
}
const role = user?.isAdmin === true ? 'admin' : 'user';`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: условия',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Условия</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Оценка возраста</h1>
      <input type="number" id="age" min="0" max="120" value="20" />
      <button type="button" id="go">Проверить</button>
      <p id="msg"></p>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; padding: 1.5rem; }
input { padding: 0.4rem; width: 6rem; margin-right: 0.5rem; }
button { padding: 0.4rem 0.8rem; border-radius: 8px; border: none; background: #6366f1; color: #fff; font-weight: 600; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `function describe(age) {
  if (age < 0 || age > 120) return 'Некорректный возраст';
  if (age < 13) return 'Ребёнок';
  if (age < 18) return 'Подросток';
  if (age < 65) return 'Взрослый';
  return 'Старший возраст';
}
document.getElementById('go')?.addEventListener('click', () => {
  const v = Number(document.getElementById('age').value);
  const msg = document.getElementById('msg');
  if (msg) msg.textContent = describe(v);
});`,
        },
      ],
    },
  },
  {
    id: 'js-03-loops-arrays',
    courseId: 'js',
    title: 'Циклы и массивы',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Итерации и коллекции' },
      {
        type: 'p',
        text: 'Циклы: for с индексом, for...of по значениям итерируемого, while/do while. Массивы — динамические; методы push/pop/shift/unshift меняют концы, splice режет внутри. Неизменяющие итерации: map, filter, reduce, some, every, find, findIndex.',
      },
      { type: 'h2', text: 'Производительность и читаемость' },
      {
        type: 'p',
        text: 'Цепочки map/filter/reduce удобны, но создают промежуточные массивы; для очень больших данных иногда выгоден один for. forEach не прерывается break — используйте for...of или some.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: spread [...arr] и Array.from(iterable) копируют поверхностно; вложенные объекты клонируйте отдельно.',
      },
      {
        type: 'selfcheck',
        items: [
          'Отфильтруйте массив чисел, оставив только чётные, затем удвоите через map.',
          'Найдите сумму через reduce.',
          'Объясните разницу между for...in и for...of для массива.',
          'Что вернёт [1,2,3].map(parseInt)? Почему?',
        ],
      },
    ],
    sampleCode: `const nums = [1, 2, 3, 4];
const evenSquares = nums
  .filter((n) => n % 2 === 0)
  .map((n) => n * n);
const sum = nums.reduce((a, b) => a + b, 0);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: массивы',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Массивы</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Список задач (демо)</h1>
      <ul id="list"></ul>
      <button type="button" id="add">Добавить пункт</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; padding: 1.5rem; }
#list { max-width: 24rem; padding-left: 1.2rem; }
button { margin-top: 0.75rem; padding: 0.45rem 0.9rem; border-radius: 8px; border: none; background: #22c55e; color: #052e16; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `const items = ['Изучить map', 'Повторить filter', 'Написать reduce'];
const list = document.getElementById('list');
function render() {
  if (!list) return;
  list.innerHTML = '';
  items.forEach((text, i) => {
    const li = document.createElement('li');
    li.textContent = i + 1 + '. ' + text;
    list.appendChild(li);
  });
}
document.getElementById('add')?.addEventListener('click', () => {
  items.push('Новая задача ' + String(items.length + 1));
  render();
});
render();`,
        },
      ],
    },
  },
  {
    id: 'js-04-functions',
    courseId: 'js',
    title: 'Функции и стрелочные функции',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Абстракция поведения' },
      {
        type: 'p',
        text: 'function declaration поднимается (hoisting). function expression и стрелки — нет. Стрелка не имеет своего this и arguments; не подходит как метод объекта, если нужен динамический this. Параметры по умолчанию, rest ...args и деструктуризация делают сигнатуры выразительными.',
      },
      { type: 'h2', text: 'Замыкания' },
      {
        type: 'p',
        text: 'Внутренняя функция «запоминает» лексическое окружение внешней — это замыкание. Используется для фабрик, счётчиков, приватных полей до классов.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: чистые функции (без побочных эффектов при тех же аргументах) проще тестировать и рассуждать о потоке данных.',
      },
      {
        type: 'selfcheck',
        items: [
          'Создайте функцию createCounter(start), возвращающую { inc, dec, value }.',
          'Сравните поведение this в обычной функции и стрелке при передаче как callback.',
          'Напишите IIFE, экспортирующий публичный API.',
          'Когда использовать function, а когда const fn = () =>?',
        ],
      },
    ],
    sampleCode: `const sum = (a, b = 0) => a + b;
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: функции',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Функции</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Счётчик-фабрика</h1>
      <p id="out"></p>
      <button type="button" id="inc">+</button>
      <button type="button" id="dec">−</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; padding: 1.5rem; text-align: center; }
button { margin: 0.25rem; padding: 0.5rem 1rem; border-radius: 8px; border: none; background: #a855f7; color: #fff; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `function createCounter(initial) {
  let n = initial;
  return {
    inc: () => { n += 1; return n; },
    dec: () => { n -= 1; return n; },
    get: () => n,
  };
}
const c = createCounter(10);
const out = document.getElementById('out');
function show() {
  if (out) out.textContent = 'Текущее: ' + String(c.get());
}
document.getElementById('inc')?.addEventListener('click', () => { c.inc(); show(); });
document.getElementById('dec')?.addEventListener('click', () => { c.dec(); show(); });
show();`,
        },
      ],
    },
  },
  {
    id: 'js-05-objects-json',
    courseId: 'js',
    title: 'Объекты и JSON',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Структуры и обмен данными' },
      {
        type: 'p',
        text: 'Объекты — пары ключ-значение; ключи приводятся к строкам. Короткая запись { name, age } эквивалентна { name: name }. JSON — текстовый формат: JSON.stringify и JSON.parse. Не все значения сериализуются (undefined, функции, Symbol пропускаются или теряются).',
      },
      { type: 'h2', text: 'Копирование' },
      {
        type: 'ul',
        items: [
          'Object.assign({}, src) и spread {...src} — поверхностное копирование.',
          'structuredClone (современные браузеры) для глубокого клонирования простых данных.',
          'JSON.parse(JSON.stringify(x)) — глубокая копия с ограничениями (даты станут строками).',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: валидируйте JSON с сервера перед использованием — никогда не делайте eval на произвольной строке.',
      },
      {
        type: 'selfcheck',
        items: [
          'Создайте объект пользователя и сериализуйте в строку.',
          'Распарсьте строку обратно и измените поле.',
          'Что произойдёт с Date при stringify/parse?',
          'Объясните разницу между объектом и Map для частых ключей-строк.',
        ],
      },
    ],
    sampleCode: `const user = { id: 1, name: 'Анна', skills: ['HTML', 'CSS'] };
const json = JSON.stringify(user, null, 2);
const copy = JSON.parse(json);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: JSON',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>JSON</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Профиль (JSON)</h1>
      <pre id="view"></pre>
      <button type="button" id="toggle">Скрыть email</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: ui-monospace, monospace; background: #0f172a; color: #e2e8f0; padding: 1.5rem; }
pre { background: #1e293b; padding: 1rem; border-radius: 8px; overflow: auto; }
button { margin-top: 0.75rem; padding: 0.45rem 0.9rem; border-radius: 8px; border: none; background: #0ea5e9; color: #082f49; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `const profile = {
  name: 'Иван',
  email: 'ivan@example.com',
  course: { id: 'js', level: 2 },
};
const view = document.getElementById('view');
let hideEmail = false;
function render() {
  const data = hideEmail ? { ...profile, email: '[скрыто]' } : profile;
  if (view) view.textContent = JSON.stringify(data, null, 2);
}
document.getElementById('toggle')?.addEventListener('click', () => {
  hideEmail = !hideEmail;
  render();
});
render();`,
        },
      ],
    },
  },
  {
    id: 'js-06-dom',
    courseId: 'js',
    title: 'Работа с DOM',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Манипуляция документом' },
      {
        type: 'p',
        text: 'document.querySelector принимает CSS-селектор и возвращает первый элемент или null. querySelectorAll возвращает статическую NodeList. textContent безопаснее innerHTML для текста; innerHTML парсит разметку и уязвим к XSS при вставке пользовательских данных. classList.add/remove/toggle/replace. setAttribute/getAttribute для атрибутов.',
      },
      { type: 'h2', text: 'Создание узлов' },
      {
        type: 'p',
        text: 'document.createElement, appendChild, insertBefore, remove — низкоуровневое дерево. DocumentFragment уменьшает перерисовки при массовых вставках.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: делегирование событий — один listener на родителе с проверкой event.target — снижает число обработчиков на длинных списках.',
      },
      {
        type: 'selfcheck',
        items: [
          'Создайте список из массива строк без innerHTML (только createElement).',
          'Добавьте data-id на элементы и прочитайте через dataset.',
          'Объясните, почему innerHTML в цикле медленнее DocumentFragment.',
          'Найдите ближайший .card от кликнутой кнопки через closest().',
        ],
      },
    ],
    sampleCode: `const box = document.querySelector('#box');
box?.classList.add('active');
const li = document.createElement('li');
li.textContent = 'Новый пункт';
document.querySelector('ul')?.append(li);`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: DOM',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DOM</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Динамический список</h1>
      <ul id="ul"></ul>
      <button type="button" id="btn">Добавить элемент</button>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; padding: 1.5rem; }
li { padding: 0.35rem 0; border-bottom: 1px solid #334155; }
button { margin-top: 0.75rem; padding: 0.45rem 0.9rem; border-radius: 8px; border: none; background: #f97316; color: #431407; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `const ul = document.getElementById('ul');
let n = 0;
document.getElementById('btn')?.addEventListener('click', () => {
  n += 1;
  const li = document.createElement('li');
  li.textContent = 'Элемент #' + String(n);
  li.dataset.id = String(n);
  ul?.appendChild(li);
});`,
        },
      ],
    },
  },
  {
    id: 'js-07-events',
    courseId: 'js',
    title: 'События (Events)',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Реакция на действия пользователя' },
      {
        type: 'p',
        text: 'addEventListener(type, handler, options) подписывает обработчик; { passive: true } для scroll/touch улучшает производительность. event.preventDefault() отменяет действие по умолчанию (например отправку формы). stopPropagation останавливает всплытие; stopImmediatePropagation — другие слушатели того же узла не вызовутся.',
      },
      { type: 'h2', text: 'Фазы и типы' },
      {
        type: 'ul',
        items: [
          'Всплытие: от цели к document; реже используется захват.',
          'input и change на полях; keydown/keyup; submit на форме, а не только на кнопке.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: для кнопок в форме явно указывайте type="button", иначе сработает submit.',
      },
      {
        type: 'selfcheck',
        items: [
          'Повесьте один обработчик на ul и определяйте клик по li через event.target.',
          'Отмените контекстное меню на области через contextmenu.',
          'Смоделируйте всплытие: три вложенных div с логами порядка.',
          'Чем отличается mouseenter от mouseover?',
        ],
      },
    ],
    sampleCode: `document.getElementById('form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Отправка перехвачена');
});`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: события',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>События</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Делегирование кликов</h1>
      <ul id="menu">
        <li><button type="button" data-action="html">HTML</button></li>
        <li><button type="button" data-action="css">CSS</button></li>
        <li><button type="button" data-action="js">JS</button></li>
      </ul>
      <p id="log"></p>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; padding: 1.5rem; }
#menu { list-style: none; padding: 0; display: flex; gap: 0.5rem; flex-wrap: wrap; }
#menu button { padding: 0.5rem 1rem; border-radius: 8px; border: 1px solid #334155; background: #1e293b; color: #e2e8f0; cursor: pointer; }
#log { margin-top: 1rem; color: #94a3b8; }`,
        },
        {
          name: 'script.js',
          content: `const log = document.getElementById('log');
document.getElementById('menu')?.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  const btn = t.closest('button');
  if (!btn) return;
  const action = btn.dataset.action;
  if (log) log.textContent = 'Выбран модуль: ' + (action ?? '?');
});`,
        },
      ],
    },
  },
  {
    id: 'js-08-async',
    courseId: 'js',
    title: 'Асинхронность (Введение)',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Время и сеть' },
      {
        type: 'p',
        text: 'Стек вызовов синхронен; таймеры и сеть попадают в очередь задач. setTimeout(fn, ms) планирует macrotask; setInterval повторяет (осторожно с накоплением, если fn дольше интервала). fetch(url) возвращает Promise ответа; цепочки .then/.catch или async/await с try/catch.',
      },
      { type: 'h2', text: 'Ошибки и отмена' },
      {
        type: 'p',
        text: 'Сетевые сбои и HTTP 404/500 нужно различать: response.ok === false. AbortController отменяет fetch. Для продакшена добавляйте таймауты и повторные попытки осознанно.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: async функция всегда возвращает Promise; не забывайте await при последовательных запросах, если важен порядок.',
      },
      {
        type: 'selfcheck',
        items: [
          'Выведите в консоль числа 1,2,3 с задержкой 1 с между ними (только setTimeout).',
          'Загрузите JSON с публичного API и покажите поле в DOM (обработайте ошибку).',
          'Объясните разницу между Promise.all и Promise.allSettled.',
          'Почему блокирующий while(true) в главном потоке останавливает таймеры?',
        ],
      },
    ],
    sampleCode: `async function loadUser(id) {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}`,
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'JS: fetch demo',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Async fetch</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Пользователь с JSONPlaceholder</h1>
      <button type="button" id="load">Загрузить id=1</button>
      <pre id="out">Нажмите кнопку (нужен интернет).</pre>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; padding: 1.5rem; }
pre { background: #1e293b; padding: 1rem; border-radius: 8px; white-space: pre-wrap; word-break: break-word; }
button { padding: 0.5rem 1rem; border-radius: 8px; border: none; background: #10b981; color: #022c22; font-weight: 700; cursor: pointer; }`,
        },
        {
          name: 'script.js',
          content: `const out = document.getElementById('out');
document.getElementById('load')?.addEventListener('click', async () => {
  if (out) out.textContent = 'Загрузка…';
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    if (!res.ok) throw new Error('HTTP ' + String(res.status));
    const data = await res.json();
    if (out) out.textContent = JSON.stringify(data, null, 2);
  } catch (e) {
    if (out) out.textContent = 'Ошибка: ' + (e instanceof Error ? e.message : String(e));
  }
});`,
        },
      ],
    },
  },
]
