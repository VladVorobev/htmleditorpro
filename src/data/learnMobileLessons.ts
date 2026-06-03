import type { LearnLesson } from './learnCurriculumTypes'

const SRV =
  'var express = require("express");\n' +
  'var app = express();\n' +
  'app.use(express.static(__dirname));\n' +
  'app.listen(Number(process.env.PORT) || 3000, function () {\n' +
  '  console.log("listening on port " + (Number(process.env.PORT) || 3000));\n' +
  '});\n'

const PKG = (name: string) =>
  '{\n' +
  '  "name": "' +
  name +
  '",\n' +
  '  "private": true,\n' +
  '  "scripts": { "start": "node server.js" },\n' +
  '  "dependencies": { "express": "^4.21.2" }\n' +
  '}\n'

const HTML_SHELL =
  '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" />\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />\n' +
  '<title>RN Web</title>\n<link rel="stylesheet" href="./style.css" />\n</head>\n<body>\n' +
  '<div id="root"></div>\n<script type="module" src="./app.js"></script>\n</body>\n</html>'

/** Курс 11: react-native-web через ESM CDN; server.js на порту 3000 для WebContainer. */
export const MOBILE_LESSONS: LearnLesson[] = [
  {
    id: 'mobile-01-world',
    courseId: 'mobile',
    title: 'Мир Mobile: Web и Native',
    blocks: [
      { type: 'chapter', text: 'Глава 1. Платформенные отличия' },
      {
        type: 'p',
        text: 'Нативные приложения iOS и Android используют виджеты платформы, доступ к камере и уведомлениям через SDK. React Native компилирует логику в JS-движок и мост к нативным представлениям.',
      },
      {
        type: 'p',
        text: 'react-native-web реализует примитивы View, Text, Image поверх DOM, что позволяет делиться кодом между вебом и мобильными клиентами.',
      },
      {
        type: 'p',
        text: 'Практика загружает react-native-web с CDN esm.sh — совместимо с Live Preview (ESM) и с раздачей через Express в WebContainer на порту 3000.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: в продакшене RN Web обычно собирают bundlerом; CDN удобен для учебных демо.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем нативный рендер отличается от WebView?',
          'Зачем общий код между iOS и Android?',
        ],
      },
    ],
    sampleCode: 'import { View, Text } from "react-native-web";',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: RN Web hello',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-demo') },
        { name: 'server.js', content: SRV },
        { name: 'index.html', content: HTML_SHELL.replace('RN Web', 'RN Web Hello') },
        {
          name: 'style.css',
          content: 'html,body,#root{height:100%;margin:0;font-family:system-ui,sans-serif}',
        },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'function App() {',
            '  return React.createElement(',
            '    View,',
            '    { style: { flex: 1, padding: 24, backgroundColor: "#111827", justifyContent: "center" } },',
            '    React.createElement(Text, { style: { color: "#f9fafb", fontSize: 20 } }, "react-native-web в превью")',
            '  );',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
  {
    id: 'mobile-02-components',
    courseId: 'mobile',
    title: 'Компоненты: View, Text, Image',
    blocks: [
      { type: 'chapter', text: 'Глава 2. Примитивы' },
      {
        type: 'p',
        text: 'View — контейнер раскладки; Text обязателен для текста; Image получает source.uri. Стили — объект в camelCase.',
      },
      {
        type: 'p',
        text: 'Ниже: заголовок и data-URI SVG как изображение.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: задавайте width и height для Image, чтобы избежать скачков.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему текст только внутри Text?',
          'Чем uri отличается от require локального файла?',
        ],
      },
    ],
    sampleCode: 'React.createElement(Image, { source: { uri: "https://example.com/x.png" } });',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: View Text Image',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-components') },
        { name: 'server.js', content: SRV },
        {
          name: 'index.html',
          content: HTML_SHELL.replace('<title>RN Web</title>', '<title>Components</title>'),
        },
        { name: 'style.css', content: 'html,body,#root{height:100%;margin:0}' },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text, Image } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'var svg = "data:image/svg+xml," + encodeURIComponent(\'<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect fill="#38bdf8" width="120" height="80"/><text x="10" y="45" fill="#0f172a">IMG</text></svg>\');',
            'function App() {',
            '  return React.createElement(',
            '    View,',
            '    { style: { flex: 1, padding: 16, gap: 12, backgroundColor: "#0f172a" } },',
            '    React.createElement(Text, { style: { color: "#fff", fontSize: 18, fontWeight: "700" } }, "Заголовок"),',
            '    React.createElement(Image, { source: { uri: svg }, style: { width: 120, height: 80 } })',
            '  );',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
  {
    id: 'mobile-03-nav',
    courseId: 'mobile',
    title: 'Навигация: стек и табы',
    blocks: [
      { type: 'chapter', text: 'Глава 3. Экраны' },
      {
        type: 'p',
        text: 'В нативе популярны React Navigation (stack, tabs). В браузере учебная имитация: useState переключает экран без дополнительных пакетов.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: для продакшена подключайте @react-navigation/native и адаптеры под web.',
      },
      {
        type: 'selfcheck',
        items: [
          'Чем stack отличается от tab?',
          'Зачем deep linking?',
        ],
      },
    ],
    sampleCode: 'const [screen, setScreen] = useState("home");',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: навигация',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-nav') },
        { name: 'server.js', content: SRV },
        { name: 'index.html', content: HTML_SHELL.replace('<title>RN Web</title>', '<title>Nav</title>') },
        { name: 'style.css', content: 'html,body,#root{height:100%;margin:0}' },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { useState } from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text, Pressable } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'function App() {',
            '  var x = useState("list");',
            '  var screen = x[0];',
            '  var setScreen = x[1];',
            '  if (screen === "list") {',
            '    return React.createElement(',
            '      View,',
            '      { style: { flex: 1, padding: 16, backgroundColor: "#1e293b" } },',
            '      React.createElement(Text, { style: { color: "#fff", marginBottom: 12 } }, "Список"),',
            '      React.createElement(Pressable, { onPress: function () { setScreen("detail"); } },',
            '        React.createElement(Text, { style: { color: "#38bdf8" } }, "Детали"))',
            '    );',
            '  }',
            '  return React.createElement(',
            '    View,',
            '    { style: { flex: 1, padding: 16, backgroundColor: "#1e293b" } },',
            '    React.createElement(Text, { style: { color: "#fff", marginBottom: 12 } }, "Детали"),',
            '    React.createElement(Pressable, { onPress: function () { setScreen("list"); } },',
            '      React.createElement(Text, { style: { color: "#38bdf8" } }, "Назад"))',
            '  );',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
  {
    id: 'mobile-04-styles',
    courseId: 'mobile',
    title: 'Стилизация и Flexbox',
    blocks: [
      { type: 'chapter', text: 'Глава 4. Раскладка' },
      {
        type: 'p',
        text: 'В React Native flexDirection по умолчанию column. justifyContent и alignItems управляют осями.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: используйте gap в контейнере вместо margin на каждом ребёнке, где доступно.',
      },
      {
        type: 'selfcheck',
        items: [
          'Почему column по умолчанию удобен для списков?',
        ],
      },
    ],
    sampleCode: '{ flexDirection: "row", justifyContent: "space-between" }',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: Flexbox',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-flex') },
        { name: 'server.js', content: SRV },
        { name: 'index.html', content: HTML_SHELL.replace('<title>RN Web</title>', '<title>Flex</title>') },
        { name: 'style.css', content: 'html,body,#root{height:100%;margin:0}' },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'function App() {',
            '  return React.createElement(',
            '    View,',
            '    {',
            '      style: {',
            '        flex: 1,',
            '        flexDirection: "row",',
            '        justifyContent: "space-between",',
            '        alignItems: "center",',
            '        padding: 16,',
            '        backgroundColor: "#0c4a6e",',
            '      },',
            '    },',
            '    React.createElement(Text, { style: { color: "#e0f2fe" } }, "A"),',
            '    React.createElement(Text, { style: { color: "#e0f2fe" } }, "B"),',
            '    React.createElement(Text, { style: { color: "#e0f2fe" } }, "C")',
            '  );',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
  {
    id: 'mobile-05-sensors',
    courseId: 'mobile',
    title: 'Сенсоры в браузере',
    blocks: [
      { type: 'chapter', text: 'Глава 5. Ориентация' },
      {
        type: 'p',
        text: 'DeviceOrientationEvent даёт alpha, beta, gamma при поддержке и разрешении. На десктопе часто нули.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: обрабатывайте отсутствие событий без падения UI.',
      },
      {
        type: 'selfcheck',
        items: [
          'Зачем разрешение на motion на iOS 13+?',
        ],
      },
    ],
    sampleCode: 'window.addEventListener("deviceorientation", function (e) { });',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: сенсоры',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-sensors') },
        { name: 'server.js', content: SRV },
        { name: 'index.html', content: HTML_SHELL.replace('<title>RN Web</title>', '<title>Sensors</title>') },
        { name: 'style.css', content: 'html,body,#root{height:100%;margin:0}' },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { useState, useEffect } from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'function App() {',
            '  var st = useState("нет данных");',
            '  var label = st[0];',
            '  var setLabel = st[1];',
            '  useEffect(function () {',
            '    function onOri(e) {',
            '      setLabel("a=" + String(e.alpha | 0) + " b=" + String(e.beta | 0));',
            '    }',
            '    window.addEventListener("deviceorientation", onOri);',
            '    return function () { window.removeEventListener("deviceorientation", onOri); };',
            '  }, []);',
            '  return React.createElement(View, { style: { flex: 1, padding: 16, backgroundColor: "#14532d" } },',
            '    React.createElement(Text, { style: { color: "#ecfccb" } }, label));',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
  {
    id: 'mobile-06-push',
    courseId: 'mobile',
    title: 'Пуш-уведомления (Web Push)',
    blocks: [
      { type: 'chapter', text: 'Глава 6. Уведомления' },
      {
        type: 'p',
        text: 'Web Push использует Service Worker и согласие пользователя; нужен HTTPS. Нативные push идут через FCM/APNs.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: не запрашивайте разрешение до объяснения пользы.',
      },
      {
        type: 'selfcheck',
        items: [
          'Зачем Service Worker для web push?',
        ],
      },
    ],
    sampleCode: 'if (window.Notification && Notification.permission === "default") { }',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: уведомления',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-push') },
        { name: 'server.js', content: SRV },
        { name: 'index.html', content: HTML_SHELL.replace('<title>RN Web</title>', '<title>Push</title>') },
        { name: 'style.css', content: 'html,body,#root{height:100%;margin:0}' },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { useState } from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text, Pressable } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'function App() {',
            '  var st = useState(typeof Notification === "undefined" ? "нет API" : Notification.permission);',
            '  var msg = st[0];',
            '  var setMsg = st[1];',
            '  return React.createElement(',
            '    View,',
            '    { style: { flex: 1, padding: 16, backgroundColor: "#312e81" } },',
            '    React.createElement(Text, { style: { color: "#e0e7ff", marginBottom: 8 } }, msg),',
            '    React.createElement(Pressable, {',
            '      onPress: function () {',
            '        if (typeof Notification !== "undefined" && Notification.permission === "default") {',
            '          Notification.requestPermission().then(function (p) { setMsg(p); });',
            '        }',
            '      },',
            '    }, React.createElement(Text, { style: { color: "#a5b4fc" } }, "Запросить разрешение"))',
            '  );',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
  {
    id: 'mobile-07-store',
    courseId: 'mobile',
    title: 'Публикация в Store',
    blocks: [
      { type: 'chapter', text: 'Глава 7. Сборка' },
      {
        type: 'p',
        text: 'Для React Native: Xcode, Gradle, подписи, метаданные магазина, политика конфиденциальности. RN Web деплоится как статика.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: TestFlight и internal track до продакшена.',
      },
      {
        type: 'selfcheck',
        items: [
          'Что проверяет App Store Review?',
        ],
      },
    ],
    sampleCode: '// eas.json, signing — в CI, секреты не в Git',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: Store чеклист',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-store') },
        { name: 'server.js', content: SRV },
        {
          name: 'index.html',
          content:
            '<!doctype html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Store</title>\n<link rel="stylesheet" href="./style.css" /></head>\n<body><main><ol id="o"></ol></main><script src="./script.js"></script></body></html>',
        },
        { name: 'style.css', content: 'body{font-family:system-ui,sans-serif;padding:1.5rem}' },
        {
          name: 'script.js',
          content:
            '["Иконки","Приватность","Тестовая сборка"].forEach(function(s,i){\n' +
            "  var li=document.createElement('li');li.textContent=(i+1)+'. '+s;document.getElementById('o').appendChild(li);\n" +
            '});\n',
        },
      ],
    },
  },
  {
    id: 'mobile-08-mini',
    courseId: 'mobile',
    title: 'Мини-проект: мобильный интерфейс',
    blocks: [
      { type: 'chapter', text: 'Глава 8. Профиль' },
      {
        type: 'p',
        text: 'Экран профиля: аватар, имя, нижняя панель из трёх подписей. Запуск: npm install, npm start в WebContainer — превью на порту 3000.',
      },
      {
        type: 'protip',
        text: 'Pro Tip: сравните с макетом в Figma для отступов.',
      },
      {
        type: 'selfcheck',
        items: [
          'Какие метрики улучшите перед портфолио?',
        ],
      },
    ],
    sampleCode: '// View + Image + row Pressable',
    sampleLanguage: 'javascript',
    practice: {
      projectName: 'Mobile: мини-профиль',
      entryFileName: 'index.html',
      files: [
        { name: 'package.json', content: PKG('rn-web-profile') },
        { name: 'server.js', content: SRV },
        { name: 'index.html', content: HTML_SHELL.replace('<title>RN Web</title>', '<title>Profile</title>') },
        { name: 'style.css', content: 'html,body,#root{height:100%;margin:0}' },
        {
          name: 'app.js',
          content: [
            'import React from "https://esm.sh/react@18.2.0";',
            'import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";',
            'import { View, Text, Image, Pressable } from "https://esm.sh/react-native-web@0.19.12?deps=react@18.2.0,react-dom@18.2.0";',
            'var avatar = "data:image/svg+xml," + encodeURIComponent(\'<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><circle cx="48" cy="48" r="48" fill="#334155"/><text x="48" y="54" text-anchor="middle" fill="#f8fafc" font-size="14">YOU</text></svg>\');',
            'function App() {',
            '  return React.createElement(',
            '    View,',
            '    { style: { flex: 1, backgroundColor: "#020617" } },',
            '    React.createElement(',
            '      View,',
            '      { style: { flex: 1, alignItems: "center", paddingTop: 40 } },',
            '      React.createElement(Image, { source: { uri: avatar }, style: { width: 96, height: 96, borderRadius: 48, marginBottom: 12 } }),',
            '      React.createElement(Text, { style: { color: "#f8fafc", fontSize: 22, fontWeight: "700" } }, "Пользователь"),',
            '      React.createElement(Text, { style: { color: "#94a3b8", marginTop: 4 } }, "@mobile_demo")',
            '    ),',
            '    React.createElement(',
            '      View,',
            '      {',
            '        style: {',
            '          flexDirection: "row",',
            '          justifyContent: "space-around",',
            '          paddingVertical: 16,',
            '          borderTopWidth: 1,',
            '          borderTopColor: "#1e293b",',
            '        },',
            '      },',
            '      ["Главная", "Поиск", "Профиль"].map(function (label) {',
            '        return React.createElement(',
            '          Pressable,',
            '          { key: label },',
            '          React.createElement(Text, { style: { color: "#38bdf8" } }, label)',
            '        );',
            '      })',
            '    )',
            '  );',
            '}',
            'createRoot(document.getElementById("root")).render(React.createElement(App));',
          ].join('\n'),
        },
      ],
    },
  },
]
