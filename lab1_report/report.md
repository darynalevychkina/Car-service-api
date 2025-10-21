# Звіт з лабораторної роботи 1

## Тема роботи: Розроблення backend архітектури та основного функціоналу

Здобувач освіти: Левичкіна Дарина
Група: ІПЗ-42
GitHub репозиторій:

## Виконання роботи

### Налаштування проєкту

- Створено Git репозиторій
- Ініціалізовано Node.js проєкт
- Встановлено залежності: express, cors, dotenv, zod, prisma, @prisma/client
- Налаштовано структуру файлів і скрипти npm

### База даних

- Підключено хмарну PostgreSQL (Render) через `postgresql://car_service_6c03_user:8USrKy7GOvAqmgb0bOkGB4Yh2pv2d5qn@dpg-d3rs29uuk2gs738afds0-a.oregon-postgres.render.com/car_service_6c03`
- Створено Prisma схему (сутності: Client, Car, Mechanic, Service, Order, OrderService)
- Виконано міграцію `npx prisma migrate dev --name init`

### Backend архітектура

-- Express.js сервер (`src/app.js`, `src/server.js`)

- MVC-підхід: `controllers/`, `routes/`, `validators/`, `middlewares/`
- Впроваджено глобальний обробник помилок

### API endpoints

- `GET /api/health` — перевірка доступності
- Clients: `GET /api/clients`, `GET /api/clients/:id`, `POST /api/clients`, `PUT /api/clients/:id`, `DELETE /api/clients/:id`
- Services: `GET /api/services`, `GET /api/services/:id`, `POST /api/services`, `PUT /api/services/:id`, `DELETE /api/services/:id`
- Cars: `GET /api/cars`, `GET /api/cars/:id`, `POST /api/cars`, `PUT /api/cars/:id`, `DELETE /api/cars/:id`
- Mechanics: `GET /api/mechanics`, `GET /api/mechanics/:id`, `POST /api/mechanics`, `PUT /api/mechanics/:id`, `DELETE /api/mechanics/:id`
- Orders: `GET /api/orders`, `GET /api/orders/:id`, `POST /api/orders`, `PUT /api/orders/:id/status`, `DELETE /api/orders/:id`
- Додавання послуг у замовлення: `POST /api/orders/:id/services`

## Структура проєкту

car-service-api/
├── docs/
│ ├── api.md
│ └── openapi.yaml
├── prisma/
│ └── schema.prisma
├── reports/
│ ├── lab1-report.md
│ └── screenshots/
├── scripts/
│ └── test_local.sh
├── src/
│ ├── controllers/
│ │ ├── cars.controller.js
│ │ ├── clients.controller.js
│ │ ├── mechanics.controller.js
│ │ ├── orders.controller.js
│ │ └── services.controller.js
│ ├── middlewares/
│ │ └── errorHandler.js
│ ├── routes/
│ │ ├── cars.routes.js
│ │ ├── clients.routes.js
│ │ ├── mechanics.routes.js
│ │ ├── orders.routes.js
│ │ └── services.routes.js
│ ├── validators/
│ │ ├── cars.schema.js
│ │ ├── clients.schema.js
│ │ ├── mechanics.schema.js
│ │ ├── orders.schema.js
│ │ └── services.schema.js
│ ├── app.js
│ └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md

## Висновки

Самооцінка: 5

Обгрунтування: Виконано всі вимоги лабораторної, код працює без помилок, створено повну API-документацію та звіт.
