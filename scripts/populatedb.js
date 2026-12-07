const pool = require('../src/db/pool');

const categories = [
  'Laptops',
  'Smartphones',
  'Accessories',
  'Monitors',
  'Storage',
];

const products = [
  {
    name: 'Lenovo IdeaPad 3',
    price: 25000,
    description: 'A reliable laptop for everyday use and productivity.',
    quantity: 10,
    sku: 'LAP-001',
    categories: ['Laptops'],
  },
  {
    name: 'Dell Inspiron 15',
    price: 32000,
    description: 'A versatile laptop suitable for work and entertainment.',
    quantity: 7,
    sku: 'LAP-002',
    categories: ['Laptops'],
  },
  {
    name: 'Samsung Galaxy A55',
    price: 18000,
    description:
      'A Samsung smartphone with a vibrant display and great camera.',
    quantity: 15,
    sku: 'PHN-001',
    categories: ['Smartphones'],
  },
  {
    name: 'iPhone 15',
    price: 45000,
    description:
      'An Apple smartphone with a powerful processor and advanced camera.',
    quantity: 5,
    sku: 'PHN-002',
    categories: ['Smartphones'],
  },
  {
    name: 'Logitech M185 Mouse',
    price: 500,
    description: 'A wireless optical mouse for everyday computer use.',
    quantity: 30,
    sku: 'ACC-001',
    categories: ['Accessories'],
  },
  {
    name: 'Mechanical Keyboard',
    price: 1500,
    description: 'A mechanical keyboard designed for comfortable typing.',
    quantity: 12,
    sku: 'ACC-002',
    categories: ['Accessories'],
  },
  {
    name: 'Samsung 24-inch Monitor',
    price: 6000,
    description: 'A 24-inch monitor suitable for work and entertainment.',
    quantity: 8,
    sku: 'MON-001',
    categories: ['Monitors'],
  },
  {
    name: 'Kingston 1TB SSD',
    price: 4500,
    description: 'A 1TB solid-state drive for fast and reliable storage.',
    quantity: 20,
    sku: 'STR-001',
    categories: ['Storage', 'Accessories'],
  },
];

async function populateDatabase() {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Insert categories
    for (const name of categories) {
      await client.query(
        'INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING',
        [name],
      );
    }

    // Get category IDs
    const { rows: categoryRows } = await client.query(
      'SELECT id, name FROM categories',
    );

    const categoryIds = {};

    for (const category of categoryRows) {
      categoryIds[category.name] = category.id;
    }

    // Insert products
    const productIds = {};

    for (const product of products) {
      const {
        rows: [insertedProduct],
      } = await client.query(
        `INSERT INTO products (name, price, description, quantity, sku)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (sku) DO UPDATE SET
           name = EXCLUDED.name,
           price = EXCLUDED.price,
           description = EXCLUDED.description,
           quantity = EXCLUDED.quantity
         RETURNING id, sku`,
        [
          product.name,
          product.price,
          product.description,
          product.quantity,
          product.sku,
        ],
      );

      productIds[insertedProduct.sku] = insertedProduct.id;
    }

    // Insert product-category relationships
    for (const product of products) {
      const productId = productIds[product.sku];

      for (const categoryName of product.categories) {
        const categoryId = categoryIds[categoryName];

        await client.query(
          `INSERT INTO product_categories (product_id, category_id)
           VALUES ($1, $2)
           ON CONFLICT (product_id, category_id) DO NOTHING`,
          [productId, categoryId],
        );
      }
    }

    await client.query('COMMIT');

    console.log('Database populated successfully!');
  } catch (error) {
    await client.query('ROLLBACK');

    console.error('Database population failed:', error.message);

    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

populateDatabase();
