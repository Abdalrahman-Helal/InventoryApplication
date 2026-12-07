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

module.exports = {
  getAllCategories,
  getCategoryById,
};
