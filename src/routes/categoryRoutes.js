const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// Khớp chính xác các đường dẫn yêu cầu + bổ sung Edit/Update để hoàn thiện CRUD
router.get('/list', categoryController.getCategoryList);
router.get('/create', categoryController.getCreateForm);
router.post('/store', categoryController.storeCategory);
router.get('/edit/:id', categoryController.getEditForm);
router.post('/update/:id', categoryController.updateCategory);
router.post('/delete/:id', categoryController.deleteCategory);

module.exports = router;
