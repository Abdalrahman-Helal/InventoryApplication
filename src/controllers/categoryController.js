const categoryModel = require('../models/categoryModel');

const getAllCategories = async (req, res) => {
  const categories = await categoryModel.getAllCategories();

  res.status(200).json({
    status: 'success',
    results: categories.length,
    data: {
      categories,
    },
  });
};

const getCategoryById = async (req, res) => {
  const category = await categoryModel.getCategoryById(req.params.categoryId);

  if (!category) {
    return res.status(404).json({
      status: 'fail',
      message: 'Category not found',
    });
  }

  const products = await categoryModel.getProductsByCategoryId(category.id);

  res.status(200).json({
    status: 'success',
    data: {
      category,
      products,
    },
  });
};

const createCategory = async (req, res) => {
  const category = {
    name: req.body.name,
  };

  const newCategory = await categoryModel.createCategory(category);

  res.status(201).json({
    status: 'success',
    data: {
      category: newCategory,
    },
  });
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
};
