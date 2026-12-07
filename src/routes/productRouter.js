const { Router } = require('express');
const productController = require('../controllers/productController');

const productRouter = Router();

productRouter.get('/', productController.getAllProducts);
productRouter.get('/:productId', productController.getProductById);

module.exports = productRouter;



