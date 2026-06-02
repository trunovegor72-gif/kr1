# Backend (Практики 4 + 5)

Express API интернет-магазина с поддержкой CORS и автогенерируемой документацией Swagger.

## Запуск

```bash
npm install
node app.js
```

- API: http://localhost:3000/api/products
- Swagger UI: http://localhost:3000/api-docs

## Маршруты

| Метод  | Путь                  | Описание                |
|--------|-----------------------|-------------------------|
| GET    | /api/products         | Список товаров          |
| GET    | /api/products/:id     | Товар по ID             |
| POST   | /api/products         | Создать товар           |
| PATCH  | /api/products/:id     | Изменить товар          |
| DELETE | /api/products/:id     | Удалить товар           |

## Модель товара

```json
{
  "id": "abc123",
  "name": "Арабика Эфиопия",
  "category": "Кофе",
  "description": "Зерновой кофе средней обжарки",
  "price": 850,
  "stock": 12
}
```
