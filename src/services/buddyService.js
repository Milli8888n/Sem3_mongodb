const Buddy = require('../models/buddyModel');

exports.findAllBuddies = async () => {
    // Populate để lấy thông tin name của Category thay vì chỉ lấy ID
    return await Buddy.find().populate('category').sort({ createdAt: -1 });
};

exports.findBuddyById = async (id) => {
    return await Buddy.findById(id).populate('category');
};

exports.createBuddy = async (buddyData) => {
    const buddy = new Buddy(buddyData);
    return await buddy.save();
};

exports.updateBuddyById = async (id, buddyData) => {
    return await Buddy.findByIdAndUpdate(id, buddyData, { new: true });
};

exports.deleteBuddyById = async (id) => {
    return await Buddy.findByIdAndDelete(id);
};
