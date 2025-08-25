import RegisterService from './register-service';
import RegisterController from './register-controller';

jest.mock('./register-service');

const res = {
  status: jest.fn().mockReturnThis(),
  send: jest.fn().mockReturnThis(),
};

const req = {
  email: 'john@doe.com',
  firstName: 'John',
  lastName: 'Doe',
  password: 'Password123',
};

const next = jest.fn();

describe('Register controller', () => {
  it('Should response status 200', async () => {
    await RegisterController.create(req, res, next);
    expect(res.status).toBeCalledWith(200);
    expect(res.send).toBeCalledTimes(1);
  });

  it('should call next when service throw error', async () => {
    const error = new Error('something went wrong');
    RegisterService.addUser.mockRejectedValueOnce(error);
    await RegisterController.create(req, res, next);
    expect(next).toBeCalledTimes(1);
    expect(next).toBeCalledWith(error);
  });
});
