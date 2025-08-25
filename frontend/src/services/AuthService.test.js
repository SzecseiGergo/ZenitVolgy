import jwtDecode from 'jwt-decode';
import AuthService from './AuthService';

const mockUser = {
  id: '21431312',
  firstName: 'sample',
  role: ['user'],
};
jest.mock('jwt-decode', () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe('AuthService', () => {
  it('Login should return token and user data, if input fields has correct data', async () => {
    jwtDecode.mockReturnValue(mockUser);
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    global.fetch = jest.fn().mockResolvedValue({
      status: 200,
      json: jest.fn().mockResolvedValue({
        token,
      }),
    });
    localStorage.setItem = jest.fn();
    const response = await AuthService.login({ email: 'test@test.hu', password: 'testtest' });
    expect(jwtDecode).toHaveBeenCalledTimes(1);
    expect(jwtDecode).toHaveBeenLastCalledWith(token);
    expect(response).toEqual({ token, user: mockUser });
  });

  it('should give user and token, if token is exists', () => {
    jwtDecode.mockReturnValue(mockUser);
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    Storage.prototype.getItem = jest.fn(() => token);
    const response = AuthService.getUser();
    expect(response).toEqual({ token, user: mockUser });
  });

  it('should give null, if token does not exist', () => {
    const token = null;
    Storage.prototype.getItem = jest.fn(() => token);
    const response = AuthService.getUser();
    expect(response).toEqual({ token: null, user: null });
  });

  it('should delete token from localStorage', () => {
    const mockRemoveItem = jest.fn();
    Storage.prototype.removeItem = mockRemoveItem;
    AuthService.logout();
    expect(mockRemoveItem).toHaveBeenCalledWith('access_token');
    expect(mockRemoveItem).toHaveBeenCalledTimes(1);
  });
});
