const buddyService = require('../../src/services/buddyService');
const Buddy = require('../../src/models/buddyModel');

// Mocking Mongoose Model
jest.mock('../../src/models/buddyModel');

describe('Buddy Service Unit Tests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('findAllBuddies', () => {
        test('should return all buddies with populated category', async () => {
            const mockBuddies = [
                { name: 'Lu Lu', category: { name: 'Chó' } },
                { name: 'Mimi', category: { name: 'Mèo' } }
            ];

            // Chế độ giả lập chain methods: find().populate().sort()
            const mockSort = jest.fn().mockResolvedValue(mockBuddies);
            const mockPopulate = jest.fn().mockReturnValue({ sort: mockSort });
            Buddy.find.mockReturnValue({ populate: mockPopulate });

            const result = await buddyService.findAllBuddies();

            expect(result).toHaveLength(2);
            expect(result[0].category.name).toBe('Chó');
            expect(Buddy.find).toHaveBeenCalled();
            expect(mockPopulate).toHaveBeenCalledWith('category');
        });

        test('should return empty array if no buddies found (Edge Case)', async () => {
            const mockSort = jest.fn().mockResolvedValue([]);
            const mockPopulate = jest.fn().mockReturnValue({ sort: mockSort });
            Buddy.find.mockReturnValue({ populate: mockPopulate });

            const result = await buddyService.findAllBuddies();
            expect(result).toEqual([]);
        });
    });

    describe('findBuddyById', () => {
        test('should return buddy if valid ID exists', async () => {
            const mockBuddy = { _id: '123', name: 'Buddy 1' };
            const mockPopulate = jest.fn().mockResolvedValue(mockBuddy);
            Buddy.findById.mockReturnValue({ populate: mockPopulate });

            const result = await buddyService.findBuddyById('123');
            expect(result.name).toBe('Buddy 1');
        });

        test('should return null if ID does not exist (Edge Case)', async () => {
            const mockPopulate = jest.fn().mockResolvedValue(null);
            Buddy.findById.mockReturnValue({ populate: mockPopulate });

            const result = await buddyService.findBuddyById('non-existent-id');
            expect(result).toBeNull();
        });
    });

    describe('createBuddy', () => {
        test('should create a buddy successfully', async () => {
            const buddyData = { name: 'New Pet', age: 3 };

            // Giả lập constructor
            Buddy.mockImplementation(() => ({
                save: jest.fn().mockResolvedValue({ ...buddyData, _id: 'new-id' })
            }));

            const result = await buddyService.createBuddy(buddyData);
            expect(result.name).toBe('New Pet');
            expect(result._id).toBe('new-id');
        });

        test('should throw error if required fields are missing (Edge Case)', async () => {
            const incompleteData = { age: 3 };
            Buddy.mockImplementation(() => ({
                save: jest.fn().mockRejectedValue(new Error('Validation failed: name is required'))
            }));

            await expect(buddyService.createBuddy(incompleteData)).rejects.toThrow('Validation failed');
        });
    });

    describe('updateBuddyById', () => {
        test('should update buddy and return the new document', async () => {
            const updateData = { name: 'Updated Name' };
            Buddy.findByIdAndUpdate.mockResolvedValue({ ...updateData, _id: '123' });

            const result = await buddyService.updateBuddyById('123', updateData);
            expect(result.name).toBe('Updated Name');
            expect(Buddy.findByIdAndUpdate).toHaveBeenCalledWith('123', updateData, { new: true });
        });
    });

    describe('deleteBuddyById', () => {
        test('should delete buddy by ID', async () => {
            Buddy.findByIdAndDelete.mockResolvedValue({ _id: '123' });
            const result = await buddyService.deleteBuddyById('123');
            expect(result._id).toBe('123');
            expect(Buddy.findByIdAndDelete).toHaveBeenCalledWith('123');
        });
    });
});
