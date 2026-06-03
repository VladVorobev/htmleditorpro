import type { LearnLesson } from './learnCurriculumTypes'

export const HTML_LESSONS: LearnLesson[] = [
  {
    id: 'html-01-intro',
    courseId: 'html5',
    title: 'Введение в HTML5',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Фундамент веб-страницы' },
      {
        type: 'p',
        text: 'HTML (HyperText Markup Language) — язык разметки, а не программирования. Он описывает структуру документа: заголовки, параграфы, ссылки, формы. Браузер строит по разметке DOM-дерево и отображает страницу, применяя CSS и выполняя JavaScript.',
      },
      { type: 'h2', text: 'Доктайп и корень документа' },
      {
        type: 'p',
        text: 'Строка <!doctype html> в самом начале файла объявляет режим стандартов HTML5 и заставляет браузер не эмулировать устаревшие «чудеса» старых версий IE. Элемент <html> — единственный корень; атрибут lang="ru" помогает синтезу речи, проверке орфографии и поисковым системам понять язык контента.',
      },
      { type: 'h2', text: '<head> и <body>' },
      {
        type: 'p',
        text: 'В <head> размещается невидимая пользователю служебная информация: кодировка, заголовок вкладки (<title>), подключение стилей и скриптов, иконка сайта, мета-теги для соцсетей и SEO. В <body> — всё, что должно быть нарисовано: текст, медиа, интерактивные элементы.',
      },
      {
        type: 'ul',
        items: [
          'Символы < и > в тексте экранируйте как &lt; и &gt; или используйте <pre>/<code> для фрагментов кода.',
          'Комментарии: <!-- текст -->, они не отображаются на странице.',
          'Вложенность тегов должна быть корректной: сначала закрывается внутренний, затем внешний.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: держите в head минимум блокирующих ресурсов. Для скриптов без атрибутов браузер может приостанавливать разбор HTML — используйте defer или размещайте script перед </body>.',
      },
      { type: 'h2', text: 'Валидность и доступность' },
      {
        type: 'p',
        text: 'Валидатор W3C и встроенные инструменты IDE находят незакрытые теги и устаревшие атрибуты. Семантика и предсказуемая структура напрямую улучшают доступность для клавиатуры и скринридеров.',
      },
      {
        type: 'selfcheck',
        items: [
          'Объясните разницу между <!doctype html> в HTML5 и устаревшими длинными DOCTYPE в HTML4.',
          'Перечислите минимум три элемента, которые логично держать только в <head>.',
          'Почему важно указывать lang у <html>?',
          'Создайте пустой валидный каркас страницы без содержимого в body.',
        ],
      },
    ],
    sampleCode: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Моя первая страница</title>
  </head>
  <body>
    <p>Контент появится здесь.</p>
  </body>
</html>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: каркас документа',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Академия — введение в HTML5</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <header>
      <h1>Добро пожаловать в HTML5</h1>
      <p>Этот проект — рабочий каркас: измените &lt;title&gt; и добавьте свой абзац в main.</p>
    </header>
    <main>
      <section>
        <h2>Структура</h2>
        <p>Откройте вкладки index.html, style.css и при необходимости script.js.</p>
      </section>
    </main>
    <footer><p>Урок 1 · HTML5</p></footer>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Segoe UI", system-ui, sans-serif;
  background: #0f172a;
  color: #e2e8f0;
  line-height: 1.6;
}
header, main, footer {
  max-width: 42rem;
  margin: 0 auto;
  padding: 1rem 1.25rem;
}
h1 { font-size: 1.75rem; color: #93c5fd; }
h2 { font-size: 1.15rem; margin-top: 1.25rem; }
footer { font-size: 0.85rem; color: #64748b; margin-top: 2rem; }`,
        },
        {
          name: 'script.js',
          content: `console.log('HTML5 каркас загружен. Откройте консоль в редакторе.');`,
        },
      ],
    },
  },
  {
    id: 'html-02-text',
    courseId: 'html5',
    title: 'Текстовая разметка',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Типографика и смысловые уровни' },
      {
        type: 'p',
        text: 'Заголовки h1–h6 задают иерархию разделов: на странице обычно один h1 (главная тема), далее h2 для крупных подразделов и т.д. Параграфы оформляют тегом <p>; перенос строки без нового абзаца — <br> (используйте экономно).',
      },
      { type: 'h2', text: 'Списки' },
      {
        type: 'ul',
        items: [
          '<ul><li> — маркированный список для перечислений без порядка.',
          '<ol><li> — нумерованный; атрибут start и type в HTML5 ограничены, для сложной нумерации часто используют CSS.',
          '<dl><dt><dd> — список определений: термин и пояснение.',
        ],
      },
      { type: 'h2', text: 'Цитаты и выделение' },
      {
        type: 'p',
        text: '<blockquote> с необязательным <cite> — длинная цитата с отступом. <q> — короткая встроенная цитата. Для выделения смысла: <strong> (важность), <em> (акцент), <mark> — подсветка, <small> — мелкий текст (юридические примечания). <code>, <kbd>, <samp> — фрагменты кода и ввода.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не используйте заголовки только ради размера шрифта — размер задайте CSS, а уровень h1–h6 пусть отражает структуру документа.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для предформатированного текста (ASCII-арт, таблицы в моноширинном виде) применяйте <pre>; внутри часто вкладывают <code>.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сверстайте блок с h1, двумя h2 и под каждым по два абзаца.',
          'Создайте вложенный маркированный список (ul внутри li).',
          'Добавьте blockquote с атрибутом cite на URL источника.',
          'Объясните семантическую разницу между <b>/<i> и <strong>/<em>.',
        ],
      },
    ],
    sampleCode: `<article>
  <h1>Руководство</h1>
  <p>Введение в <strong>важные</strong> понятия.</p>
  <h2>Шаги</h2>
  <ol>
    <li>Подготовка</li>
    <li>
      Реализация
      <ul>
        <li>Сборка</li>
        <li>Тест</li>
      </ul>
    </li>
  </ol>
  <blockquote cite="https://example.com">
    <p>Цитата эксперта.</p>
  </blockquote>
</article>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: текст и списки',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Текстовая разметка</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <article>
      <h1>Гайд по типографике</h1>
      <p>Используйте <em>курсив для акцента</em> и <strong>жирный для смыслового выделения</strong>.</p>
      <h2>Чек-лист</h2>
      <ul>
        <li>Проверить иерархию заголовков</li>
        <li>
          Подготовить материалы
          <ol>
            <li>Черновик</li>
            <li>Редактура</li>
          </ol>
        </li>
      </ul>
      <h2>Цитата дня</h2>
      <blockquote cite="https://developer.mozilla.org">
        <p>Семантическая разметка улучшает доступность и SEO.</p>
      </blockquote>
    </article>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: Georgia, "Times New Roman", serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; color: #1e293b; background: #f8fafc; }
h1 { font-size: 2rem; }
blockquote { border-left: 4px solid #3b82f6; margin: 1rem 0; padding-left: 1rem; color: #475569; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'html-03-links-images',
    courseId: 'html5',
    title: 'Ссылки и изображения',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Гиперссылки и медиа-вставки' },
      {
        type: 'p',
        text: 'Элемент <a href="..."> связывает ресурсы. Абсолютный URL начинается с протокола (https://). Относительный путь считается от текущего документа: ./page.html, ../images/logo.png. Атрибут target="_blank" открывает вкладку; сочетайте с rel="noopener noreferrer" против уязвимостей и утечки реферера.',
      },
      { type: 'h2', text: 'Изображения' },
      {
        type: 'p',
        text: '<img src alt width height> — alt обязателен по спецификации и критичен для доступности: описывайте смысл картинки, а не «картинка1». title даёт всплывающую подсказку; не дублируйте alt длинным title. loading="lazy" откладывает загрузку вне экрана.',
      },
      { type: 'h2', text: 'Фигура и подпись' },
      {
        type: 'p',
        text: '<figure> группирует <img> (или медиа) с <figcaption> — семантическая связь контента и подписи, удобная для скринридеров.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для иконок и чисто декоративных изображений используйте alt="" и aria-hidden="true", чтобы скринридер их пропускал.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сделайте ссылку на внешний сайт с rel="noopener noreferrer" и target="_blank".',
          'Добавьте скачивание файла через атрибут download (локальный файл в проекте).',
          'Вставьте figure с подписью и корректным alt.',
          'Объясните разницу между относительным и абсолютным путём на примере вашего проекта.',
        ],
      },
    ],
    sampleCode: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
  MDN Web Docs
</a>
<figure>
  <img src="./hero.svg" width="320" height="180" alt="Схема архитектуры сайта" loading="lazy" />
  <figcaption>Рис. 1 — клиент, сервер, CDN</figcaption>
</figure>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: ссылки и изображения',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ссылки и изображения</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Галерея</h1>
      <p><a href="https://html.spec.whatwg.org/" target="_blank" rel="noopener noreferrer">Спецификация HTML Living Standard</a></p>
      <figure>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='120'%3E%3Crect fill='%233b82f6' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='white' text-anchor='middle' dy='.3em' font-family='sans-serif'%3EDemo%3C/text%3E%3C/svg%3E" alt="Синий прямоугольник-заглушка" width="200" height="120" />
        <figcaption>Демонстрационное изображение (data URL — работает без отдельного файла)</figcaption>
      </figure>
      <p><a href="./notes.txt" download>Скачать notes.txt</a></p>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; background: #020617; color: #e2e8f0; padding: 1.5rem; }
a { color: #38bdf8; }
figure { margin: 1.5rem 0; }`,
        },
        { name: 'notes.txt', content: 'Это текстовый файл для проверки download.\n' },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'html-04-tables-lists',
    courseId: 'html5',
    title: 'Таблицы и списки',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Табличные данные' },
      {
        type: 'p',
        text: 'Таблицы предназначены для связанных по строкам и столбцам данных, а не для глобальной вёрстки страницы. Основа: <table>, строки <tr>, ячейки <th> (заголовок) и <td>. <thead>, <tbody>, <tfoot> группируют части таблицы для стилей и печати.',
      },
      { type: 'h2', text: 'Объединение и подпись' },
      {
        type: 'ul',
        items: [
          'colspan и rowspan объединяют ячейки; не злоупотребляйте — усложняют доступность.',
          '<caption> задаёт заголовок таблицы; scope="col|row" у th помогает ассистивным технологиям.',
          'Сложные списки: вложенные ul/ol, комбинация с dl для глоссариев.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: на узких экранах «резиновые» таблицы с overflow-x:auto в обёртке часто дружелюбнее, чем мелкий шрифт в ячейках.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сверстайте таблицу 3×4 с thead и одной объединённой ячейкой colspan.',
          'Добавьте caption с кратким описанием данных.',
          'Создайте глоссарий на dl из пяти терминов.',
          'Когда таблица семантически уместна, а когда лучше flex/grid?',
        ],
      },
    ],
    sampleCode: `<table>
  <caption>Расходы по месяцам</caption>
  <thead>
    <tr><th scope="col">Месяц</th><th scope="col">Сумма</th></tr>
  </thead>
  <tbody>
    <tr><td>Январь</td><td>12 000</td></tr>
    <tr><td colspan="2">Итого за квартал: …</td></tr>
  </tbody>
</table>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: таблицы',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Таблицы</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Расписание модулей</h1>
      <div class="table-wrap">
        <table>
          <caption>Курс веб-разработки</caption>
          <thead>
            <tr>
              <th scope="col">Модуль</th>
              <th scope="col">Тема</th>
              <th scope="col">Часы</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>HTML5</td><td>8</td></tr>
            <tr><td>2</td><td>CSS3</td><td>10</td></tr>
            <tr><td>3</td><td>JavaScript</td><td>12</td></tr>
            <tr><td colspan="2"><strong>Итого</strong></td><td>30</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Глоссарий</h2>
      <dl>
        <dt>DOM</dt><dd>Объектная модель документа в браузере.</dd>
        <dt>SEO</dt><dd>Оптимизация под поисковые системы.</dd>
      </dl>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; margin: 0; padding: 1rem; background: #f1f5f9; color: #0f172a; }
.table-wrap { overflow-x: auto; border-radius: 8px; }
table { border-collapse: collapse; width: 100%; min-width: 320px; background: #fff; }
th, td { border: 1px solid #cbd5e1; padding: 0.5rem 0.75rem; text-align: left; }
th { background: #e2e8f0; }
caption { caption-side: top; text-align: left; font-weight: 700; margin-bottom: 0.5rem; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'html-05-forms',
    courseId: 'html5',
    title: 'Формы и валидация',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Сбор данных пользователя' },
      {
        type: 'p',
        text: 'Форма <form> отправляет данные методом GET (в URL) или POST (тело запроса). Атрибут action указывает адрес обработчика; в статическом проекте чаще перехватывают submit в JS. Поля связывают с подписями через <label for="id"> или оборачивая input внутрь label.',
      },
      { type: 'h2', text: 'Типы input' },
      {
        type: 'ul',
        items: [
          'text, email, password, number, tel, url, date, checkbox, radio, file, range, color.',
          'Атрибуты required, min, max, pattern, minlength, maxlength дают встроенную валидацию в современных браузерах.',
          '<select><option>, <textarea>, <fieldset><legend> для группировки.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: серверная валидация обязательна даже при красивом HTML5: клиентские проверки легко обойти.',
      },
      {
        type: 'selfcheck',
        items: [
          'Соберите форму регистрации: email, пароль, возраст (number), чекбокс согласия.',
          'Добавьте pattern для телефона в формате +7XXXXXXXXXX.',
          'Объясните разницу между name и id у полей.',
          'Сделайте кнопку type="submit" и type="reset" в одной форме.',
        ],
      },
    ],
    sampleCode: `<form action="/api/register" method="post" novalidate>
  <label for="mail">Email</label>
  <input id="mail" name="email" type="email" required autocomplete="email" />
  <label for="age">Возраст</label>
  <input id="age" name="age" type="number" min="16" max="120" />
  <button type="submit">Отправить</button>
