const Category = require('../models/categoryModel');

exports.findAllCategories = async () => {
    return await Category.find().sort({ createdAt: -1 });
};

exports.findCategoryById = async (id) => {
    return await Category.findById(id);
};

exports.createCategory = async (categoryData) => {
    const category = new Category(categoryData);
    return await category.save();
};

exports.updateCategoryById = async (id, categoryData) => {
    return await Category.findByIdAndUpdate(id, categoryData, { new: true });
};

exports.deleteCategoryById = async (id) => {
    return await Category.findByIdAndDelete(id);
};
