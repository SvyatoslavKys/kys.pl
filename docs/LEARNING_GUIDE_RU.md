# Учебный разбор KYS Studio

Этот документ объясняет проект в том порядке, в котором его полезно изучать.
Тебе не нужно понять всё сразу. Сначала научись запускать и менять страницу,
затем проследи путь одной заявки, и только потом разбирай авторизацию и деплой.

## 1. Что мы вообще строим

Next.js здесь выполняет сразу две роли:

1. **Frontend** создаёт HTML, стили и интерактивную форму.
2. **Backend** принимает форму, проверяет данные, обращается к базе и защищает
   админку.

Отдельный Express/Nest-сервер для первой версии не нужен. После деплоя серверная
часть Next.js работает внутри Cloudflare Worker.

```text
Браузер посетителя
       │ POST /api/inquiries
       ▼
Next.js Route Handler
       │ проверенные значения
       ▼
Cloudflare binding env.DB
       │ подготовленный SQL
       ▼
Cloudflare D1
       │ SELECT
       ▼
Закрытая страница /admin/inquiries
```

## 2. Как создать такой проект из пустой папки

### 2.1 Проверить Node.js

```bash
node --version
npm --version
```

Для установленного Next.js нужен Node.js не ниже `20.9`. Мы используем ветку
Node.js 22.

### 2.2 Создать Next.js

В пустой папке:

```bash
npx create-next-app@latest . \
  --typescript \
  --eslint \
  --tailwind \
  --app \
  --src-dir \
  --import-alias '@/*' \
  --use-npm \
  --yes
```

Что означают флаги:

- `--typescript` — проверка типов до запуска;
- `--eslint` — поиск частых ошибок и проблем Next.js;
- `--tailwind` — utility-классы для вёрстки;
- `--app` — современный App Router;
- `--src-dir` — исходники лежат отдельно в `src`;
- `--import-alias '@/*'` — вместо длинных `../../..` можно писать `@/lib/...`;
- `--use-npm` — создаётся `package-lock.json` для npm;
- `--yes` — не задавать интерактивные вопросы.

### 2.3 Что делает `npm install`

Команда читает два файла:

- `package.json` говорит, какие пакеты нужны;
- `package-lock.json` фиксирует точные версии всего дерева зависимостей.

Затем npm создаёт `node_modules`. Эту папку не добавляют в Git: другой разработчик
восстановит её командой `npm install` или `npm ci`.

В `dependencies` лежит код, необходимый приложению:

- `next`, `react`, `react-dom` — само приложение;
- `@opennextjs/cloudflare` — превращает сборку Next.js в Worker;
- `jose` — подписывает и проверяет сессионную cookie.

В `devDependencies` лежат инструменты разработки:

- TypeScript и типы;
- ESLint;
- Tailwind/PostCSS;
- Wrangler.

Для установки Cloudflare-слоя вручную использовались команды:

```bash
npm install @opennextjs/cloudflare@latest
npm install jose@latest
npm install --save-dev wrangler@latest
```

## 3. Первые файлы Next.js

### `src/app/layout.tsx`

Корневой layout оборачивает все маршруты. В нём обязательно присутствуют
`<html>` и `<body>`. Здесь также задаются язык документа и общие SEO metadata.

### `src/app/page.tsx`

Файл `page.tsx` внутри `app` становится страницей. Поэтому:

```text
src/app/page.tsx                 → /
src/app/admin/page.tsx           → /admin
src/app/admin/login/page.tsx     → /admin/login
```

Папки в круглых скобках, например `(dashboard)`, помогают организовать код, но
не появляются в URL.

### Server и Client Components

Компоненты App Router по умолчанию серверные. Они могут читать базу и секреты,
а их код не отправляется целиком в браузер.

`ContactForm` использует состояние и обработчик `onSubmit`, поэтому в начале
файла стоит:

```tsx
"use client";
```

Правило: делай компонент клиентским только тогда, когда ему нужны события,
state, effects или browser API.

## 4. Как устроен frontend

Главная страница собирается из компонентов в `src/components/marketing`:

- `SiteHeader` — навигация;
- `PortfolioSection` — читает опубликованные проекты;
- `ContactForm` — собирает данные посетителя;
- `SiteFooter` — нижняя часть.

Повторяющиеся тексты услуг и этапов вынесены в `src/lib/site-content.ts`. Это
обычные массивы JavaScript. Когда данные должны редактироваться через админку,
они хранятся уже не в файле, а в D1.

Tailwind отвечает за большинство стилей прямо в `className`. В
`src/app/globals.css` остаются только общие переменные, анимации и правила,
которые неудобно повторять utility-классами.

## 5. Что такое backend в этом проекте

Backend — это код, которому браузер не должен доверять и который работает с
закрытыми ресурсами.

Публичная форма находится в браузере, поэтому любой человек может подменить её
HTML и отправить другие значения. Атрибуты `required` и `maxLength` улучшают UX,
но не являются защитой. Настоящая проверка повторяется на сервере в
`src/lib/validation.ts`.

`src/app/api/inquiries/route.ts` экспортирует функцию `POST`. Это Route Handler:

1. читает JSON из запроса;
2. отбрасывает bot-honeypot;
3. проверяет длины, e-mail и допустимые значения;
4. создаёт UUID;
5. вызывает `createInquiry`;
6. возвращает JSON и правильный HTTP status.