</form>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: форма',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Форма обратной связи</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Напишите нам</h1>
      <form id="contact" novalidate>
        <fieldset>
          <legend>Контакты</legend>
          <p>
            <label for="name">Имя</label>
            <input id="name" name="name" type="text" required minlength="2" />
          </p>
          <p>
            <label for="email">Email</label>
            <input id="email" name="email" type="email" required />
          </p>
          <p>
            <label for="phone">Телефон</label>
            <input id="phone" name="phone" type="tel" pattern="^\\+7[0-9]{10}$" placeholder="+79991234567" />
          </p>
        </fieldset>
        <p>
          <label for="msg">Сообщение</label>
          <textarea id="msg" name="message" rows="4" required></textarea>
        </p>
        <p>
          <label><input type="checkbox" name="agree" required /> Согласен с обработкой данных</label>
        </p>
        <button type="submit">Отправить</button>
        <button type="reset">Очистить</button>
      </form>
      <p id="status" role="status"></p>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; max-width: 28rem; margin: 2rem auto; padding: 0 1rem; }
fieldset { border: 1px solid #cbd5e1; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }
label { display: block; font-weight: 600; margin-top: 0.75rem; }
input, textarea { width: 100%; margin-top: 0.25rem; padding: 0.4rem; box-sizing: border-box; }
button { margin-right: 0.5rem; margin-top: 0.5rem; }`,
        },
        {
          name: 'script.js',
          content: `document.getElementById('contact')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const st = document.getElementById('status');
  if (st) st.textContent = 'Форма проверена локально (нет сервера). Откройте консоль.';
  console.log('Демо-отправка формы');
});`,
        },
      ],
    },
  },
  {
    id: 'html-06-semantic',
    courseId: 'html5',
    title: 'Семантическая вёрстка',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Смысл тегов' },
      {
        type: 'p',
        text: 'Семантика — выбор элементов по назначению: <header> для шапки сайта или статьи, <nav> для навигационных блоков, <main> единожды на страницу для основного уникального контента, <article> — самодостаточная композиция, <section> — тематическая группа с заголовком, <aside> — побочный контент, <footer> — подвал.',
      },
      { type: 'h2', text: 'Практические выгоды' },
      {
        type: 'ul',
        items: [
          'Скринридеры объявляют landmark-роли (banner, navigation, main…).',
          'Поисковики лучше извлекают структуру статьи и даты публикации.',
          'Команда быстрее читает шаблоны без «div soup».',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: не кладите весь сайт в один <article>; карточка товара, пост блога, виджет комментария — типичные кандидаты в article.',
      },
      {
        type: 'selfcheck',
        items: [
          'Разметьте лендинг: header+nav, main с двумя section, aside, footer.',
          'Где уместен <section>, а где лучше <div>?',
          'Добавьте address в footer для контактов организации.',
          'Проверьте страницу в axe DevTools или Lighthouse (Accessibility).',
        ],
      },
    ],
    sampleCode: `<body>
  <header>
    <nav aria-label="Основная навигация">…</nav>
  </header>
  <main>
    <article>
      <header><h1>Заголовок статьи</h1></header>
      <section><h2>Введение</h2>…</section>
    </article>
    <aside>Рекомендуем почитать…</aside>
  </main>
  <footer><p><small>© 2026</small></p></footer>
