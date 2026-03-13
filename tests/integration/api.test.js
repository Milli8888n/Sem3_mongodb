const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/app');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

describe('Buddy API Integration Tests', () => {

    // Trước khi chạy test, kết nối tới DB test
    beforeAll(async () => {
        // Lưu ý: Trong thực tế nên dùng một DB test riêng biệt
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI);
        }
    });

    // Sau khi test xong, đóng kết nối
    afterAll(async () => {
        await mongoose.connection.close();
    });

    test('GET /admin/buddy/list - should return 200 and render HTML', async () => {
        const response = await request(app)
            .get('/admin/buddy/list')
            .set('Accept', 'text/html');

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain('Danh sách thú cưng');
    });

    test('GET /admin/category/list - should return 200', async () => {
        const response = await request(app).get('/admin/category/list');
        expect(response.statusCode).toBe(200);
    });
});
