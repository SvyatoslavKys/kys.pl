# KYS Studio

Учебный full-stack проект на Next.js: коммерческий сайт для продажи сайтов малому
бизнесу, форма заявки, D1-база и защищённая админка.

Production: <https://kys-pl.svyat-first-ai.workers.dev>

## Что уже работает

- адаптивная главная страница на польском языке;
- услуги, процесс работы и демонстрационные проекты;
- форма заявки с серверной валидацией и honeypot-полем;
- хранение заявок и portfolio в Cloudflare D1;
- вход в `/admin` через подписанную `HttpOnly` cookie;
- просмотр и смена статуса заявок;
- создание, редактирование и публикация проектов;
- локальный Next.js dev-сервер и Cloudflare `workerd` preview;
- production-деплой через Wrangler.

## Быстрый локальный запуск

Нужен Node.js `20.9+`. В проекте использовался Node.js `22`.

```bash
npm install
cp .dev.vars.example .dev.vars
npm run cf-typegen
npm run db:migrate:local
npm run dev
```

После запуска:

- сайт: <http://localhost:3000>;
- админка: <http://localhost:3000/admin>;
- локальный пароль находится только в `.dev.vars`.

Файл `.dev.vars` намеренно исключён из Git. Не записывай реальные секреты в
`wrangler.jsonc`, исходный код или README.

## Главные команды

| Команда | Что делает |
| --- | --- |
| `npm run dev` | Запускает удобный Next.js dev-сервер |
| `npm run lint` | Проверяет код ESLint-ом |
| `npm run build` | Проверяет TypeScript и production-сборку Next.js |
| `npm run preview` | Собирает и запускает проект в локальном Cloudflare `workerd` |
| `npm run cf-typegen` | Обновляет типы Cloudflare bindings |
| `npm run db:migrate:local` | Применяет SQL-миграции к локальной D1 |
| `npm run db:migrate:remote` | Применяет миграции к production D1 |
| `npm run deploy` | Собирает и публикует Worker |

## Структура

```text
src/
├── app/
│   ├── api/inquiries/route.ts       # POST endpoint формы
│   ├── admin/                       # login и закрытые страницы
│   ├── globals.css                  # глобальные цвета и анимации
│   ├── layout.tsx                   # общий HTML и SEO metadata
│   └── page.tsx                     # главная страница
├── components/marketing/            # небольшие части публичной страницы
├── lib/
│   ├── auth/session.ts              # cookie, JWT и проверка админа
│   ├── data/                        # SQL-запросы к D1
│   ├── cloudflare.ts                # доступ к env.DB
│   └── validation.ts                # недоверенные данные → проверенные данные
└── types/                           # дополнительные Cloudflare-типы

migrations/0001_initial.sql          # версия структуры базы
wrangler.jsonc                       # Worker и D1 binding
open-next.config.ts                  # адаптер Next.js → Cloudflare Worker
```

Подробный разбор для новичка: [docs/LEARNING_GUIDE_RU.md](docs/LEARNING_GUIDE_RU.md).

## Важные ограничения первой версии

- `hello@kys.pl` пока является предполагаемым адресом — его нужно подтвердить или
  заменить.
- Админка рассчитана на одного владельца. Для команды и нескольких ролей нужен
  полноценный auth-провайдер или Cloudflare Access.
- Форма сохраняет заявки, но пока не отправляет e-mail-уведомления.
- Перед активной рекламой стоит добавить Cloudflare Turnstile/rate limiting и
  страницу политики приватности.
- Кастомный домен ещё не подключён, чтобы случайно не изменить существующий DNS.

## Официальная документация

- [Next.js: установка](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js: App Router](https://nextjs.org/docs/app/getting-started)
- [Cloudflare: Next.js на Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- [Cloudflare D1: getting started](https://developers.cloudflare.com/d1/get-started/)
- [OpenNext: Cloudflare bindings](https://opennext.js.org/cloudflare/bindings)
