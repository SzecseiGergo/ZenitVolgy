import { ObjectId } from 'mongodb';
import jwt from 'jsonwebtoken';
import { loginService } from './login-service';

const mockComparePassword = jest.fn();

const mockUser = {
  _id: ObjectId(),
  email: 'example@example.com',
  firstName: 'Béla',
  password: '$2a$10$vD3bIpA2MBzoyLG02.Jdk.RgWoMzvkVmK2KXTWE9pgEGPUlvFIzpC',
  roles: ['user'],
  comparePassword: mockComparePassword,
};

const mockGetUserByEmail = jest.fn();
loginService.getUserByEmail = mockGetUserByEmail;

describe('loginService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should throw an error if body is empty', async () => {
    expect.assertions(1);
    const req = {};
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('All fields are required.');
    }
  });

  test('should throw an error if email and password fields are empty', async () => {
    expect.assertions(1);
    const req = { email: '', password: '' };
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('All fields are required.');
    }
  });

  test('should throw an error if email is not provided', async () => {
    expect.assertions(1);
    const req = { password: 'samplePassword' };
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Email is required.');
    }
  });

  test('should throw an error if email is empty', async () => {
    expect.assertions(1);
    const req = { email: '', password: 'samplePassword' };
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Email is required.');
    }
  });

  test('should throw an error if password is not provided', async () => {
    expect.assertions(1);
    const req = { email: 'sample@sample.com' };
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Password is required.');
    }
  });

  test('should throw an error if password is empty', async () => {
    expect.assertions(1);
    const req = { email: 'sample@sample.com', password: '' };
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Password is required.');
    }
  });

  test('should throw an error if email format is not valid', async () => {
    expect.assertions(1);
    const req = { email: 'wrongEmailFormat', password: 'samplePassword' };
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Not valid email format.');
    }
  });

  test('should throw an error if getUserByEmail runs to error', async () => {
    expect.assertions(1);
    const req = { email: 'sample@sample.com', password: 'samplePassword' };
    mockGetUserByEmail.mockRejectedValueOnce(new Error('Some error.'));
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Server error.');
    }
  });

  test('should throw an error if comparePassword runs to error', async () => {
    expect.assertions(1);
    const req = { email: 'sample@sample.com', password: 'samplePassword' };
    mockGetUserByEmail.mockResolvedValue(mockUser);
    mockComparePassword.mockRejectedValueOnce(new Error('Some error.'));
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Server error.');
    }
  });

  test('should throw an error if email is not in db', async () => {
    expect.assertions(1);
    const req = { email: 'wrongEmail@sample.com', password: 'samplePassword' };
    mockGetUserByEmail.mockResolvedValue(null);
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Email or password is incorrect.');
    }
  });

  test('should throw an error if password is not correct', async () => {
    expect.assertions(1);
    const req = { email: 'sample@sample.com', password: 'wrongSamplePassword' };
    mockGetUserByEmail.mockResolvedValue(mockUser);
    mockComparePassword.mockResolvedValueOnce(false);
    try {
      await loginService.getJwtToken(req);
    } catch (error) {
      expect(error.message).toBe('Email or password is incorrect.');
    }
  });

  test('should return a jwt token witch includes all required keys', async () => {
    const req = { email: 'sample@sample.com', password: 'samplePassword' };
    mockGetUserByEmail.mockResolvedValue(mockUser);
    mockComparePassword.mockResolvedValueOnce(true);
    const mockSign = jest.fn();
    jwt.sign = mockSign;
    await loginService.getJwtToken(req);
    expect(mockSign.mock.calls[0][0]).toEqual({
      id: mockUser._id.toString(),
      firstName: mockUser.firstName,
      roles: mockUser.roles,
    });
  });
});
