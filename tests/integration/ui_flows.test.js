const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/app');
const Category = require('../../src/models/categoryModel');
const Buddy = require('../../src/models/buddyModel');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

/**
 * UI & Flow Integration Tests - Phiên bản Đầy đủ 100%
 * Vai trò: Kiểm tra các thành phần giao diện (Tailwind, Sidebar, Dashboards)
 * và các luồng làm việc cho cả Buddy và Category.
 */
describe('Pet Management UI & Flow Comprehensive Tests', () => {

    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI);
        }
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    describe('1. Global Layout & Identity', () => {
        test('Sidebar should have active state based on route', async () => {
            const resBuddy = await request(app).get('/admin/buddy/list');
            expect(resBuddy.text).toContain('sidebar-active');
            expect(resBuddy.text).toContain('Danh sách thú cưng');

            const resCat = await request(app).get('/admin/category/list');
            expect(resCat.text).toContain('sidebar-active');
            expect(resCat.text).toContain('Quản lý danh mục');
        });

        test('Should render Top Bar with Identity (Admin/Avatar)', async () => {
            const res = await request(app).get('/');
            expect(res.text).toContain('Quản trị viên');
            expect(res.text).toContain('AD');
        });
    });

    describe('2. Dashboard Flow', () => {
        test('Should render Dashboard with correct Stat Cards', async () => {
            const res = await request(app).get('/');
            expect(res.text).toContain('Tổng số Thú cưng');
            expect(res.text).toContain('Tổng số Danh mục');
            // Kiểm tra link hướng nội
            expect(res.text).toContain('href="/admin/buddy/list"');
            expect(res.text).toContain('href="/admin/category/list"');
        });
    });

    describe('3. Buddy Management UI Flow', () => {
        test('List: Should display table with correct headers', async () => {
            const res = await request(app).get('/admin/buddy/list');
            expect(res.statusCode).toBe(200);
            expect(res.text).toContain('Danh sách thú cưng');
            expect(res.text).toContain('Danh mục');
            expect(res.text).toContain('Hình ảnh');
            expect(res.text).toContain('Tuổi');
            expect(res.text).toContain('Hành động');
        });

        test('Create: Should display form with all required fields', async () => {
            const res = await request(app).get('/admin/buddy/create');
            expect(res.statusCode).toBe(200);
            expect(res.text).toContain('Tên thú cưng');
            expect(res.text).toContain('Danh mục');
            expect(res.text).toContain('Giới tính');
            expect(res.text).toContain('Link ảnh URL');
        });

        test('Edit: Should pre-populate data and handle non-existent ID', async () => {
            // Lấy 1 buddy bất kỳ từ DB để test
            const buddy = await Buddy.findOne();
            if (buddy) {
                const res = await request(app).get(`/admin/buddy/edit/${buddy._id}`);
                expect(res.statusCode).toBe(200);
                expect(res.text).toContain(buddy.name);
            }

            // Test 404 cho fake ID
            const fakeId = new mongoose.Types.ObjectId();
            const resError = await request(app).get(`/admin/buddy/edit/${fakeId}`);
            expect(resError.statusCode).toBe(404);
        });
    });

    describe('4. Category Management UI Flow', () => {
        test('List: Should display category list with "Sửa/Xóa" buttons', async () => {
            const res = await request(app).get('/admin/category/list');
            expect(res.statusCode).toBe(200);
            expect(res.text).toContain('Quản lý danh mục');
            expect(res.text).toContain('Sửa');
            expect(res.text).toContain('Xóa');
        });

        test('Create & Edit: Should render category forms correctly', async () => {
            const resCreate = await request(app).get('/admin/category/create');
            expect(resCreate.statusCode).toBe(200);
            expect(resCreate.text).toContain('Thông tin cơ bản');
            expect(resCreate.text).toContain('Tên danh mục');

            // Lấy 1 category bất kỳ từ DB để test edit
            const category = await Category.findOne();
            if (category) {
                const resEdit = await request(app).get(`/admin/category/edit/${category._id}`);
                expect(resEdit.statusCode).toBe(200);
                expect(resEdit.text).toContain('Chỉnh sửa danh mục');
                expect(resEdit.text).toContain(category.name);
            }

            // Test 404 cho fake ID
            const fakeId = new mongoose.Types.ObjectId();
            const resError = await request(app).get(`/admin/category/edit/${fakeId}`);
            expect(resError.statusCode).toBe(404);
        });
    });

    describe('5. Error Handling UI', () => {
        test('Should handle invalid URLs (404 page)', async () => {
            const res = await request(app).get('/random-path-that-does-not-exist');
            expect(res.statusCode).toBe(404);
        });
    });
});
