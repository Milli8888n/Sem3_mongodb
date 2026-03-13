const buddyService = require('../services/buddyService');
const categoryService = require('../services/categoryService');

exports.getBuddyList = async (req, res, next) => {
    try {
        const buddies = await buddyService.findAllBuddies();
        res.render('admin/buddy/list', { buddies });
    } catch (error) {
        next(error);
    }
};

exports.getCreateForm = async (req, res, next) => {
    try {
        // Cần lấy danh sách Category để đổ vào Dropdown
        const categories = await categoryService.findAllCategories();
        res.render('admin/buddy/create', { categories });
    } catch (error) {
        next(error);
    }
};

exports.storeBuddy = async (req, res, next) => {
    try {
        await buddyService.createBuddy(req.body);
        req.flash('success_msg', 'Đã thêm thú cưng mới thành công!');
        res.redirect('/admin/buddy/list');
    } catch (error) {
        req.flash('error_msg', 'Lỗi khi thêm thú cưng: ' + error.message);
        next(error);
    }
};

exports.getEditForm = async (req, res, next) => {
    try {
        const buddy = await buddyService.findBuddyById(req.params.id);
        const categories = await categoryService.findAllCategories();
        if (!buddy) return res.status(404).send('Không tìm thấy thú cưng');
        res.render('admin/buddy/edit', { buddy, categories });
    } catch (error) {
        next(error);
    }
};

exports.updateBuddy = async (req, res, next) => {
    try {
        await buddyService.updateBuddyById(req.params.id, req.body);
        req.flash('success_msg', 'Cập nhật thông tin thú cưng thành công!');
        res.redirect('/admin/buddy/list');
    } catch (error) {
        req.flash('error_msg', 'Lỗi khi cập nhật thú cưng: ' + error.message);
        next(error);
    }
};

exports.deleteBuddy = async (req, res, next) => {
    try {
        await buddyService.deleteBuddyById(req.params.id);
        req.flash('success_msg', 'Đã xóa thú cưng thành công!');
        res.redirect('/admin/buddy/list');
    } catch (error) {
        req.flash('error_msg', 'Lỗi khi xóa thú cưng: ' + error.message);
        next(error);
    }
};
