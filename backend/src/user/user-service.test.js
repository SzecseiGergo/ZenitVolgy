import UserSchema from './user-model';
import HttpError from '../utils/HttpError';
import userService from './user-service';

jest.mock('./user-model');
const mockSave = jest.fn();
const mockSelect = jest.fn();
const mockComparePassword = jest.fn();

const mockSavedUserData = {
  _id: '6257326ca4457e2db2e75614',
  firstName: 'John',
  lastName: 'Doe',
  email: 'jhon.doe@gmail.com',
  save: mockSave,
  select: mockSelect,
};

const mockPasswordObject = {
  password: '6257326ca4457e2db2e75614',
  save: mockSave,
  select: mockSelect,
  comparePassword: mockComparePassword,
};

const mockRequestBody = {
  firstName: 'John',
  lastName: 'Doe',
};

describe('User service\'s getUserDataById method', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should return user data saved in database', async () => {
    const req = { user: { id: '6257326ca4457e2db2e75614' } };
    UserSchema.findById.mockResolvedValue(mockSavedUserData);
    const data = await userService.getUserDataById(req.user.id);
    expect(data).toEqual(mockSavedUserData);
  });
});

describe('User service\'s getCurrentPassword method', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should return password object from database', async () => {
    const req = { user: { id: '6257326ca4457e2db2e75614' } };
    UserSchema.findById.mockReturnValue(mockSavedUserData);
    mockSelect.mockResolvedValueOnce(mockPasswordObject);
    const data = await userService.getCurrentPassword(req.user.id);
    expect(data).toEqual(mockPasswordObject);
  });
});

describe('User service\'s patchUserData method', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should throw an error if request body is missing', async () => {
    expect.assertions(3);
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: {} };
    try {
      await userService.patchUserData(req);
    } catch (err) {
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(401);
      expect(err.message).toBe('Missing data');
    }
  });

  test('should return updated user data if password fields are left empty', async () => {
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: mockRequestBody };
    UserSchema.findById.mockResolvedValueOnce(mockSavedUserData);
    const data = await userService.patchUserData(req);
    expect(data).toEqual(mockSavedUserData);
  });

  test('should throw an error if body only has new password', async () => {
    expect.assertions(3);
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: { newPassword: 'xyz', ...mockRequestBody } };
    try {
      await userService.patchUserData(req);
    } catch (err) {
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(400);
      expect(err.message).toBe('Old password is required');
    }
  });

  test('should throw an error if body only has old password', async () => {
    expect.assertions(3);
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: { oldPassword: 'xyz', ...mockRequestBody } };
    try {
      await userService.patchUserData(req);
    } catch (err) {
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(400);
      expect(err.message).toBe('New password is required');
    }
  });

  test('should throw an error if comparePassword returns with error', async () => {
    expect.assertions(3);
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: { oldPassword: 'xyz', newPassword: 'xyz', ...mockRequestBody } };
    UserSchema.findById.mockReturnValue(mockSavedUserData);
    mockSelect.mockResolvedValueOnce(mockPasswordObject);
    mockComparePassword.mockRejectedValueOnce(new Error('Any error'));
    try {
      await userService.patchUserData(req);
    } catch (err) {
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(500);
      expect(err.message).toBe('Server Error');
    }
  });

  test('should return updated user data if old password is correct', async () => {
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: { oldPassword: 'xyz', newPassword: 'xyz', ...mockRequestBody } };
    UserSchema.findById.mockReturnValue(mockSavedUserData);
    mockSelect.mockResolvedValueOnce(mockPasswordObject);
    mockComparePassword.mockResolvedValueOnce(true);
    const data = await userService.patchUserData(req);
    expect(data).toEqual(mockSavedUserData);
  });

  test('should throw an error if old password is incorrect', async () => {
    expect.assertions(3);
    const req = { user: { id: '6257326ca4457e2db2e75614' }, body: { oldPassword: 'xyz', newPassword: 'xyz', ...mockRequestBody } };
    UserSchema.findById.mockReturnValue(mockSavedUserData);
    mockSelect.mockResolvedValueOnce(mockPasswordObject);
    mockComparePassword.mockResolvedValueOnce(false);
    try {
      await userService.patchUserData(req);
    } catch (err) {
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(401);
      expect(err.message).toBe('Old password is incorrect');
    }
  });
});
