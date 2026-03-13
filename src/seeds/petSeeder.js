const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const Category = require('../models/categoryModel');
const Buddy = require('../models/buddyModel');

const categories = [
    { name: 'Chó', description: 'Các giống chó đáng yêu' },
    { name: 'Mèo', description: 'Những chú mèo tinh nghịch' },
    { name: 'Chim', description: 'Các loài chim cảnh hót hay' },
    { name: 'Cá', description: 'Cá cảnh phong thủy' }
];

const buddies = [
    {
        name: 'Lu Lu',
        age: 2,
        gender: 'Đực',
        breed: 'Poodle',
        image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500',
        description: 'Chó Poodle màu trắng, rất hiền lành'
    },
    {
        name: 'Mimi',
        age: 1,
        gender: 'Cái',
        breed: 'Mèo Anh lông ngắn',
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500',
        description: 'Mèo xám, thích ăn cá viên'
    },
    {
        name: 'Vàng Anh',
        age: 1,
        gender: 'Đực',
        breed: 'Sơn ca',
        image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=500',
        description: 'Hót rất hay vào buổi sáng'
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('🌱 Đang bắt đầu seed dữ liệu...');

        // 1. Xóa dữ liệu cũ
        await Category.deleteMany({});
        await Buddy.deleteMany({});

        // 2. Thêm Categories
        const createdCategories = await Category.insertMany(categories);
        console.log(`✅ Đã thêm ${createdCategories.length} danh mục`);

        // 3. Thêm Buddies (Gắn ID danh mục tương ứng)
        buddies[0].category = createdCategories[0]._id; // Chó
        buddies[1].category = createdCategories[1]._id; // Mèo
        buddies[2].category = createdCategories[2]._id; // Chim

        const createdBuddies = await Buddy.insertMany(buddies);
        console.log(`✅ Đã thêm ${createdBuddies.length} thú cưng`);

        console.log('🏁 Seed dữ liệu hoàn tất!');
        process.exit();
    } catch (error) {
        console.error('❌ Lỗi seed dữ liệu:', error);
        process.exit(1);
    }
};

seedDB();
