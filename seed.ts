import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.ts';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
  }

  const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const db = drizzle(pool, { schema });

  console.log('Seeding database...');

  // Categories
  const categoryData = [
    { name: 'Islamic Clothing', slug: 'clothing', description: 'Premium quality thobes, hijabs, and abayas.' },
    { name: 'Attar & Fragrances', slug: 'attar', description: 'Long-lasting artisan attars and perfumes.' },
    { name: 'Quran & Books', slug: 'books', description: 'Holy Quran and authentic Islamic literature.' },
    { name: 'Prayer Essentials', slug: 'prayer', description: 'Prayer mats, tasbeeh, and prayer caps.' },
    { name: 'Islamic Gifts', slug: 'gifts', description: 'Perfect gifts for your loved ones.' },
    { name: 'Home Decor', slug: 'decor', description: 'Islamic wall art and spiritual home accents.' },
  ];

  for (const cat of categoryData) {
    await db.insert(schema.categories).values(cat).onConflictDoNothing();
  }

  const allCategories = await db.query.categories.findMany();
  const getCatId = (slug: string) => allCategories.find(c => c.slug === slug)?.id as string;

  // Products
  const productData = [
    {
      name: 'Premium White Cotton Thobe',
      slug: 'white-thobe',
      description: 'Elegant and comfortable cotton thobe for daily prayer.',
      price: '2500',
      discountPrice: '1999',
      categoryId: getCatId('clothing'),
      images: ['https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=1934&auto=format&fit=crop'],
      stock: 50,
      isFeatured: true,
      isNewArrival: true,
      isBestSeller: true,
      rating: '4.8',
    },
    {
      name: 'Royal Oud Attar',
      slug: 'royal-oud',
      description: 'Long-lasting premium oud fragrance.',
      price: '1500',
      categoryId: getCatId('attar'),
      images: ['https://images.unsplash.com/photo-1615484477778-ca3b77940c25?q=80&w=1935&auto=format&fit=crop'],
      stock: 100,
      isFeatured: true,
      isBestSeller: true,
      rating: '4.9',
    },
    {
      name: 'Handcrafted Sandalwood Tasbeeh',
      slug: 'sandalwood-tasbeeh',
      description: '99 beads premium sandalwood tasbeeh.',
      price: '800',
      discountPrice: '650',
      categoryId: getCatId('prayer'),
      images: ['https://images.unsplash.com/photo-1590004953392-5aba2e78636b?q=80&w=2000&auto=format&fit=crop'],
      stock: 30,
      isFeatured: true,
      isNewArrival: true,
      rating: '4.7',
    },
    {
      name: 'Velvet Padded Prayer Mat',
      slug: 'prayer-mat',
      description: 'Extra soft velvet prayer mat with traditional patterns.',
      price: '1200',
      categoryId: getCatId('prayer'),
      images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop'],
      stock: 20,
      isFeatured: true,
      isBestSeller: true,
      rating: '4.9',
    }
  ];

  for (const prod of productData) {
    await db.insert(schema.products).values(prod).onConflictDoNothing();
  }

  console.log('Seeding completed!');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
