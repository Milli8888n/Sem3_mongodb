const express = require('express');
const router = express.Router();
const buddyController = require('../controllers/buddyController');

// Khớp chính xác các đường dẫn yêu cầu trong bài tập
router.get('/list', buddyController.getBuddyList);
router.get('/create', buddyController.getCreateForm);
router.post('/store', buddyController.storeBuddy);
router.get('/edit/:id', buddyController.getEditForm);
router.post('/update/:id', buddyController.updateBuddy);
router.post('/delete/:id', buddyController.deleteBuddy);

module.exports = router;
