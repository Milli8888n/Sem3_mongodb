const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../src/app');
const Buddy = require('../../src/models/buddyModel');
const buddyService = require('../../src/services/buddyService');
const categoryService = require('../../src/services/categoryService');

/**
 * Error Handling Coverage Test
 * Mục tiêu: Kích hoạt tất cả các khối catch (error) và errorHandler để đạt 100% coverage
 */
describe('Error Handling Integration Tests', () => {

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('Home Controller Errors', () => {
        test('Should trigger error in getDashboard', async () => {
            jest.spyOn(Buddy, 'countDocuments').mockRejectedValue(new Error('DB Error'));
            const res = await request(app).get('/');
            expect(res.statusCode).toBe(500);
            expect(res.body.success).toBe(false);
        });
    });

    describe('Buddy Controller Errors', () => {
        test('getBuddyList error', async () => {
            jest.spyOn(buddyService, 'findAllBuddies').mockRejectedValue(new Error('Service Failed'));
            const res = await request(app).get('/admin/buddy/list');
            expect(res.statusCode).toBe(500);
        });

        test('getCreateForm error', async () => {
            jest.spyOn(categoryService, 'findAllCategories').mockRejectedValue(new Error('Cat Failed'));
            const res = await request(app).get('/admin/buddy/create');
            expect(res.statusCode).toBe(500);
        });

        test('storeBuddy error', async () => {
            jest.spyOn(buddyService, 'createBuddy').mockRejectedValue(new Error('Save Failed'));
            const res = await request(app).post('/admin/buddy/store').send({});
            expect(res.statusCode).toBe(500);
        });

        test('getEditForm error', async () => {
            jest.spyOn(buddyService, 'findBuddyById').mockRejectedValue(new Error('Find Failed'));
            const res = await request(app).get('/admin/buddy/edit/fakeid');
            expect(res.statusCode).toBe(500);
        });

        test('updateBuddy error', async () => {
            jest.spyOn(buddyService, 'updateBuddyById').mockRejectedValue(new Error('Update Failed'));
            const res = await request(app).post('/admin/buddy/update/fakeid').send({});
            expect(res.statusCode).toBe(500);
        });

        test('deleteBuddy error', async () => {
            jest.spyOn(buddyService, 'deleteBuddyById').mockRejectedValue(new Error('Delete Failed'));
            const res = await request(app).post('/admin/buddy/delete/fakeid').send();
            expect(res.statusCode).toBe(500);
        });
    });

    describe('Category Controller Errors', () => {
        test('getCategoryList error', async () => {
            jest.spyOn(categoryService, 'findAllCategories').mockRejectedValue(new Error('Error'));
            const res = await request(app).get('/admin/category/list');
            expect(res.statusCode).toBe(500);
        });

        test('getEditForm error', async () => {
            jest.spyOn(categoryService, 'findCategoryById').mockRejectedValue(new Error('Error'));
            const res = await request(app).get('/admin/category/edit/fakeid');
            expect(res.statusCode).toBe(500);
        });

        test('storeCategory error', async () => {
            jest.spyOn(categoryService, 'createCategory').mockRejectedValue(new Error('Error'));
            const res = await request(app).post('/admin/category/store').send({});
            expect(res.statusCode).toBe(500);
        });

        test('updateCategory error', async () => {
            jest.spyOn(categoryService, 'updateCategoryById').mockRejectedValue(new Error('Error'));
            const res = await request(app).post('/admin/category/update/fakeid').send({});
            expect(res.statusCode).toBe(500);
        });

        test('deleteCategory error', async () => {
            jest.spyOn(categoryService, 'deleteCategoryById').mockRejectedValue(new Error('Error'));
            const res = await request(app).post('/admin/category/delete/fakeid').send();
            expect(res.statusCode).toBe(500);
        });
    });

    describe('Special ErrorHandler Cases', () => {
        test('Should use existing status code if not 200', async () => {
            // Giả lập một middleware set status trước khi lỗi
            app.get('/test-error', (req, res, next) => {
                res.status(400);
                next(new Error('Bad Request'));
            });
            const res = await request(app).get('/test-error');
            expect(res.statusCode).toBe(400);
        });
    });
});
