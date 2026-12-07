const { Router } = require('express');
const productController = require('../controllers/productController');

const productRouter = Router();

productRouter.get('/', productController.getAllProducts);
productRouter.get('/new', productController.getNewProduct);
productRouter.post('/', productController.createProduct);
productRouter.get('/:productId', productController.getProductById);


module.exports = productRouter;
