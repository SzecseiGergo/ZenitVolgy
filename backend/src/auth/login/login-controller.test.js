import { loginController } from './login-controller';
import { loginService } from './login-service';

const mockRes = {
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
};

const mockNext = jest.fn();

const mockGetJwtToken = jest.fn();
loginService.getJwtToken = mockGetJwtToken;

describe('loginController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should throw an error if getJwtToken throws error', async () => {
    const req = { body: {} };
    const err = new Error('something went wrong');
    mockGetJwtToken.mockRejectedValueOnce(err);
    await loginController.post(req, mockRes, mockNext);
    expect(mockRes.json).not.toBeCalled();
    expect(mockNext).toBeCalledWith(err);
  });

  test('should return a jwt token if email and password are correct', async () => {
    const req = { body: { email: 'sample@sample.com', password: 'samplePassword' } };
    const token = 'fakeToken';
    mockGetJwtToken.mockResolvedValueOnce(token);
    await loginController.post(req, mockRes, mockNext);
    expect(mockRes.status.mock.calls[0][0]).toBe(200);
    expect(mockRes.json.mock.calls[0][0]).toEqual({ token });
  });
});
