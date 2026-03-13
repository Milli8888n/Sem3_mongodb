const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/app');
const Category = require('../../src/models/categoryModel');
const Buddy = require('../../src/models/buddyModel');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

/**
 * Full Success CRUD Flows - Kiểm tra toàn bộ luồng tạo/sửa/xóa thành công
 */
describe('Pet Management Full Success Flows', () => {

    let testCategory;

    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI);
        }
        // Dọn dẹp dữ liệu test cũ
        await Category.deleteMany({ name: /^ZZTest/ });
        await Buddy.deleteMany({ name: /^ZZTest/ });
        testCategory = await Category.create({ name: 'ZZTest Category', description: 'For testing' });
    });

    afterAll(async () => {
        await Category.deleteMany({ name: /^ZZTest/ });
        await Buddy.deleteMany({ name: /^ZZTest/ });
        await mongoose.connection.close();
    });

    describe('Buddy CRUD Flows', () => {
        test('POST /admin/buddy/store - Should create a new buddy and redirect', async () => {
            const res = await request(app)
                .post('/admin/buddy/store')
                .send({
                    name: 'ZZTest Store Pet',
                    category: testCategory._id,
                    age: 5,
                    gender: 'Đực',
                    breed: 'Tester'
                });
            expect(res.statusCode).toBe(302);
            expect(res.header.location).toBe('/admin/buddy/list');
        });

        test('POST /admin/buddy/update/:id - Should update buddy and redirect', async () => {
            const buddy = await Buddy.create({ name: 'ZZTest Old Name', category: testCategory._id });
            const res = await request(app)
                .post(`/admin/buddy/update/${buddy._id}`)
                .send({
                    name: 'ZZTest New Name',
                    category: testCategory._id,
                    age: 10
                });
            expect(res.statusCode).toBe(302);
            expect(res.header.location).toBe('/admin/buddy/list');
            const updated = await Buddy.findById(buddy._id);
            expect(updated.name).toBe('ZZTest New Name');
        });

        test('POST /admin/buddy/delete/:id - Should delete buddy and redirect', async () => {
            const buddy = await Buddy.create({ name: 'ZZTest To Delete', category: testCategory._id });
            const res = await request(app)
                .post(`/admin/buddy/delete/${buddy._id}`)
                .send();
            expect(res.statusCode).toBe(302);
            expect(res.header.location).toBe('/admin/buddy/list');
            const found = await Buddy.findById(buddy._id);
            expect(found).toBeNull();
        });
    });

    describe('Category CRUD Flows', () => {
        test('POST /admin/category/store - Should create category and redirect', async () => {
            const res = await request(app)
                .post('/admin/category/store')
                .send({ name: 'ZZTest New Cat', description: 'Desc' });
            expect(res.statusCode).toBe(302);
            expect(res.header.location).toBe('/admin/category/list');
        });

        test('POST /admin/category/update/:id - Should update category and redirect', async () => {
            const cat = await Category.create({ name: 'ZZTest Cat Update' });
            const res = await request(app)
                .post(`/admin/category/update/${cat._id}`)
                .send({ name: 'ZZTest Cat Updated' });
            expect(res.statusCode).toBe(302);
            expect(res.header.location).toBe('/admin/category/list');
            const updated = await Category.findById(cat._id);
            expect(updated.name).toBe('ZZTest Cat Updated');
        });

        test('POST /admin/category/delete/:id - Should delete category and redirect', async () => {
            const cat = await Category.create({ name: 'ZZTest To Be Deleted' });
            const res = await request(app)
                .post(`/admin/category/delete/${cat._id}`)
                .send();
            expect(res.statusCode).toBe(302);
            expect(res.header.location).toBe('/admin/category/list');
            const found = await Category.findById(cat._id);
            expect(found).toBeNull();
        });
    });
});
