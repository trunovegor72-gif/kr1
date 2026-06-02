# Практическое занятие №2 — Express CRUD

API для управления списком товаров. Поля: `id`, `name` (название), `price` (стоимость).

## Запуск

```bash
npm install
npm run start
```

Сервер: http://localhost:3000

## Маршруты

| Метод  | Путь             | Описание                  |
|--------|------------------|---------------------------|
| GET    | /products        | Список всех товаров       |
| GET    | /products/:id    | Получить товар по id      |
| POST   | /products        | Создать товар             |
| PATCH  | /products/:id    | Изменить товар            |
| DELETE | /products/:id    | Удалить товар             |
