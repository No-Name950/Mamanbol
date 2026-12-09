# MamanBol — бэкенд (Flask + PostgreSQL)

Нақты база деректермен (тіркелу, нәтижелер, таңдаулылар) жұмыс істейтін API.

## 1. PostgreSQL базасын құру (pgAdmin)

1. pgAdmin ашып, жаңа база жасаңыз: **`mamanbol`**.
2. Сол базада **Query Tool** ашып, `schema.sql` файлын орындаңыз (кестелер құрылады).

## 2. Бэкендті баптау

```bash
cd backend
python -m venv venv
# Windows:  venv\Scripts\activate
# macOS/Linux:  source venv/bin/activate
pip install -r requirements.txt

cp .env.example .env          # Windows: copy .env.example .env
# .env ішіне өз Postgres құпиясөзіңді және SECRET_KEY жазыңыз
```

## 3. Іске қосу

```bash
python app.py
# -> http://localhost:5000
```

Тексеру: браузерде `http://localhost:5000/api/health` → `{"ok": true}`.

## 4. Фронтендті қосу

`js/config.js` ішінде мекенжайды көрсетіңіз:

```js
window.MAMAN_API = "http://localhost:5000";
```

Енді тіркелу, тест нәтижелері және таңдаулылар нақты **PostgreSQL**
базасына жазылады (pgAdmin-де `users`, `results`, `favorites` кестелерінен
көруге болады).

> Бос қалса (`""`) — сайт офлайн режимде, localStorage-та жұмыс істейді.

## Postgres-сіз жергілікті тест (қаласаңыз)

```bash
DB_ENGINE=sqlite SQLITE_PATH=mamanbol.db SECRET_KEY=test python app.py
```

## Эндпоинттер

| Метод | Жол | Сипаты |
|------|-----|--------|
| POST | `/api/register` | тіркелу → `{token, user}` |
| POST | `/api/login` | кіру → `{token, user}` |
| GET  | `/api/me` | ағымдағы қолданушы (Bearer token) |
| GET/POST | `/api/results` | нәтижелерді оқу/сақтау |
| GET/POST | `/api/favorites` | таңдаулыларды оқу/ауыстыру |
| GET  | `/api/health` | сервер тірі ме |

Құпиясөз **pbkdf2 (werkzeug)** арқылы хештеледі, токен **itsdangerous**
арқылы қол қойылады. Құпиясөздер ашық сақталмайды.

## Хостинг туралы

GitHub Pages тек статиканы (фронтенд) отдейды — **Flash бэкенд онда
жұмыс істемейді**. Бэкендті жергілікті (localhost) немесе тегін хостингте
(Render, Railway, PythonAnywhere, т.б.) іске қосыңыз, сосын сол мекенжайды
`js/config.js`-ке жазыңыз.
