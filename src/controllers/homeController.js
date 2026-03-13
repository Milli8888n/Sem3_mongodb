const Buddy = require('../models/buddyModel');
const Category = require('../models/categoryModel');

exports.getDashboard = async (req, res, next) => {
    try {
        const buddyCount = await Buddy.countDocuments();
        const categoryCount = await Category.countDocuments();

        // Lấy thêm 5 thú cưng mới nhất để hiển thị nhanh
        const latestBuddies = await Buddy.find().populate('category').sort({ createdAt: -1 }).limit(5);

        res.render('admin/dashboard', {
            buddyCount,
            categoryCount,
            latestBuddies
        });
    } catch (error) {
        next(error);
    }
};
