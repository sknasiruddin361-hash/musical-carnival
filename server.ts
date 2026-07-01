import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './src/db/schema.ts';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Database setup
  let db: ReturnType<typeof drizzle<typeof schema>>;
  
  function getDb() {
    if (!db) {
      if (!process.env.DATABASE_URL) {
        throw new Error('DATABASE_URL is not set');
      }
      const pool = new pg.Pool({
        connectionString: process.env.DATABASE_URL,
      });
      db = drizzle(pool, { schema });
    }
    return db;
  }

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Categories
  app.get('/api/categories', async (req, res) => {
    try {
      const database = getDb();
      const categories = await database.query.categories.findMany();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch categories' });
    }
  });

  // Products
  app.get('/api/products', async (req, res) => {
    try {
      const database = getDb();
      const { category, featured } = req.query;
      
      const products = await database.query.products.findMany({
        where: (products, { eq, and }) => {
          const conditions = [];
          if (category) conditions.push(eq(products.categoryId, category as string));
          if (featured === 'true') conditions.push(eq(products.isFeatured, true));
          return conditions.length > 0 ? and(...conditions) : undefined;
        }
      });
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  });

  app.get('/api/products/:slug', async (req, res) => {
    try {
      const database = getDb();
      const product = await database.query.products.findFirst({
        where: (products, { eq }) => eq(products.slug, req.params.slug)
      });
      if (!product) return res.status(404).json({ error: 'Product not found' });
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch product' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
