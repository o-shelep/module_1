const db     = require('../db');
const logger = require('../logger');

const USERS = [
  ['Alice','alice@mail.com'],['Bob','bob@mail.com'],['Carol','carol@mail.com'],
  ['David','david@mail.com'],['Eve','eve@mail.com'],['Frank','frank@mail.com'],
  ['Grace','grace@mail.com'],['Henry','henry@mail.com'],['Iris','iris@mail.com'],
  ['Jack','jack@mail.com'],
];

const PRODUCTS = [
  ['iPhone 15','Електроніка',999.99],['MacBook Pro','Електроніка',1999.99],
  ['AirPods Pro','Електроніка',249.99],['Samsung TV 55"','Електроніка',599.99],
  ['Навушники Sony','Електроніка',149.99],['Kindle Paperwhite','Електроніка',99.99],
  ['Python для початківців','Книги',39.99],['React: повний курс','Книги',29.99],
  ['Патерни проєктування','Книги',44.99],['JavaScript: хороші частини','Книги',34.99],
  ['Node.js у дії','Книги',29.99],['Футболка спортивна','Одяг',19.99],
  ['Джинси класичні','Одяг',49.99],['Кросівки Nike','Одяг',89.99],
  ['Рюкзак туристичний','Спорт',69.99],['Йога-килимок','Спорт',29.99],
  ['Гантелі 5кг','Спорт',39.99],['Кавоварка DeLonghi','Дім',79.99],
  ['Блендер Philips','Дім',59.99],['Пляшка для води','Спорт',19.99],
];

const PURCHASES = [
  [1,1,5],[1,2,5],[1,3,4],[1,5,4],[1,7,3],
  [2,1,4],[2,2,5],[2,4,4],[2,5,5],[2,6,3],[2,8,4],
  [3,1,5],[3,3,5],[3,7,5],[3,8,4],[3,9,4],
  [4,7,5],[4,8,5],[4,9,5],[4,10,4],[4,11,4],
  [5,7,4],[5,8,4],[5,9,5],[5,10,5],[5,6,3],
  [6,8,5],[6,9,4],[6,10,4],[6,11,5],[6,5,3],
  [7,15,5],[7,16,5],[7,17,4],[7,20,5],[7,14,4],
  [8,15,4],[8,16,4],[8,18,5],[8,19,4],[8,20,5],
  [9,14,5],[9,15,5],[9,16,4],[9,17,5],[9,20,4],
  [10,1,3],[10,7,4],[10,14,4],[10,18,3],
];

const seedDemo = async (req, res) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('DELETE FROM purchases');
    await conn.query('DELETE FROM products');
    await conn.query('DELETE FROM users');

    for (const [name, email] of USERS)
      await conn.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);

    for (const [name, category, price] of PRODUCTS)
      await conn.query('INSERT INTO products (name, category, price) VALUES (?, ?, ?)', [name, category, price]);

    for (const [uid, pid, rating] of PURCHASES)
      await conn.query('INSERT INTO purchases (user_id, product_id, rating) VALUES (?, ?, ?)', [uid, pid, rating]);

    await conn.commit();
    logger.info('Демо-дані успішно завантажено');
    res.json({ success: true, message: 'Демо-дані успішно завантажено!' });
  } catch (err) {
    await conn.rollback();
    logger.error(`POST /api/seed: ${err.message}`);
    res.status(500).json({ error: 'Помилка завантаження демо-даних: ' + err.message });
  } finally {
    conn.release();
  }
};

module.exports = { seedDemo };
