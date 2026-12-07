const pool = require('../db/pool');

const getAllProducts = async () => {
  const { rows } = await pool.query('SELECT * FROM products ORDER BY id');

  return rows;
};

const getProductById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM products where id = $1', [
    id,
  ]);

  return rows[0] || null;
};

module.exports = {
  getAllProducts,
  getProductById,
};
