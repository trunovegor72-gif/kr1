const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3002',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Лог запросов
app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
  });
  next();
});

// Демо-каталог (минимум 10 товаров)
let products = [
  { id: nanoid(6), name: 'Кофе зерновой', category: 'Кофе', description: 'Зерновой кофе, 250 г', price: 800, stock: 10 },
  { id: nanoid(6), name: 'Кофе молотый', category: 'Кофе', description: 'Молотый кофе, 250 г', price: 700, stock: 15 },
  { id: nanoid(6), name: 'Растворимый кофе', category: 'Кофе', description: 'Банка 100 г', price: 400, stock: 20 },
  { id: nanoid(6), name: 'Чай чёрный', category: 'Чай', description: 'Листовой чай, 100 г', price: 300, stock: 25 },
  { id: nanoid(6), name: 'Чай зелёный', category: 'Чай', description: 'Листовой чай, 100 г', price: 350, stock: 18 },
  { id: nanoid(6), name: 'Сахар', category: 'Продукты', description: 'Сахар-песок, 1 кг', price: 90, stock: 50 },
  { id: nanoid(6), name: 'Молоко', category: 'Продукты', description: 'Молоко 3.2%, 1 л', price: 95, stock: 30 },
  { id: nanoid(6), name: 'Кружка', category: 'Посуда', description: 'Керамическая кружка, 300 мл', price: 250, stock: 40 },
  { id: nanoid(6), name: 'Чайник', category: 'Посуда', description: 'Чайник заварочный, 1 л', price: 900, stock: 8 },
  { id: nanoid(6), name: 'Турка', category: 'Посуда', description: 'Турка для кофе, 400 мл', price: 600, stock: 12 },
  { id: nanoid(6), name: 'Печенье', category: 'Продукты', description: 'Овсяное печенье, 300 г', price: 150, stock: 35 },
];

function findProductOr404(id, res) {
  const product = products.find(p => p.id === id);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return null;
  }
  return product;
}

// ===== Swagger =====
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API интернет-магазина',
      version: '1.0.0',
      description: 'API для управления товарами интернет-магазина (кофе и аксессуары)',
    },
    servers: [{ url: `http://localhost:${port}`, description: 'Локальный сервер' }],
  },
  apis: ['./app.js'],
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required: [name, category, price, stock]
 *       properties:
 *         id:          { type: string, description: ID товара }
 *         name:        { type: string, description: Название }
 *         category:    { type: string, description: Категория }
 *         description: { type: string, description: Описание }
 *         price:       { type: number, description: Цена }
 *         stock:       { type: integer, description: Количество на складе }
 *       example:
 *         id: "abc123"
 *         name: "Арабика Эфиопия"
 *         category: "Кофе"
 *         description: "Зерновой кофе средней обжарки"
 *         price: 850
 *         stock: 12
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Список всех товаров
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Массив товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Product' }
 */
app.get('/api/products', (req, res) => {
  res.json(products);
});

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получить товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Данные товара, content: { application/json: { schema: { $ref: '#/components/schemas/Product' } } } }
 *       404: { description: Товар не найден }
 */
app.get('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  res.json(product);
});

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создать товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Product' }
 *     responses:
 *       201: { description: Товар создан, content: { application/json: { schema: { $ref: '#/components/schemas/Product' } } } }
 *       400: { description: Ошибка в теле запроса }
 */
app.post('/api/products', (req, res) => {
  const { name, category, description, price, stock } = req.body;
  if (!name || !category || price === undefined || stock === undefined) {
    return res.status(400).json({ error: 'name, category, price, stock are required' });
  }
  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    category: category.trim(),
    description: (description || '').trim(),
    price: Number(price),
    stock: Number(stock),
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Изменить товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Product' }
 *     responses:
 *       200: { description: Обновлённый товар, content: { application/json: { schema: { $ref: '#/components/schemas/Product' } } } }
 *       400: { description: Нет данных для обновления }
 *       404: { description: Товар не найден }
 */
app.patch('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  const { name, category, description, price, stock } = req.body;
  if (name === undefined && category === undefined && description === undefined
      && price === undefined && stock === undefined) {
    return res.status(400).json({ error: 'Nothing to update' });
  }
  if (name !== undefined) product.name = name.trim();
  if (category !== undefined) product.category = category.trim();
  if (description !== undefined) product.description = description.trim();
  if (price !== undefined) product.price = Number(price);
  if (stock !== undefined) product.stock = Number(stock);
  res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удалить товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       204: { description: Товар удалён }
 *       404: { description: Товар не найден }
 */
app.delete('/api/products/:id', (req, res) => {
  const exists = products.some(p => p.id === req.params.id);
  if (!exists) return res.status(404).json({ error: 'Product not found' });
  products = products.filter(p => p.id !== req.params.id);
  res.status(204).send();
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
  console.log(`Swagger UI: http://localhost:${port}/api-docs`);
});
