const pool = require('../db/pool');

const getAllCategories = async () => {
  const { rows } = await pool.query('SELECT * FROM categories ORDER BY id');

  return rows;
};

const getCategoryById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM categories where id = $1', [
    id,
  ]);

  return rows[0] || null;
};

const getProductsByCategoryId = async (categoryId) => {
  const { rows } = await pool.query(
    `
    SELECT products.*
    FROM products
    INNER JOIN product_categories
    ON products.id = product_categories.product_id
    WHERE product_categories.category_id = $1
    `,
    [categoryId],
  );
  return rows;
};

const createCategory = async (category) => {
  const { rows } = await pool.query(
    `
    INSERT INTO categories (name)
    VALUES ($1)
    RETURNING * 
    `,
    [category.name],
  );

  return rows[0];
};

const updateCategory = async (id, name) => {
  const { rows } = await pool.query(
    `
    UPDATE categories
    SET name = $1
    WHERE id = $2
    RETURNING * 
    `,
    [name, id],
  );

  return rows[0] || null;
};

const deleteCategory = async (id) => {
  const { rows } = await pool.query(
    `
    DELETE FROM categories
    WHERE id = $1
    RETURNING * 
    `,
    [id],
  );

  return rows[0] || null;
};

module.exports = {
  getAllCategories,
  getCategoryById,
  getProductsByCategoryId,
  createCategory,
  updateCategory,
  deleteCategory,
};
