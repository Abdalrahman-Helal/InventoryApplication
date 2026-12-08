const { Router } = require('express');
const productController = require('../controllers/productController');

const productRouter = Router();

productRouter.get('/', productController.getAllProducts);
productRouter.post('/', productController.createProduct);
productRouter.get('/:productId', productController.getProductById);
productRouter.patch('/:productId', productController.updateProduct);
productRouter.delete('/:productId', productController.deleteProduct);

module.exports = productRouter;
