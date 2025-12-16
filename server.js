import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db, initDb } from './db.js';

dotenv.config();
initDb();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    res.json(rows);
  });
});

app.post('/api/products', (req, res) => {
  const { name, price, stock } = req.body;
  db.run(
    'INSERT INTO products(name,price,stock) VALUES(?,?,?)',
    [name, price, stock],
    () => res.json({ ok: true })
  );
});

app.post('/api/orders', (req, res) => {
  const { productId, quantity, customerName, customerAddress, customerPhone } = req.body;

  db.get('SELECT stock FROM products WHERE id=?', [productId], (err, row) => {
    if (!row || row.stock < quantity) {
      return res.status(400).json({ error: 'Stock insuficiente' });
    }

    db.run(
      'INSERT INTO orders(product_id,quantity,customer_name,customer_address,customer_phone) VALUES(?,?,?,?,?)',
      [productId, quantity, customerName, customerAddress, customerPhone]
    );

    db.run('UPDATE products SET stock = stock - ? WHERE id=?', [quantity, productId]);

    res.json({ ok: true });
  });
});

app.get('/api/seller/orders', (req, res) => {
  db.all(`
    SELECT o.*, p.name as product_name
    FROM orders o
    JOIN products p ON p.id = o.product_id
  `, [], (err, rows) => {
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log('Backend listo en http://localhost:' + PORT);
});
