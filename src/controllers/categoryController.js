const getAllCategories = async (req, res) => {
  res.send('All categories');
};

const getCategoryById = (req, res) => {
  res.send(`Category ID: ${req.params.categoryId}`);
};

module.exports = {
  getAllCategories,
  getCategoryById,
};
