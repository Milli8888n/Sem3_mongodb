const categoryService = require('../services/categoryService');

exports.getCategoryList = async (req, res, next) => {
    try {
        const categories = await categoryService.findAllCategories();
        res.render('admin/category/list', { categories });
    } catch (error) {
        next(error);
    }
};

exports.getCreateForm = (req, res) => {
    res.render('admin/category/create');
};

exports.storeCategory = async (req, res, next) => {
    try {
        await categoryService.createCategory(req.body);
        req.flash('success_msg', 'Đã thêm danh mục mới thành công!');
        res.redirect('/admin/category/list');
    } catch (error) {
        req.flash('error_msg', 'Lỗi khi thêm danh mục: ' + error.message);
        next(error);
    }
};

exports.getEditForm = async (req, res, next) => {
    try {
        const category = await categoryService.findCategoryById(req.params.id);
        if (!category) return res.status(404).send('Không tìm thấy danh mục');
        res.render('admin/category/edit', { category });
    } catch (error) {
        next(error);
    }
};

exports.updateCategory = async (req, res, next) => {
    try {
        await categoryService.updateCategoryById(req.params.id, req.body);
        req.flash('success_msg', 'Cập nhật danh mục thành công!');
        res.redirect('/admin/category/list');
    } catch (error) {
        req.flash('error_msg', 'Lỗi khi cập nhật danh mục: ' + error.message);
        next(error);
    }
};

exports.deleteCategory = async (req, res, next) => {
    try {
        await categoryService.deleteCategoryById(req.params.id);
        req.flash('success_msg', 'Đã xóa danh mục thành công!');
        res.redirect('/admin/category/list');
    } catch (error) {
        req.flash('error_msg', 'Lỗi khi xóa danh mục: ' + error.message);
        next(error);
    }
};
