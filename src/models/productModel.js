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

module.exports = {
  getAllProducts,
  getProductById,
};
