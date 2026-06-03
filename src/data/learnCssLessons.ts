import type { LearnLesson } from './learnCurriculumTypes'

export const CSS_LESSONS: LearnLesson[] = [
  {
    id: 'css-01-basics',
    courseId: 'css3',
    title: 'Основы CSS',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Как работают стили' },
      {
        type: 'p',
        text: 'CSS описывает внешний вид: цвет, шрифт, отступы, позиционирование. Правило состоит из селектора и блока объявлений { свойство: значение; }. Таблица стилей каскадна: несколько правил могут затрагивать один элемент; итог определяется специфичностью, порядком и важностью !important (последний — крайняя мера).',
      },
      { type: 'h2', text: 'Селекторы' },
      {
        type: 'ul',
        items: [
          'Элемент: div, p — низкая специфичность.',
          'Класс: .card — выше элемента.',
          'ID: #app — выше класса (избегайте для масштабируемых стилей).',
          'Атрибут: [type="email"], комбинаторы: A B, A > B, A + B, A ~ B.',
        ],
      },
      { type: 'h2', text: 'Подключение стилей' },
      {
        type: 'p',
        text: 'Внешний файл <link rel="stylesheet" href="..."> кэшируется браузером. Внутренний <style> и инлайн style="" удобны для изоляции, но хуже для переиспользования. @import в CSS может задерживать загрузку — предпочтительно несколько link или сборка бандлером.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте :where() для сброса с нулевой специфичностью — проще переопределять локальные компоненты.',
      },
      {
        type: 'selfcheck',
        items: [
          'Объясните, почему правило с .item.active перебивает просто .item при равном порядке.',
          'Напишите селектор для ссылок внутри footer.',
          'Чем отличается потомок A B от прямого потомка A > B?',
          'Создайте три уровня заголовков с разными цветами только через классы.',
        ],
      },
    ],
    sampleCode: `/* Специфичность: элемент < класс < id */
.card { padding: 1rem; border-radius: 12px; }
.card.featured { border: 2px solid #3b82f6; }
#hero .card h2 { margin-top: 0; }`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: селекторы',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Основы CSS</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <header class="top">
      <h1 class="brand">Селекторы</h1>
      <nav class="top-nav">
        <a href="#">Раз</a>
        <a href="#" class="is-active">Два</a>
        <a href="#">Три</a>
      </nav>
    </header>
    <main>
      <article class="card">
        <h2>Карточка</h2>
        <p>Измените цвет .card и отступы .top-nav a в CSS.</p>
      </article>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
.top { display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; background: #1e293b; }
.brand { margin: 0; font-size: 1.25rem; }
.top-nav a { color: #94a3b8; text-decoration: none; margin-left: 1rem; }
.top-nav a.is-active { color: #38bdf8; font-weight: 700; }
.card { max-width: 32rem; margin: 2rem auto; padding: 1.25rem; background: #1e293b; border-radius: 14px; border: 1px solid #334155; }
.card h2 { margin-top: 0; color: #93c5fd; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'css-02-colors-bg',
    courseId: 'css3',
    title: 'Цвета и фоны',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Цветовые модели и фон' },
      {
        type: 'p',
        text: 'Цвет задают ключевыми словами, HEX (#rrggbb, #rgb с сокращением), rgb()/rgba(), hsl()/hsla(). Современный формат с альфой: rgb(59 130 246 / 0.5). linear-gradient() и radial-gradient() строят плавные переходы; background может включать несколько слоёв через запятую.',
      },
      { type: 'h2', text: 'Фоновые изображения' },
      {
        type: 'ul',
        items: [
          'background-image: url(...); background-size: cover | contain;',
          'background-position, background-repeat, background-attachment (параллакс осторожно на мобильных).',
          'background-blend-mode для эффектов наложения.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: проверяйте контраст текста и фона (WCAG AA ≥ 4.5:1 для основного текста) через DevTools или contrast-ratio.com.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сделайте кнопку с градиентом и тенью box-shadow.',
          'Наложите полупрозрачный слой поверх фоновой картинки через псевдоэлемент или linear-gradient поверх url().',
          'Объясните разницу между opacity у элемента и альфой в rgba.',
          'Задайте фон через CSS-переменную --surface.',
        ],
      },
    ],
    sampleCode: `.hero {
  color: #f8fafc;
  background-image:
    linear-gradient(120deg, rgb(15 23 42 / 0.92), rgb(30 58 138 / 0.85)),
    url("./noise.png");
  background-size: cover;
  background-position: center;
}`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: цвета и фон',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Цвета и фоны</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <section class="hero">
      <div class="hero-inner">
        <h1>Градиенты и слои</h1>
        <p>Отредактируйте углы и цвета в style.css</p>
        <button type="button" class="cta">Поехали</button>
      </div>
    </section>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `:root {
  --ink: #0f172a;
  --accent: #3b82f6;
  --accent2: #8b5cf6;
}
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; }
.hero {
  min-height: 70vh;
  display: grid;
  place-items: center;
  text-align: center;
  color: #f8fafc;
  background: linear-gradient(135deg, var(--ink), #1e3a8a 45%, var(--accent2));
  padding: 2rem;
}
.hero-inner { max-width: 36rem; }
.hero h1 { font-size: clamp(1.75rem, 4vw, 2.5rem); margin: 0 0 0.5rem; }
.cta {
  margin-top: 1.25rem;
  padding: 0.65rem 1.4rem;
  border: none;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  color: #fff;
  background: linear-gradient(90deg, var(--accent), #06b6d4);
  box-shadow: 0 10px 30px rgb(59 130 246 / 0.45);
}`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'css-03-typography',
    courseId: 'css3',
    title: 'Шрифты и текст',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Типографика в вебе' },
      {
        type: 'p',
        text: 'Свойства font-family принимают список шрифтов с запасными вариантами. Google Fonts или локальные @font-face с woff2 уменьшают вес и улучшают FCP. font-size в rem привязан к корню, em — к родителю; line-height без единиц — множитель размера шрифта.',
      },
      { type: 'h2', text: 'Выравнивание и переносы' },
      {
        type: 'ul',
        items: [
          'text-align, text-indent, letter-spacing, word-spacing.',
          'hyphens: auto при lang на html и мягкие переносы для длинных слов.',
          'text-overflow: ellipsis требует overflow: hidden и white-space: nowrap.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте clamp() для плавного масштаба заголовков между мобильным и десктопом без десятка медиазапросов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Подключите один веб-шрифт через @import или link и примените к body.',
          'Настройте оптимальную длину строки 45–75 символов через max-width на текстовом блоке.',
          'Сделайте первую букву абзаца увеличенной (::first-letter).',
          'Сравните text-decoration-thickness для ссылок.',
        ],
      },
    ],
    sampleCode: `html { font-size: 100%; }
h1 {
  font-family: "Inter", system-ui, sans-serif;
  font-size: clamp(1.5rem, 2.5vw, 2.25rem);
  line-height: 1.2;
  letter-spacing: -0.02em;
}
p {
  max-width: 65ch;
  line-height: 1.65;
  hyphens: auto;
}`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: типографика',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Шрифты</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <article class="paper">
      <h1>Типографика читабельного сайта</h1>
      <p class="lead">Короткий лид с увеличенным размером и мягким цветом.</p>
      <p>Основной текст: настройте max-width в ch, line-height и шрифт в style.css. Добавьте абзацы и проверьте переносы на узком экране.</p>
      <p>Второй абзац демонстрирует ритм вертикальных отступов между блоками.</p>
    </article>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body {
  margin: 0;
  padding: 2rem 1rem;
  background: #f8fafc;
  color: #0f172a;
  font-family: "DM Sans", system-ui, sans-serif;
}
.paper { max-width: 42rem; margin: 0 auto; }
h1 {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 0.75rem;
}
.lead {
  font-size: 1.125rem;
  color: #475569;
  margin: 0 0 1.25rem;
}
p {
  margin: 0 0 1rem;
  line-height: 1.7;
  max-width: 65ch;
}
p:not(.lead)::first-letter {
  font-size: 1.25em;
  font-weight: 700;
  color: #2563eb;
}`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'css-04-box-model',
    courseId: 'css3',
    title: 'Блочная модель (Box Model)',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Отступы и границы' },
      {
        type: 'p',
        text: 'Каждый элемент — прямоугольник: content, padding, border, margin. По умолчанию width/height задают только контент (box-sizing: content-box). Значение border-box включает padding и border в width — предсказуемая сетка. Внешние margin соседних блоков схлопываются по вертикали.',
      },
      { type: 'h2', text: 'Практика' },
      {
        type: 'ul',
        items: [
          'outline не занимает место в потоке, в отличие от border.',
          'border-radius скругляет углы; для круга задайте равные width/height и radius 50%.',
          'min-width, max-width, min-height, max-height ограничивают гибкие макеты.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: глобально * { box-sizing: border-box; } — де-факто стандарт современных проектов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сделайте три колонки одинаковой ширины с border-box и padding.',
          'Объясните схлопывание margin на примере двух соседних p.',
          'Нарисуйте «карточку» с внутренним отступом 24px и толстой рамкой.',
          'Чем отличается margin: auto от flex justify-content: center?',
        ],
      },
    ],
    sampleCode: `*, *::before, *::after { box-sizing: border-box; }
.card {
  width: 280px;
  padding: 1rem 1.25rem;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  margin: 1rem auto;
}`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: box model',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Box Model</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div class="row">
      <div class="box"><span>A</span></div>
      <div class="box"><span>B</span></div>
      <div class="box"><span>C</span></div>
    </div>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #e2e8f0; font-family: system-ui, sans-serif; }
.row { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; padding: 1rem; }
.box {
  width: 120px;
  height: 120px;
  padding: 16px;
  border: 4px solid #3b82f6;
  border-radius: 12px;
  background: #fff;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 1.5rem;
  color: #1e40af;
  box-shadow: 0 8px 24px rgb(15 23 42 / 0.12);
}`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'css-05-positioning',
    courseId: 'css3',
    title: 'Позиционирование',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Поток и слои' },
      {
        type: 'p',
        text: 'static — обычный поток документа. relative смещает элемент визуально от исходного места, место в потоке сохраняется. absolute вырывает из потока и позиционирует относительно ближайшего позиционированного предка (не static). fixed — относительно viewport; sticky — гибрид: ведёт себя как relative до порога прокрутки, затем фиксируется.',
      },
      { type: 'h2', text: 'z-index и контексты' },
      {
        type: 'p',
        text: 'z-index работает только внутри stacking context (создают position + z-index, opacity < 1, transform, filter и др.). Перекрытие модальных окон и выпадающих меню требует понимания этих контекстов.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для центрирования абсолютного элемента часто используют inset: 0; margin: auto; при заданных width/height.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сделайте бейдж «NEW» absolute в углу карточки с position: relative на родителе.',
          'Реализуйте фиксированную панель навигации с учётом safe-area для iOS.',
          'Когда sticky не сработает без указания top?',
          'Объясните, почему z-index: 9999 не всегда «поверх всего».',
        ],
      },
    ],
    sampleCode: `.card { position: relative; }
.badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.15rem 0.45rem;
  font-size: 0.7rem;
  background: #ef4444;
  color: #fff;
  border-radius: 6px;
}`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: позиционирование',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Позиционирование</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <nav class="bar">Фиксированная полоса · измените top/height в CSS</nav>
    <main class="content">
      <div class="card">
        <span class="badge">HIT</span>
        <h2>Карточка</h2>
        <p>Бейдж в углу через absolute.</p>
      </div>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { margin: 0; font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; }
.bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  padding: 0.75rem 1rem;
  background: #1e293b;
  border-bottom: 1px solid #334155;
}
.content { padding: 5rem 1rem 2rem; max-width: 24rem; margin: 0 auto; }
.card {
  position: relative;
  padding: 1.25rem;
  background: #0f172a;
  border-radius: 14px;
  border: 1px solid #334155;
}
.badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: linear-gradient(135deg, #f97316, #ef4444);
  color: #fff;
  font-size: 0.65rem;
  font-weight: 800;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
}`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'css-06-flexbox',
    courseId: 'css3',
    title: 'Flexbox (Мастер макетов)',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Гибкие раскладки' },
      {
        type: 'p',
        text: 'display: flex на контейнере создаёт главную ось (по умолчанию горизонтальную) и поперечную. justify-content распределяет элементы вдоль главной оси, align-items — вдоль поперечной. flex-direction меняет направление; flex-wrap переносит ряды. У детей: flex-grow, flex-shrink, flex-basis или сокращение flex: 1 1 200px.',
      },
      { type: 'h2', text: 'Типичные паттерны' },
      {
        type: 'ul',
        items: [
          'Центрирование: justify-content: center; align-items: center; min-height: 100vh;',
          'Прижатый футер: колонка flex; main { flex: 1; }',
          'Равные колонки: дети с flex: 1; min-width: 0 для переполнения текста.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: gap заменяет большинство margin-хаков между flex-элементами и работает предсказуемо при переносе.',
      },
      {
        type: 'selfcheck',
        items: [
          'Соберите шапку: логотип слева, меню по центру (или справа), всё в одну строку на десктопе.',
          'Сделайте карточки товаров в переносящейся сетке на flex с flex-wrap.',
          'Объясните разницу align-items и align-content.',
          'Используйте order только для визуального переупорядочивания, не для логики таб-индекса.',
        ],
      },
    ],
    sampleCode: `.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.toolbar nav { display: flex; gap: 0.75rem; }`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: Flexbox',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Flexbox</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div class="page">
      <header class="toolbar">
        <span class="logo">Flex UI</span>
        <nav>
          <a href="#">Курс</a>
          <a href="#">Практика</a>
          <a href="#">FAQ</a>
        </nav>
        <button type="button" class="btn">Войти</button>
      </header>
      <main class="cards">
        <article class="card"><h3>HTML</h3><p>Структура</p></article>
        <article class="card"><h3>CSS</h3><p>Стиль</p></article>
        <article class="card"><h3>JS</h3><p>Логика</p></article>
      </main>
      <footer class="foot">footer прижат снизу</footer>
    </div>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; background: #0f172a; font-family: system-ui, sans-serif; }
.page { min-height: 100vh; display: flex; flex-direction: column; }
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 1rem 1.25rem;
  background: #1e293b;
  color: #e2e8f0;
}
.logo { font-weight: 900; color: #93c5fd; }
.toolbar nav { display: flex; gap: 1rem; flex-wrap: wrap; }
.toolbar a { color: #94a3b8; text-decoration: none; }
.btn { padding: 0.4rem 0.9rem; border-radius: 8px; border: none; background: #3b82f6; color: #fff; font-weight: 600; cursor: pointer; }
.cards {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1.25rem;
  align-content: flex-start;
}
.card {
  flex: 1 1 160px;
  min-width: 0;
  padding: 1rem;
  background: #1e293b;
  border-radius: 12px;
  border: 1px solid #334155;
  color: #e2e8f0;
}
.card h3 { margin: 0 0 0.35rem; color: #7dd3fc; }
.foot { padding: 1rem; text-align: center; color: #64748b; font-size: 0.85rem; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'css-07-variables-calc',
    courseId: 'css3',
    title: 'CSS-переменные и функции',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Логика в стилях' },
      {
        type: 'p',
        text: 'Кастомные свойства --name задаются на :root или любом предке и читаются через var(--name, fallback). Они живут в каскаде и могут меняться при hover или data-theme. Функция calc() складывает разные единицы; min(), max(), clamp() упрощают адаптивные размеры без медиазапросов.',
      },
      { type: 'h2', text: 'Примеры clamp' },
      {
        type: 'p',
        text: 'clamp(MIN, PREFERRED, MAX) ограничивает значение: типично clamp(1rem, 2.5vw, 2rem) для отступов. В сочетании с var() строят дизайн-токены: цвета, радиусы, тени.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для тёмной темы переопределяйте --bg и --text на [data-theme="dark"] вместо дублирования сотен правил.',
      },
      {
        type: 'selfcheck',
        items: [
          'Вынесите палитру в :root и используйте var() в карточках.',
          'Сделайте ширину контейнера min(100% - 2rem, 72rem) через calc или min().',
          'Переключите тему, меняя класс на html и набор переменных.',
          'Чем CSS variables отличаются от переменных препроцессора Sass?',
        ],
      },
    ],
    sampleCode: `:root {
  --space: 1rem;
  --radius: 12px;
  --brand: #3b82f6;
}
.card {
  padding: var(--space);
  border-radius: var(--radius);
  width: min(100% - 2rem, 40rem);
  margin-inline: auto;
}`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: переменные',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Переменные CSS</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main class="shell">
      <h1>Токены дизайна</h1>
      <p>Меняйте data-theme на html между dark и light в DevTools.</p>
      <div class="grid">
        <div class="tile">A</div>
        <div class="tile">B</div>
        <div class="tile">C</div>
      </div>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `:root, html[data-theme="dark"] {
  --bg: #020617;
  --surface: #0f172a;
  --text: #e2e8f0;
  --muted: #94a3b8;
  --accent: #38bdf8;
  --r: clamp(8px, 1.5vw, 16px);
  --pad: clamp(0.75rem, 2vw, 1.5rem);
}
html[data-theme="light"] {
  --bg: #f8fafc;
  --surface: #fff;
  --text: #0f172a;
  --muted: #64748b;
  --accent: #2563eb;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; }
.shell {
  width: min(100% - 2rem, 48rem);
  margin: var(--pad) auto;
  padding: var(--pad);
  background: var(--surface);
  border-radius: var(--r);
  border: 1px solid color-mix(in srgb, var(--text) 12%, transparent);
}
h1 { font-size: clamp(1.25rem, 3vw, 1.75rem); margin-top: 0; color: var(--accent); }
p { color: var(--muted); }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: var(--pad); margin-top: 1rem; }
.tile {
  padding: var(--pad);
  text-align: center;
  font-weight: 800;
  border-radius: var(--r);
  background: color-mix(in srgb, var(--accent) 18%, var(--surface));
}`,
        },
        {
          name: 'script.js',
          content: `document.documentElement.addEventListener('dblclick', () => {
  const h = document.documentElement;
  h.dataset.theme = h.dataset.theme === 'light' ? 'dark' : 'light';
});`,
        },
      ],
    },
  },
  {
    id: 'css-08-responsive',
    courseId: 'css3',
    title: 'Адаптивность (Media Queries)',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Мобильные и десктоп' },
      {
        type: 'p',
        text: 'Медиазапросы @media (min-width: …) применяют стили от порога и выше (mobile-first). max-width — desktop-first. Учитывайте prefers-reduced-motion для анимаций и prefers-color-scheme для автотемы. viewport meta предотвращает нежелательный зум на iOS при фокусе в полях с мелким шрифтом.',
      },
      { type: 'h2', text: 'Сетки и точки перелома' },
      {
        type: 'ul',
        items: [
          'Типичные брейкпоинты: 480, 768, 1024, 1280 px — но ориентируйтесь на контент, не на устройства.',
          'container queries (@container) стилизуют по ширине родителя — мощная альтернатива глобальным media.',
          'touch-target ≥ 44×44 px для удобства пальца.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: комбинируйте flex/grid с minmax(0,1fr) и overflow, чтобы длинный контент не ломал мобильную вёрстку.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сверстайте двухколоночный макет, который на узком экране становится одной колонкой.',
          'Добавьте @media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; } }',
          'Объясните mobile-first vs desktop-first на примере min-width и max-width.',
          'Проверьте страницу в эмуляторе телефона в DevTools.',
        ],
      },
    ],
    sampleCode: `.layout {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}
@media (min-width: 768px) {
  .layout {
    grid-template-columns: 240px 1fr;
  }
}`,
    sampleLanguage: 'css',
    practice: {
      projectName: 'CSS: адаптив',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Адаптив</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div class="layout">
      <aside class="side">
        <h2>Меню</h2>
        <nav>
          <a href="#">Раздел 1</a>
          <a href="#">Раздел 2</a>
        </nav>
      </aside>
      <main class="main">
        <h1>Контент</h1>
        <p>Сузьте окно: боковая колонка уходит вверх. Раскройте — две колонки.</p>
      </main>
    </div>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }
.layout {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  grid-template-columns: 1fr;
  min-height: 100vh;
}
.side {
  background: #fff;
  border-radius: 12px;
  padding: 1rem;
  border: 1px solid #e2e8f0;
}
.side nav { display: flex; flex-direction: column; gap: 0.5rem; }
.side a { color: #2563eb; text-decoration: none; }
.main {
  background: #fff;
  border-radius: 12px;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
}
@media (min-width: 768px) {
  .layout {
    grid-template-columns: minmax(180px, 240px) 1fr;
    align-items: start;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
]
