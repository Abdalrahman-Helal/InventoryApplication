const productModel = require('../models/productModel');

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

  res.render('/products/show', {
    title: product.name,
    product,
  });
};

module.exports = {
  getAllProducts,
  getProductById,
};
