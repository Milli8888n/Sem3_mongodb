const categoryService = require('../../src/services/categoryService');
const Category = require('../../src/models/categoryModel');

// Mocking Mongoose Model
jest.mock('../../src/models/categoryModel');

describe('Category Service Unit Tests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('findAllCategories', () => {
        test('should find all categories sorted by date', async () => {
            const mockCategories = [{ name: 'Chó' }, { name: 'Mèo' }];
            const mockSort = jest.fn().mockResolvedValue(mockCategories);
            Category.find.mockReturnValue({ sort: mockSort });

            const result = await categoryService.findAllCategories();

            expect(result).toHaveLength(2);
            expect(result[0].name).toBe('Chó');
            expect(mockSort).toHaveBeenCalledWith({ createdAt: -1 });
        });

        test('should return empty array if no categories exist (Edge Case)', async () => {
            const mockSort = jest.fn().mockResolvedValue([]);
            Category.find.mockReturnValue({ sort: mockSort });

            const result = await categoryService.findAllCategories();
            expect(result).toEqual([]);
        });
    });

    describe('createCategory', () => {
        test('should create a new category', async () => {
            const categoryData = { name: 'Chim', description: 'Đẹp' };

            // Mocking the constructor and save method
            Category.mockImplementation(() => ({
                save: jest.fn().mockResolvedValue({ ...categoryData, _id: 'cat_id' })
            }));

            const result = await categoryService.createCategory(categoryData);

            expect(result.name).toBe('Chim');
            expect(result._id).toBe('cat_id');
        });

        test('should fail if database error occurs (Edge Case)', async () => {
            Category.mockImplementation(() => ({
                save: jest.fn().mockRejectedValue(new Error('DB Error'))
            }));

            await expect(categoryService.createCategory({ name: 'Error' })).rejects.toThrow('DB Error');
        });
    });

    describe('deleteCategoryById', () => {
        test('should delete category and return the deleted document', async () => {
            const mockDeleted = { _id: '123', name: 'To Delete' };
            Category.findByIdAndDelete.mockResolvedValue(mockDeleted);

            const result = await categoryService.deleteCategoryById('123');
            expect(result.name).toBe('To Delete');
        });

        test('should return null if deleting non-existent ID (Edge Case)', async () => {
            Category.findByIdAndDelete.mockResolvedValue(null);

            const result = await categoryService.deleteCategoryById('random-id');
            expect(result).toBeNull();
        });
    });

    describe('findCategoryById', () => {
        test('should return category when found', async () => {
            const mockCategory = { _id: '123', name: 'Cat 1' };
            Category.findById.mockResolvedValue(mockCategory);
            const result = await categoryService.findCategoryById('123');
            expect(result.name).toBe('Cat 1');
            expect(Category.findById).toHaveBeenCalledWith('123');
        });
    });

    describe('updateCategoryById', () => {
        test('should update category and return the new document', async () => {
            const updateData = { name: 'Updated Name' };
            Category.findByIdAndUpdate.mockResolvedValue({ ...updateData, _id: '123' });

            const result = await categoryService.updateCategoryById('123', updateData);
            expect(result.name).toBe('Updated Name');
            expect(Category.findByIdAndUpdate).toHaveBeenCalledWith('123', updateData, { new: true });
        });
    });
});
