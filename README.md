# Нотатки — Лабораторна робота №4 (React + json-server)

Застосунок для особистих нотаток: додавання, редагування, видалення, закріплення, пошук. Дані зберігаються на сервері `json-server` (файл `db.json`).

## Запуск

```bash
npm install
npm run dev      # API на :3001 і застосунок на :3000 разом
```

Або у двох терміналах:

```bash
npm run api      # json-server, http://localhost:3001/notes
npm start        # застосунок, http://localhost:3000
```

Без запущеного API застосунок покаже повідомлення про недоступний сервер.

## CRUD (axios, `src/api/notesApi.js`)

| Дія | Запит | Де викликається |
| --- | --- | --- |
| Читання списку | `GET /notes` | `useEffect` в `App` |
| Створення | `POST /notes` | форма «Нова нотатка» |
| Редагування | `PUT /notes/:id` | кнопка «Редагувати» |
| Закріплення | `PATCH /notes/:id` | кнопка «Закріпити» |
| Видалення | `DELETE /notes/:id` | кнопка «Видалити» |

Стан оновлюється після відповіді сервера, тому id нових нотаток призначає `json-server`.

## Структура

- `src/App.js` — state (`notes`, `query`, `editingId`, `loading`, `error`), обробники, `useEffect` для завантаження, `useMemo` для пошуку й сортування.
- `src/components/NoteForm.js` — контрольована форма (додавання й редагування), валідація заголовка, `preventDefault`.
- `src/components/NoteList.js` — список із `map()` та `key={note.id}`.
- `src/components/NoteItem.js` — одна нотатка: перегляд або редагування.
- `src/api/notesApi.js` — усі HTTP-запити.
- `db.json` — «база даних» json-server.

## Відповідність критеріям

| Критерій | Де в коді |
| --- | --- |
| Функціональні компоненти | усі компоненти — функції |
| State і props | state в `App`, дані й функції (`onSave`, `onDelete`…) передаються через props |
| Взаємодія з UI | форма, редагування, закріплення, видалення, пошук |
| API / async | `notesApi.js`, `async/await`, `try/catch`, індикатор завантаження, повідомлення про помилки |

## Трекінг сутностей

Кожна нотатка має `pinned` (закріплена), `createdAt` і `updatedAt`. Закріплені нотатки йдуть зверху, у шапці виводиться лічильник.

## Деплой на Render.com

Потрібні два сервіси з одного GitHub-репозиторію.

**1. API (json-server)**: New → Web Service → Runtime **Node**.

- Build Command: `npm install`
- Start Command: `npx json-server@0.17.4 --host 0.0.0.0 --port $PORT --watch db.json`

Після деплою відкрийте `https://<api>.onrender.com/notes`, там має бути JSON. На безкоштовному тарифі файл `db.json` скидається до початкового стану після перезапуску сервісу.

**2. Застосунок**: New → Web Service → **Docker** (використовується `Dockerfile`).

Перед деплоєм впишіть адресу API у `.env.production`:

```
REACT_APP_API_URL=https://<api>.onrender.com
```

Закомітьте й запуште зміни, Render збере образ із цим значенням.
