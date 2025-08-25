import mongoose from 'mongoose';
import User from '../../user/user-model';
import RegisterService from './register-service';
import HttpError from '../../utils/HttpError';

jest.mock('../../user/user-model');

const mockUserData = {
  email: 'john@doe.com',
  firstName: 'John',
  lastName: 'Doe',
  password: 'Password123',
};
const mockDbUser = {
  _doc: {
    ...mockUserData,
    _id: 'a123B',
    timestamp: Date.now(),
  },
};
const error = new mongoose.Error();

describe('register service', () => {
  it('Should return user object with not contain a password', async () => {
    User.prototype.save.mockResolvedValueOnce(mockDbUser);
    User.findOne.mockResolvedValueOnce(null);
    const user = await RegisterService.addUser(mockUserData);
    expect(user).toEqual(
      expect.not.objectContaining({
        password: mockUserData.password,
      }),
    );
  });
  describe('throw error', () => {
    beforeEach(() => {
      User.findOne.mockResolvedValueOnce(null);
      User.prototype.save.mockRejectedValueOnce(error);
    });

    it('when the email is already taken', async () => {
      expect.assertions(3);
      try {
        await RegisterService.addUser({ mockUserData, email: 'wrong@email' });
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('Email is not valid.');
        expect(err.status).toBe(400);
      }
    });

    it('when the email is already taken', async () => {
      User.findOne.mockReset();
      User.findOne.mockResolvedValueOnce(mockDbUser);
      expect.assertions(3);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('Email is already taken.');
        expect(err.status).toBe(400);
      }
    });

    it('when a field is missing', async () => {
      error.errors = {
        password: {
          path: 'password',
          kind: 'required',
        },
      };
      expect.assertions(3);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('password is required.');
        expect(err.status).toBe(400);
      }
    });

    it('when two or more field is missing.', async () => {
      error.errors = {
        password: {
          path: 'password',
          kind: 'required',
        },
        firstName: {
          path: 'name',
          kind: 'required',
        },
      };
      expect.assertions(3);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('firstName and password are required.');
        expect(err.status).toBe(400);
      }
    });

    it('when field is too long.', async () => {
      error.errors = {
        password: {
          path: 'password',
          kind: 'maxlength',
        },
      };
      expect.assertions(3);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('password is too long.');
        expect(err.status).toBe(400);
      }
    });

    it('when password is too weak.', async () => {
      error.errors = {
        password: {
          path: 'password',
          kind: 'weakPassword',
        },
      };
      expect.assertions(3);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('Password is too weak.');
        expect(err.status).toBe(400);
      }
    });

    it('when mongoose validator is throw error', async () => {
      error.errors = {
        password: {
          path: 'password',
          kind: 'somethings',
          message: 'something went wrong',
        },
      };
      expect.assertions(3);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).toBeInstanceOf(HttpError);
        expect(err.message).toBe('something went wrong');
        expect(err.status).toBe(400);
      }
    });

    it('when the error doesn\'t the type of mongoose', async () => {
      User.prototype.save.mockReset();
      User.prototype.save.mockRejectedValueOnce(new Error('Something went wrong'));
      expect.assertions(2);
      try {
        await RegisterService.addUser(mockUserData);
      } catch (err) {
        expect(err).not.toBeInstanceOf(HttpError);
        expect(err.message).toBe('Something went wrong');
      }
    });
  });
});