</body>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: семантика',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Семантический шаблон</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <header class="site-header">
      <a class="logo" href="#">HTML Academy Demo</a>
      <nav aria-label="Главное меню">
        <a href="#courses">Курсы</a>
        <a href="#about">О проекте</a>
      </nav>
    </header>
    <main>
      <article>
        <header><h1>Как учиться веб-разработке</h1></header>
        <section id="courses">
          <h2>Курсы</h2>
          <p>HTML, CSS и JavaScript — базовый треугольник фронтенда.</p>
        </section>
        <section id="about">
          <h2>О проекте</h2>
          <p>Практикуйтесь в редакторе с живым превью.</p>
        </section>
      </article>
      <aside>
        <h2>Совет</h2>
        <p>Делайте небольшие проекты каждую неделю.</p>
      </aside>
    </main>
    <footer>
      <address>Контакт: <a href="mailto:hello@example.com">hello@example.com</a></address>
      <p><small>© 2026 Учебный проект</small></p>
    </footer>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
.site-header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.5rem; background: #1e293b; }
.site-header a { color: #93c5fd; margin-left: 1rem; text-decoration: none; }
.logo { font-weight: 800; color: #fff !important; margin-left: 0 !important; }
main { display: grid; grid-template-columns: 1fr 220px; gap: 1.5rem; max-width: 960px; margin: 0 auto; padding: 1.5rem; }
@media (max-width: 700px) { main { grid-template-columns: 1fr; } }
article, aside { background: #1e293b; padding: 1rem 1.25rem; border-radius: 12px; }
footer { padding: 1.5rem; text-align: center; color: #94a3b8; font-size: 0.9rem; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'html-07-media',
    courseId: 'html5',
    title: 'Мультимедиа',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Аудио и видео' },
      {
        type: 'p',
        text: 'Элемент <video> воспроизводит ролики; controls показывает панель браузера, poster — постер до старта, preload задаёт стратегию загрузки. Внутри video размещают несколько <source src type> для разных кодеков и разрешений. <audio> работает аналогично без кадров.',
      },
      { type: 'h2', text: 'Субтитры и доступность' },
      {
        type: 'p',
        text: 'Трек <track kind="subtitles" srclang label src=".vtt"> подключает субтитры. Для автовоспроизведения учитывайте политики браузеров (часто нужен muted).',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не полагайтесь на один формат: WebM + MP4 покрывают большинство браузеров; используйте ffmpeg для конвертации.',
      },
      {
        type: 'selfcheck',
        items: [
          'Сверстайте video с двумя source и текстом fallback внутри тега.',
          'Добавьте audio с controls и одним source.',
          'Объясните, зачем атрибут playsinline на iOS.',
          'Как предложить скачивание видео этично (без нарушения прав)?',
        ],
      },
    ],
    sampleCode: `<video controls width="640" poster="./thumb.jpg">
  <source src="movie.webm" type="video/webm" />
  <source src="movie.mp4" type="video/mp4" />
  Ваш браузер не поддерживает video.
</video>
<audio controls>
  <source src="podcast.mp3" type="audio/mpeg" />
</audio>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: медиа',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Мультимедиа</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <main>
      <h1>Демо медиа</h1>
      <p>Ниже — встроенный пример через сервис-заглушку (работает в превью при сети):</p>
      <video controls width="100%" style="max-width:640px;border-radius:8px" poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect fill='%231e293b' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' fill='%2394a3b8' text-anchor='middle' font-family='sans-serif'%3EПостер%3C/text%3E%3C/svg%3E">
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm" type="video/webm" />
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
        Обновите страницу с доступом в интернет или подставьте локальный файл.
      </video>
      <h2>Подкаст (демо)</h2>
      <audio controls style="width:100%;max-width:400px">
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" type="audio/mpeg" />
      </audio>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; margin: 0; padding: 1.5rem; background: #020617; color: #e2e8f0; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
  {
    id: 'html-08-seo',
    courseId: 'html5',
    title: 'Мета-теги и SEO',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Видимость в поиске' },
      {
        type: 'p',
        text: 'Поисковые системы индексируют контент, ссылки и метаданные. Уникальный осмысленный <title> и мета-описание description влияют на сниппет (не всегда напрямую на ранжирование). Open Graph (og:title, og:image) улучшают вид ссылки в соцсетях.',
      },
      { type: 'h2', text: 'Технические основы' },
      {
        type: 'ul',
        items: [
          'Канонический URL: <link rel="canonical" href="..."> против дублей.',
          'robots: <meta name="robots" content="noindex, nofollow"> для служебных страниц.',
          'Структурированные данные JSON-LD в script type="application/ld+json".',
          'ЧПУ, скорость загрузки, мобильная пригодность — факторы ранжирования.',
        ],
      },
      {
        type: 'protip',
        text: 'Pro Tip: не перечисляйте ключевые слова через запятую в keywords — крупные поисковики это игнорируют; лучше качественный текст и заголовки.',
      },
      {
        type: 'selfcheck',
        items: [
          'Добавьте title и meta description для главной страницы курса.',
          'Вставьте минимальный JSON-LD типа WebSite или Course.',
          'Настройте canonical на предпочитаемый URL.',
          'Что такое Core Web Vitals в двух предложениях?',
        ],
      },
    ],
    sampleCode: `<head>
  <title>Курс HTML5 — Академия HTML Editor PRO</title>
  <meta name="description" content="Восьмимодульный курс: семантика, формы, медиа и SEO." />
  <link rel="canonical" href="https://example.com/learn/html" />
  <meta property="og:title" content="Курс HTML5" />
  <meta property="og:type" content="website" />
</head>`,
    sampleLanguage: 'html',
    practice: {
      projectName: 'HTML: SEO-шаблон',
      entryFileName: 'index.html',
      files: [
        {
          name: 'index.html',
          content: `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Академия веб-разработки — HTML5 курс</title>
    <meta name="description" content="Практический курс HTML5: структура, формы, семантика, медиа и основы SEO для начинающих." />
    <link rel="canonical" href="https://example.com/academy/html5" />
    <meta property="og:title" content="Курс HTML5 в Академии" />
    <meta property="og:description" content="Учитесь на реальных мини-проектах в браузере." />
    <meta property="og:type" content="website" />
    <link rel="stylesheet" href="./style.css" />
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "HTML5: Скелет и структура",
      "description": "Семантика, формы, таблицы, медиа и мета-теги",
      "provider": { "@type": "Organization", "name": "HTML Editor PRO Academy" }
    }
    </script>
  </head>
  <body>
    <main>
      <h1>SEO-дружелюбная страница</h1>
      <p>Откройте head в редакторе и измените description под свой проект.</p>
    </main>
    <script src="./script.js"></script>
  </body>
</html>`,
        },
        {
          name: 'style.css',
          content: `body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }`,
        },
        { name: 'script.js', content: '' },
      ],
    },
  },
]
