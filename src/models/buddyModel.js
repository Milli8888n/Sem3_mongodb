const mongoose = require('mongoose');

const buddySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Tên thú cưng là bắt buộc'],
        trim: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Phải chọn một danh mục']
    },
    age: {
        type: Number,
        min: [0, 'Tuổi không thể nhỏ hơn 0']
    },
    gender: {
        type: String,
        enum: ['Đực', 'Cái'],
        default: 'Đực'
    },
    breed: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        default: 'https://via.placeholder.com/150'
    },
    description: {
        type: String,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Buddy', buddySchema);