Полезные статусы:

- `201` — запись создана;
- `400` — JSON сломан;
- `422` — JSON читается, но данные формы неправильные;
- `500` — сервер или база не смогли выполнить операцию.

## 6. D1, SQL и binding

D1 — серверная SQL-база Cloudflare, совместимая с SQLite. База создана командой:

```bash
npx wrangler d1 create kys-pl-db --location=weur
```

Wrangler вернул `database_id`; он записан в `wrangler.jsonc`. Строка
`"binding": "DB"` означает, что Worker получает базу как `env.DB`.

У нас нет URL и пароля от базы в коде. Binding — выданная платформой способность
обращаться только к указанному ресурсу.

### Миграции

`migrations/0001_initial.sql` создаёт:

- `inquiries` — заявки клиентов;
- `portfolio_projects` — карточки portfolio;
- индексы для частых запросов;
- три демонстрационные записи.

Миграция — это версия структуры базы. Не редактируй уже применённую migration в
production. Для следующего изменения создай новый файл, например
`0002_add_project_url.sql`.

Применение:

```bash
npm run db:migrate:local
npm run db:migrate:remote
```

Сначала всегда проверяй новую миграцию локально.

### Почему используются `?` и `.bind()`

Плохо:

```ts
db.prepare(`SELECT * FROM inquiries WHERE email = '${email}'`)
```

Пользователь может изменить смысл SQL-строки. Правильно:

```ts
db.prepare("SELECT * FROM inquiries WHERE email = ?").bind(email)
```

Код и данные передаются базе отдельно. Это защищает от SQL injection.

## 7. Как работает админка

Первая версия рассчитана на одного владельца:

1. пароль хранится в Cloudflare Secret `ADMIN_PASSWORD`;
2. login Server Action сравнивает хэши значений;
3. после успеха `jose` создаёт подписанный token;
4. Next.js кладёт token в cookie;
5. cookie имеет `HttpOnly`, `Secure`, `SameSite=Lax` и срок 7 дней;
6. `requireAdmin()` проверяет подпись перед чтением и изменением закрытых данных.

Cookie подписана, но пароль в неё не попадает. `HttpOnly` запрещает JavaScript в
браузере читать token. `Secure` отправляет его только по HTTPS.

Проверка есть в layout для удобного редиректа, в Data Access Layer перед чтением
и внутри каждой Server Action перед изменением данных. Нельзя защищать backend
только тем, что кнопка скрыта на странице.

В production секреты создаются интерактивно:

```bash
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

Для `SESSION_SECRET` используй случайную строку минимум 32 символа, например
результат:

```bash
openssl rand -base64 36
```

## 8. Два режима локального запуска

### Обычная разработка

```bash
npm run dev
```

Это Next.js dev-сервер с быстрым обновлением. Для binding-ов вызван
`initOpenNextCloudflareForDev()` в `next.config.ts`.

### Проверка Cloudflare runtime

```bash
npm run preview
```

OpenNext сначала делает production build, затем запускает Wrangler/workerd.
Preview медленнее, но ближе к настоящему deployment. Проверяй его перед каждым
важным релизом.

## 9. Проверки перед деплоем

Минимальный набор:

```bash
npm run lint
npm run build
npm run preview
```

Ручной сценарий:

1. открыть главную на телефоне и компьютере;
2. отправить неправильную форму и увидеть понятную ошибку;
3. отправить правильную форму;
4. войти в `/admin`;
5. найти заявку и сменить статус;
6. изменить demo-проект;
7. открыть главную и проверить изменение;
8. выйти из админки и убедиться, что `/admin` снова закрыт.

## 10. Деплой

OpenNext читает `wrangler.jsonc`, собирает Worker и загружает assets:

```bash
npm run deploy
```

Текущий Worker:

```text
https://kys-pl.svyat-first-ai.workers.dev
```

Подключение `kys.pl` нужно делать отдельно после проверки существующих DNS-записей.
Это не часть обычного `deploy` и не должно выполняться вслепую.

## 11. Что попробовать изменить самому

Иди от простого к сложному:

1. Замени `KYS Studio`, e-mail и тексты в header/footer.
2. Измени цвета CSS variables в `globals.css`.
3. Добавь четвёртый этап в `steps`.
4. Войди в админку и добавь новую карточку portfolio.
5. Добавь поле `website_url` новой SQL-миграцией.
6. Проведи это поле через тип, SQL query, admin-форму и публичную карточку.
7. Добавь e-mail-уведомление после успешной записи заявки.

Шестой пункт — отличное full-stack упражнение: одна маленькая функция проходит
через базу, backend, TypeScript, админку и frontend.

## 12. Что добавить перед коммерческим запуском

В разумном порядке:

1. подтвердить бренд, e-mail, цены и тексты;
2. добавить реальные работы и изображения;
3. политика приватности и срок хранения заявок;
4. Cloudflare Turnstile или rate limiting;
5. e-mail-уведомления о новых заявках;
6. sitemap, Open Graph image и аналитика;
7. backup/export D1;
8. подключить custom domain;
9. для команды заменить общий пароль полноценной системой пользователей.

Не начинай с оплат, сложных ролей, media CMS и десятков таблиц. Сначала доведи до
идеального состояния короткий путь: клиент увидел предложение → оставил заявку →
ты получил её и ответил.
