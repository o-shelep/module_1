# 🛒 RecoShop — Інтелектуальна система рекомендацій товарів

Персоналізована рекомендаційна система інтернет-магазину на основі **User-based Collaborative Filtering** та **KNN**.

---

## Технічний стек

| Рівень     | Технологія                          |
|------------|-------------------------------------|
| Бекенд     | Node.js + Express.js                |
| База даних | MySQL (mysql2)                      |
| Фронтенд   | React 18 + React Router v6          |
| Графіки    | Recharts                            |
| HTTP       | Axios                               |

---

## Реалізовані функції

### Алгоритм рекомендацій
- **User-based Collaborative Filtering** — пошук K найближчих користувачів (KNN)
- **Косинусна схожість** для порівняння векторів оцінок
- **Precision@N** (leave-one-out cross-validation) для оцінки точності моделі

### Управління даними
- CRUD для користувачів, товарів, покупок
- Завантаження демо-даних (10 користувачів, 20 товарів, 50 покупок)
- **Експорт у JSON та CSV** — зберігається на сервері у `backend/exports/`

### Валідація введення
- Перевірка обов'язкових полів з inline-повідомленнями
- Real-time валідація при введенні (email, ціна, довжина рядків)
- Підказки (field-hints) під полями форм
- Зрозумілі повідомлення про помилки для кінцевого користувача

### Логування
- Всі HTTP-запити логуються у файл **`backend/logs/app.log`**
- Логуються дії: створення/видалення записів, помилки, запуск сервера
- Формат запису: `[ISO-дата] [РІВЕНЬ  ] повідомлення`

### Налаштування у зовнішніх файлах

| Файл | Призначення |
|------|-------------|
| `backend/config.json` | Версія, порт, параметри алгоритму, шляхи до логів та експорту |
| `backend/.env` | Підключення до MySQL (хост, користувач, пароль, БД) |
| `frontend/src/config.json` | Версія, кольори UI, таймаут API, правила валідації |
| `frontend/.env` | `HOST=localhost` для dev-сервера |

### Графіки (сторінка «Звіт»)
- Лінійний графік Precision@N з перемикачем K
- Стовпчаста діаграма розподілу покупок за категоріями
- Горизонтальна діаграма активності користувачів (топ-10)

---

## Структура проєкту

```
recommendation-system/
├── README.md
├── backend/
│   ├── config.json            ← налаштування програми (версія, шляхи, алгоритм)
│   ├── .env                   ← змінні середовища (підключення до БД)
│   ├── .env.example           ← шаблон для .env
│   ├── logs/                  ← файли логів (створюється автоматично)
│   │   └── app.log
│   ├── exports/               ← збережені файли експорту (JSON/CSV)
│   └── src/
│       ├── app.js             ← Express-сервер, всі API-ендпоінти, валідація
│       ├── db.js              ← пул підключень MySQL
│       ├── logger.js          ← файловий логер (INFO/WARN/ERROR/REQUEST)
│       ├── collaborativeFilter.js  ← алгоритм CF + KNN + Precision@N
│       └── schema.sql         ← SQL-схема БД
└── frontend/
    ├── .env                   ← HOST=localhost
    └── src/
        ├── config.json        ← налаштування UI (кольори, версія, валідація)
        ├── setupProxy.js      ← проксі /api → localhost:5000
        ├── api/
        │   └── api.js         ← Axios-клієнт + exportData()
        └── pages/
            ├── HomePage.jsx           ← дашборд, статистика, швидкий старт
            ├── DataPage.jsx           ← CRUD + inline-валідація + CSV/JSON-експорт
            ├── RecommendationsPage.jsx ← рекомендації + збереження у JSON
            └── ReportPage.jsx         ← графіки + звіт + експорт
```

---

## Запуск

### 1. База даних (MySQL)
```sql
CREATE DATABASE recommendation_db CHARACTER SET utf8mb4;
SOURCE backend/src/schema.sql;
```

### 2. Бекенд
```bash
cd backend
npm install
npm run dev        # або: npm start
# Сервер: http://localhost:5000
# Логи:   backend/logs/app.log
```

### 3. Фронтенд
```bash
cd frontend
npm install
npm start
# Додаток: http://localhost:3000
```

---

## API ендпоінти

| Метод          | URL                             | Опис                        |
|----------------|---------------------------------|-----------------------------|
| GET            | `/api/stats`                    | Загальна статистика         |
| GET/POST/DELETE| `/api/users[/:id]`              | Користувачі                 |
| GET/POST/DELETE| `/api/products[/:id]`           | Товари                      |
| GET/POST/DELETE| `/api/purchases[/:id]`          | Покупки                     |
| GET            | `/api/recommendations/:userId`  | Рекомендації для користувача|
| GET            | `/api/accuracy?k=5`             | Точність моделі (Precision@N)|
| GET            | `/api/export?format=json\|csv`  | Експорт даних у файл        |
| POST           | `/api/seed`                     | Завантажити демо-дані       |
