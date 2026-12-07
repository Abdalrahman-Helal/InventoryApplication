const productModel = require('../models/productModel');
const categoryModel = require('../models/categoryModel');

const getAllProducts = async (req, res) => {
  const products = await productModel.getAllProducts();
  res.render('products/index', {
    title: 'All products',
    products,
  });
};

const getProductById = async (req, res) => {
  const product = await productModel.getProductById(req.params.productId);

  if (!product) {
    return res.status(404).render('404', {
      title: 'Product Not Found',
    });
  }

  res.render('products/show', {
    title: product.name,
    product,
  });
};

const getNewProduct = async (req, res) => {
  const categories = await categoryModel.getAllCategories();

  res.render('products/new', {
    title: 'Create Product',
    categories,
  });
};

const createProduct = async (req, res) => {
  const product = {
    name: req.body.name,
    price: req.body.price,
    description: req.body.description,
    quantity: req.body.quantity,
    sku: req.body.sku,
    categoryIds: Array.isArray(req.body.categoryIds)
      ? req.body.categoryIds
      : req.body.categoryIds
        ? [req.body.categoryIds]
        : [],
  };

  const newProduct = await productModel.createProduct(product);

  res.redirect(`/products/${newProduct.id}`);
};

module.exports = {
  getAllProducts,
  getProductById,
  getNewProduct,
  createProduct,
};
