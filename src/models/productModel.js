const pool = require('../db/pool');

const getAllProducts = async () => {
  const { rows } = await pool.query('SELECT * FROM products ORDER BY id');

  return rows;
};

const getProductById = async (id) => {
  const { rows } = await pool.query(
    `
    SELECT products.* , 
    COALESCE(
      JSON_AGG(categories.name) FILTER(WHERE categories.id IS NOT NULL),
      '[]' 
      )
    AS categories
    FROM products
    LEFT JOIN product_categories 
    ON products.id = product_categories.product_id 
    LEFT JOIN categories
    ON categories.id = product_categories.category_id
    WHERE products.id = $1
    GROUP BY products.id
  `,
    [id],
  );

  return rows[0] || null;
};

const createProduct = async (product) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const { rows } = await client.query(
      `
      INSERT INTO products (name, price, description, quantity, sku)
      VALUES ($1, $2, $3, $4 ,$5)
      RETURNING * 
      `,
      [
        product.name,
        product.price,
        product.description,
        product.quantity,
        product.sku,
      ],
    );

    const newProduct = rows[0];

    for (const categoryId of product.categoryIds) {
      await client.query(
        `
        INSERT INTO product_categories (product_id, category_id)
        VALUES($1, $2)
        `,
        [newProduct.id, categoryId],
      );
    }
    await client.query('COMMIT');
    return newProduct;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
};
