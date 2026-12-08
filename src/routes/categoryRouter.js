const { Router } = require('express');
const categoryController = require('../controllers/categoryController');

const categoryRouter = Router();

categoryRouter.get('/', categoryController.getAllCategories);
categoryRouter.post('/', categoryController.createCategory);
categoryRouter.get('/:categoryId', categoryController.getCategoryById);
categoryRouter.patch('/:categoryId', categoryController.updateCategory);
categoryRouter.delete('/:categoryId', categoryController.deleteCategory);

module.exports = categoryRouter;
