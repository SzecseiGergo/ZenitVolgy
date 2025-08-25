import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';
import renderWithAllProviders from '../../test-utils/test-utils';

it('Renders correctly', () => {
  renderWithAllProviders(<LoginForm />);
  const loginButton = screen.getByTestId('login-button');
  expect(loginButton).toBeInTheDocument();
});

it('Shows alert message', () => {
  renderWithAllProviders(<LoginForm />);
  const loginButton = screen.getByTestId('login-button');
  userEvent.click(loginButton);
  expect(screen.getByRole('alert')).toBeVisible();
  expect(screen.getByRole('alert').textContent).toBe('Minden mező kitöltése kötelező!');
});

it('Does not show alert message, if fields are filled with correct data', () => {
  renderWithAllProviders(<LoginForm />);
  const loginButton = screen.getByTestId('login-button');
  const emailInput = screen.getByTestId('login-email');
  const passwordInput = screen.getByTestId('login-password');
  userEvent.type(emailInput, 'test@test.hu');
  userEvent.type(passwordInput, 'asdasd');
  userEvent.click(loginButton);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('email is invalid, do not call fetch and throw alert', () => {
  const mocFetch = jest.spyOn(global, 'fetch');
  renderWithAllProviders(<LoginForm />);
  const loginButton = screen.getByTestId('login-button');
  const emailInput = screen.getByTestId('login-email');
  const passwordInput = screen.getByTestId('login-password');
  userEvent.type(emailInput, 'asssdasd');
  userEvent.type(passwordInput, 'asdasd');
  userEvent.click(loginButton);
  expect(mocFetch).toBeCalledTimes(0);
  expect(emailInput).toHaveValue('asssdasd');
  expect(screen.getByRole('alert')).toBeVisible();
  expect(screen.getByRole('alert').textContent).toBe('Nem lehet üres!');
});

it('calls fetch with correct data', async () => {
  const mockFetch = jest.fn().mockResolvedValue({
    status: 200,
    json: jest.fn().mockResolvedValue({
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    }),
  });
  global.fetch = mockFetch;
  renderWithAllProviders(<LoginForm />);
  const loginButton = screen.getByTestId('login-button');
  const emailInput = screen.getByTestId('login-email');
  const passwordInput = screen.getByTestId('login-password');
  userEvent.type(emailInput, 'asdd@asdd.hu');
  userEvent.type(passwordInput, 'asdasd');
  userEvent.click(loginButton);
  expect(mockFetch).toBeCalledTimes(1);
  const body = JSON.stringify({ email: 'asdd@asdd.hu', password: 'asdasd' });
  expect(mockFetch).toBeCalledWith('http://localhost:3030/auth/login', { body, headers: { 'Content-Type': 'application/json' }, method: 'POST' });
});

it('should link has "to" attribute', () => {
  renderWithAllProviders(<LoginForm />);
  const link = screen.getByTestId('link-to-registration');
  expect(link).toHaveAttribute('href', '/registration');
});
