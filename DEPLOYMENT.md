# HTML Editor Pro — полная инструкция по публикации в интернет

Документ описывает развёртывание **production-среды**, в которой для сторонних пользователей работают **все** функции сайта: регистрация, вход, облачные проекты, AI Studio, обратная связь, гостевой режим, статический и серверный предпросмотр (WebContainer), модуль «Академия».

---

## 1. Архитектура (что куда ставится)

| Компонент | Где размещается | За что отвечает |
|-----------|-----------------|-----------------|
| **Клиент (SPA)** | [Vercel](https://vercel.com) | Интерфейс: редактор, превью, маршруты, IndexedDB |
| **API-сервер** | [Render](https://render.com) | `server/index.mjs`: AI (`/api/ai/chat`), почта (`/api/contact`), health |
| **БД и Auth** | [Supabase](https://supabase.com) | Пользователи, таблица `user_editor_projects`, RLS |
| **Код** | [GitHub](https://github.com) | Репозиторий для автодеплоя Vercel и Render |

```
Пользователь → https://ваш-сайт.vercel.app
                    ├─→ Supabase (Auth + Postgres)
                    └─→ https://ваш-api.onrender.com/api/...
```

**Важно:** в production нет прокси Vite. Переменная `VITE_AI_API_URL` **обязательна** на Vercel, иначе AI и форма обратной связи обращаются к несуществующему `/api` на домене Vercel.

---

## 2. Что должно быть готово до старта

- Аккаунты: **GitHub**, **Supabase**, **Vercel**, **Render**
- На ПК: **Node.js LTS** (20.x или 22.x), **Git**
- Ключ **хотя бы одного** AI-провайдера (Groq, Gemini, DeepSeek или OpenAI)
- Аккаунт **EmailJS** (для формы обратной связи)
- Локально успешные команды:
  ```bash
  npm install
  npm run build
  npm run lint
  ```

---

## 3. Локальная подготовка (проверка перед интернетом)

### 3.1. Файлы окружения

**Корневой `.env`** (для Vite / сборки клиента):

```env
VITE_SUPABASE_URL=https://ВАШ_ПРОЕКТ.supabase.co
VITE_SUPABASE_ANON_KEY=ваш_publishable_или_anon_ключ
VITE_AI_API_URL=http://localhost:8787
```

**`server/.env`** (секреты только для API, не попадают в бандл браузера):

```env
# Минимум один ключ AI:
GROQ_API_KEY=...
# или GEMINI_API_KEY= / DEEPSEEK_API_KEY= / OPENAI_API_KEY=

AI_DEFAULT_MODEL=llama-3.3-70b-versatile
AI_DEFAULT_TEMPERATURE=0.2
AI_RATE_LIMIT_PER_MINUTE=10
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# EmailJS (все четыре):
EMAILJS_SERVICE_ID=...
EMAILJS_TEMPLATE_ID=...
EMAILJS_PUBLIC_KEY=...
EMAILJS_PRIVATE_KEY=...
```

Шаблон: `.env.example`.

### 3.2. Локальный запуск

Терминал 1:
```bash
npm run dev:api
```

Терминал 2:
```bash
npm run dev
```

### 3.3. Локальный чеклист

| Проверка | URL / действие | Если не работает |
|----------|----------------|------------------|
| API жив | http://localhost:8787/api/health | Нет ключей / ошибка в `server/.env` |
| Сайт | http://localhost:5173 | Ошибка сборки / зависимости |
| Гостевой редактор | /editor/guest | — |
| Static preview | правка HTML/CSS | `preview.ts` |
| Регистрация | /register | Supabase / SQL схема |
| Вход | /login | Supabase Auth |
| Панель проектов | /dashboard | Таблица + RLS |
| AI Studio | запрос в чат | `dev:api` + ключ AI |
| Обратная связь | модальное окно | EmailJS в `server/.env` |
| Server preview | WebContainer | COOP/COEP в dev (vite.config) |

---

## 4. Supabase (облако, регистрация, проекты)

### 4.1. Создание проекта

1. [supabase.com](https://supabase.com) → **New project**
2. Сохраните пароль БД, выберите регион (ближе к пользователям)

### 4.2. SQL-схема (обязательно)

1. **SQL Editor** → New query
2. Вставьте содержимое файла `supabase/schema.sql`
3. **Run**

Создаётся таблица `user_editor_projects` и политики RLS (доступ только к своим проектам).

**Проверка:** Table Editor → есть `user_editor_projects`.

### 4.3. Ключи для клиента

**Project Settings → API:**

| Переменная в Vercel | Откуда |
|---------------------|--------|
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_ANON_KEY` | anon / publishable key (не service_role!) |

### 4.4. Authentication (для регистрации других пользователей)

**Authentication → Providers → Email:** включён.

**Authentication → URL Configuration** (после появления URL Vercel):

| Поле | Значение |
|------|----------|
| Site URL | `https://ваш-проект.vercel.app` |
| Redirect URLs | `https://ваш-проект.vercel.app/**` |
| | `http://localhost:5173/**` (для разработки) |

**Зачем:** без Redirect URL вход/регистрация после подтверждения email завершатся ошибкой redirect.

**Подтверждение email:**

- **Authentication → Providers → Email → Confirm email**
  - Для учебной демонстрации можно **отключить**, чтобы пользователи сразу входили после регистрации
  - Для «как в проде» — оставить включённым и настроить **SMTP** (Project Settings → Auth → SMTP) или встроенную почту Supabase в лимитах free tier

**Проверка:** зарегистрировать тестовый email → войти → открыть `/dashboard` → создать проект.

### 4.5. RLS (уже в schema.sql)

Пользователь видит и меняет только строки с `user_id = auth.uid()`. Отдельно настраивать не нужно, если SQL выполнен полностью.

---

## 5. GitHub (исходный код)

```bash
cd путь/к/html-editor-pro
git init
git add .
git status   # убедитесь: НЕТ .env и server/.env
git commit -m "HTML Editor Pro production"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/html-editor-pro.git
git push -u origin main
```

**Никогда не коммитьте:** `.env`, `server/.env` — там ключи AI и EmailJS.

---

## 6. Render — API для AI и почты

### 6.1. Создание сервиса

1. [render.com](https://render.com) → **New +** → **Web Service**
2. Подключить репозиторий `html-editor-pro`
3. Параметры:

| Поле | Значение |
|------|----------|
| Name | `html-editor-pro-api` |
| Environment | Node |
| Build Command | `npm install` |
| Start Command | `node server/index.mjs` |
| Plan | Free |

`PORT` задаёт Render автоматически — вручную не обязательно.

### 6.2. Environment Variables (скопировать из `server/.env`)

| Переменная | Назначение |
|------------|------------|
| `GROQ_API_KEY` | или другой провайдер (см. `pickProvider` в `server/index.mjs`) |
| `GEMINI_API_KEY` | |
| `DEEPSEEK_API_KEY` | |
| `OPENAI_API_KEY` | |
| `AI_DEFAULT_MODEL` | например `llama-3.3-70b-versatile` (Groq) или `gemini-2.5-flash` |
| `AI_DEFAULT_TEMPERATURE` | `0.2` |
| `AI_RATE_LIMIT_PER_MINUTE` | `10` (защита от злоупотреблений) |
| `EMAILJS_SERVICE_ID` | |
| `EMAILJS_TEMPLATE_ID` | |
| `EMAILJS_PUBLIC_KEY` | |
| `EMAILJS_PRIVATE_KEY` | |
| `ALLOWED_ORIGINS` | см. ниже |

**`ALLOWED_ORIGINS`** — критично для работы AI и почты из браузера:

```
https://ваш-проект.vercel.app,http://localhost:5173
```

Без точного URL Vercel браузер заблокирует запросы (CORS).

### 6.3. EmailJS (серверная отправка)

В кабинете [EmailJS](https://www.emailjs.com/):

1. **Account → Security** → включить **Allow server-side requests**
2. Шаблон письма: поля `from_email`, `subject`, `message`, `user_status` (как в `server/index.mjs`)

### 6.4. Проверка API

После деплоя (статус **Live**):

```
https://ваш-api.onrender.com/api/health
```

Ожидается JSON: `"ok": true`.

**Free tier:** после простоя первый запрос может идти 30–60 секунд (cold start).

---

## 7. Vercel — сайт для пользователей

### 7.1. Импорт проекта

1. [vercel.com](https://vercel.com) → **Add New → Project**
2. Import репозитория с GitHub
3. Framework: **Vite** (обычно определяется автоматически)

| Поле | Значение |
|------|----------|
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Файл `vercel.json` в репозитории задаёт заголовки **COOP/COEP** — не удаляйте его (нужны для WebContainer).

### 7.2. Environment Variables (обязательно ДО или при первом Deploy)

| Имя | Пример | Зачем |
|-----|--------|-------|
| `VITE_SUPABASE_URL` | `https://xxx.supabase.co` | Auth + облачные проекты |
| `VITE_SUPABASE_ANON_KEY` | `eyJ...` / `sb_publishable_...` | то же |
| `VITE_AI_API_URL` | `https://ваш-api.onrender.com` | **Без** `/api` в конце |

Не задавайте `VITE_AI_MOCK=true` в production — AI будет заглушкой.

**Важно:** переменные `VITE_*` встраиваются при сборке. После изменения → **Deployments → Redeploy**.

### 7.3. Deploy

Дождитесь успешного деплоя. URL вида: `https://html-editor-pro-xxx.vercel.app`.

---

## 8. Связка сервисов (после двух URL)

Выполните **все три пункта**:

1. **Render** → `ALLOWED_ORIGINS` += URL Vercel → Save (перезапуск)
2. **Supabase** → Auth → Site URL и Redirect URLs = URL Vercel
3. **Vercel** → Redeploy (если меняли `VITE_*`)

---

## 9. Полная проверка для реальных пользователей

Пройдите чеклист **в режиме инкогнито** (чистый браузер) на **production URL**.

### 9.1. Без входа (гость)

| № | Действие | Ожидание |
|---|----------|----------|
| 1 | Открыть `/` | Редирект на `/editor/guest` |
| 2 | Создать файл, изменить код | Редактор Monaco |
| 3 | Static preview | Отображается вёрстка |
| 4 | F5 (перезагрузка) | Проект восстановлен (IndexedDB) |
| 5 | Академия → урок → «в редактор» | Импорт через sessionStorage |
| 6 | Экспорт ZIP | Скачивается архив |

### 9.2. Регистрация и облако

| № | Действие | Ожидание |
|---|----------|----------|
| 7 | `/register` → новый email | Успех или письмо подтверждения |
| 8 | `/login` | Вход |
| 9 | `/dashboard` | Список проектов |
| 10 | Создать проект | Появляется карточка |
| 11 | Открыть проект, изменить, сохранить в облако | Синхронизация Supabase |
| 12 | Выйти, войти снова | Проект на месте |
| 13 | Удалить проект | Исчезает из списка |

### 9.3. AI и коммуникация

| № | Действие | Ожидание |
|---|----------|----------|
| 14 | AI Studio → отправить сообщение | Ответ модели (подождать cold start Render) |
| 15 | Вставить ответ в файл | Кнопка вставки |
| 16 | Обратная связь → отправить | Успех (EmailJS) |

В DevTools → Network запросы AI должны идти на **onrender.com**, не на vercel.app.

### 9.4. Серверный предпросмотр (WebContainer)

| № | Действие | Ожидание |
|---|----------|----------|
| 17 | Проект с `server.js` / `package.json` | — |
| 18 | Preview → Server → Start | Логи в Terminal, URL превью |
| 19 | Stop | Процесс остановлен |

**Если не стартует:** отключить VPN; проверить HTTPS; открыть подсказку изоляции (COOP/COEP).

### 9.5. Диагностика

| № | Действие | Ожидание |
|---|----------|----------|
| 20 | Ошибка в JS-файле | Problems показывает ошибку |
| 21 | `console.log` в превью | Сообщение в Terminal |

---

## 10. Соответствие функций и настроек

| Функция | Где настраивается |
|---------|-------------------|
| Регистрация / вход | Supabase Auth + `VITE_SUPABASE_*` + Redirect URLs |
| Облачные проекты | `schema.sql` + RLS + `VITE_SUPABASE_*` |
| Гостевой режим + автосохранение | Только клиент (IndexedDB), Vercel |
| AI Studio | Render (ключи AI) + `VITE_AI_API_URL` + `ALLOWED_ORIGINS` |
| Обратная связь | Render (EMAILJS_*) + server-side в EmailJS |
| Static preview | Только клиент |
| Server preview (WebContainer) | Vercel + `vercel.json` + HTTPS |
| Академия | Статический контент в `src/data/` |
| Справка | `HelpModal` |

---

## 11. Типичные ошибки и решения

| Симптом | Причина | Решение |
|---------|---------|---------|
| «Облако не настроено» | Нет `VITE_SUPABASE_*` в сборке Vercel | Добавить переменные → Redeploy |
| Invalid redirect при входе | Нет URL в Supabase Redirect | Добавить `https://....vercel.app/**` |
| AI: сеть / CORS | Неверный `ALLOWED_ORIGINS` | Добавить точный URL Vercel на Render |
| AI: 404 | Нет `VITE_AI_API_URL` | Указать `https://....onrender.com` |
| AI: 503 | Нет ключей AI на Render | Задать `GROQ_API_KEY` и т.д. |
| Почта: не настроена | Нет EMAILJS на Render | Все 4 переменные + server-side в EmailJS |
| WebContainer blocked | VPN / нет заголовков | `vercel.json`, HTTPS, без VPN |
| Долгий первый AI | Render Free sleep | Подождать, повторить запрос |
| Проект не сохраняется в облако | Не выполнен SQL | `supabase/schema.sql` |

---

## 12. Безопасность (обязательно для публичного сайта)

1. **Не публикуйте** `service_role` ключ Supabase в клиенте — только `anon` / publishable.
2. Ключи AI и EmailJS — **только** на Render (`server/.env` не в Git).
3. Ограничьте `AI_RATE_LIMIT_PER_MINUTE` на Render.
4. В Supabase включите **утечки паролей** (Auth settings) по желанию.
5. Если ключи попали в Git — **сразу перевыпустите** в кабинетах провайдеров.

---

## 13. Обновление сайта после изменений кода

1. Локально: `npm run build` и `npm run lint`
2. `git add` → `git commit` → `git push`
3. Vercel и Render пересоберут автоматически (1–5 мин)
4. При смене только `VITE_*` на Vercel — **Redeploy** вручную

---

## 14. Краткий порядок «с нуля до продакшена»

1. Локально: `.env` + `server/.env`, `npm run dev:full`, пройти чеклист §3  
2. Supabase: проект + `schema.sql` + ключи API  
3. GitHub: push без секретов  
4. Render: Web Service + все env + `/api/health`  
5. Vercel: Import + `VITE_*` + Deploy  
6. Supabase Redirect + Render `ALLOWED_ORIGINS` + Vercel Redeploy  
7. Полный чеклист §9 в инкогнито  

---

## 15. Контакты для защиты диплома

В пояснительной записке укажите:

- URL сайта: `https://....vercel.app`
- URL API: `https://....onrender.com`
- Облако: Supabase (PostgreSQL + Auth)
- Стек: React 19, Vite, Express, WebContainer, Supabase

---

*Документ соответствует структуре проекта HTML Editor Pro. При изменении маршрутов или переменных окружения обновите этот файл.*
