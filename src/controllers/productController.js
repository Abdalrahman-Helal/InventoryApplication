const productModel = require('../models/productModel');

const getAllProducts = async (req, res) => {
  const products = await productModel.getAllProducts();
  res.status(200).json({
    status: 'success',
    results: products.length,
    data: {
      products,
    },
  });
};

const getProductById = async (req, res) => {
  const product = await productModel.getProductById(req.params.productId);

  if (!product) {
    return res.status(404).json({
      status: 'fail',
      message: 'Product not found',
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      product,
    },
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

  res.status(201).json({
    status: 'success',
    data: {
      product: newProduct,
    },
  });
};

const updateProduct = async (req, res) => {
  const updatedProduct = await productModel.updateProduct(
    req.params.productId,
    req.body,
  );

  if (!updatedProduct) {
    return res.status(404).json({
      status: 'fail',
      message: 'Product not found',
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      product: updatedProduct,
    },
  });
};

const deleteProduct = async (req, res) => {
  const deletedProduct = await productModel.deleteProduct(req.params.productId);

  if (!deletedProduct) {
    return res.status(404).json({
      status: 'fail',
      message: 'Product not found',
    });
  }

  res.status(200).json({
    status: 'success',
    data:{
      product: deletedProduct,
    }
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
