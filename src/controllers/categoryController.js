const categoryModel = require('../models/categoryModel');

const getAllCategories = async (req, res) => {
  const categories = await categoryModel.getAllCategories();
  res.render('categories/index', {
    title: 'All categories',
    categories,
  });
};

const getCategoryById = async (req, res) => {
  const category = await categoryModel.getCategoryById(req.params.categoryId);

  if (!category) {
    return res.status(404).render('404', {
      title: 'Category Not Found',
    });
  }

  const products = await categoryModel.getProductsByCategoryId(category.id);

  res.render('categories/show', {
    title: category.name,
    category,
    products,
  });
};

const getProductsByCategoryId = async (req, res) => {};

module.exports = {
  getAllCategories,
  getCategoryById,
  getProductsByCategoryId,
};
