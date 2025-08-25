import * as React from 'react';
import {
  render, fireEvent,
  screen,
} from '@testing-library/react';
import '@testing-library/jest-dom';

import { MemoryRouter } from 'react-router-dom';
import Registration from './Registration';
import { REGISTER_URL } from '../../constants/url';

describe('Render', () => {
  it('renders component correctly', () => {
    const { queryAllByText } = render(<Registration />, { wrapper: MemoryRouter });
    expect(queryAllByText('Regisztráció')).toBeTruthy();
  });

  it('renders from other components correctly', () => {
    const { queryByPlaceholderText } = render(<Registration />, { wrapper: MemoryRouter });
    expect(queryByPlaceholderText('Keresztnév')).toBeTruthy();
  });

  it('render login link correctly', () => {
    const { queryByText } = render(<Registration />, { wrapper: MemoryRouter });
    const link = queryByText('Ha már van felhasználófiókod, jelentkezz be!');
    expect(link).toHaveAttribute('href', '/login');
  });
});

describe('Input value', () => {
  it('update on change', () => {
    const { queryByPlaceholderText } = render(<Registration />, { wrapper: MemoryRouter });
    const firstNameInput = queryByPlaceholderText('Keresztnév');
    fireEvent.change(firstNameInput, { target: { value: 'Chuck' } });
    expect(firstNameInput.value).toBe('Chuck');
  });
});

describe('Alert handling', () => {
  it('with empty values trigger correct alert', () => {
    const { queryByRole } = render(<Registration />, { wrapper: MemoryRouter });
    const alert = queryByRole('alert');
    const btn = screen.getByTestId('registrationBtn');
    fireEvent.click(btn);
    expect(alert.textContent).toBe('Név, email cím és jelszó megadása kötelező!');
  });

  it('with incorrect values trigger correct alert', () => {
    const {
      queryByRole,
      queryByPlaceholderText,
    } = render(<Registration />, { wrapper: MemoryRouter });
    const alert = queryByRole('alert');
    const firstNameInput = queryByPlaceholderText('Keresztnév');
    const lastNameInput = queryByPlaceholderText('Vezetéknév');
    const emailInput = queryByPlaceholderText('e-mail cím');
    const passwordInput = queryByPlaceholderText('jelszó');
    const matchPasswordInput = queryByPlaceholderText('jelszó újra');
    fireEvent.change(firstNameInput, { target: { value: 'C' } });
    fireEvent.change(lastNameInput, { target: { value: 'Norris' } });
    fireEvent.change(emailInput, { target: { value: 'chucknorris@localhost.com' } });
    fireEvent.change(passwordInput, { target: { value: 'Asd12345' } });
    fireEvent.change(matchPasswordInput, { target: { value: 'Asd12345' } });
    const btn = screen.getByTestId('registrationBtn');
    fireEvent.click(btn);
    expect(alert.textContent).toBe('A keresztnévnek, 3 és 20 karakter között kell lennie.');
  });

  it('with correct values does not trigger alert', () => {
    const {
      queryByRole,
      queryByPlaceholderText,
    } = render(<Registration />, { wrapper: MemoryRouter });
    const alert = queryByRole('alert');
    const firstNameInput = queryByPlaceholderText('Keresztnév');
    const lastNameInput = queryByPlaceholderText('Vezetéknév');
    const emailInput = queryByPlaceholderText('e-mail cím');
    const passwordInput = queryByPlaceholderText('jelszó');
    const matchPasswordInput = queryByPlaceholderText('jelszó újra');
    fireEvent.change(firstNameInput, { target: { value: 'Chuck' } });
    fireEvent.change(lastNameInput, { target: { value: 'Norris' } });
    fireEvent.change(emailInput, { target: { value: 'chucknorris@localhost.com' } });
    fireEvent.change(passwordInput, { target: { value: 'Asd12345' } });
    fireEvent.change(matchPasswordInput, { target: { value: 'Asd12345' } });
    const btn = screen.getByTestId('registrationBtn');
    fireEvent.click(btn);
    expect(alert.textContent).toBe('');
  });
});

describe('Fetch', () => {
  it('calls fetch with correct data', async () => {
    const mockFetch = jest.fn().mockResolvedValue({
      status: 200,
      json: jest.fn().mockResolvedValue({}),
    });
    global.fetch = mockFetch;

    const { queryByPlaceholderText } = render(
      <Registration />, { wrapper: MemoryRouter },
    );
    const firstNameInput = queryByPlaceholderText('Keresztnév');
    const lastNameInput = queryByPlaceholderText('Vezetéknév');
    const emailInput = queryByPlaceholderText('e-mail cím');
    const passwordInput = queryByPlaceholderText('jelszó');
    const matchPasswordInput = queryByPlaceholderText('jelszó újra');
    fireEvent.change(firstNameInput, { target: { value: 'Chuck' } });
    fireEvent.change(lastNameInput, { target: { value: 'Norris' } });
    fireEvent.change(emailInput, { target: { value: 'chucknorris@localhost.com' } });
    fireEvent.change(passwordInput, { target: { value: 'Asd12345' } });
    fireEvent.change(matchPasswordInput, { target: { value: 'Asd12345' } });
    const btn = screen.getByTestId('registrationBtn');
    fireEvent.click(btn);
    expect(mockFetch).toBeCalledTimes(1);
    const body = JSON.stringify({
      firstName: 'Chuck',
      lastName: 'Norris',
      email: 'chucknorris@localhost.com',
      password: 'Asd12345',
    });
    expect(mockFetch).toBeCalledWith(REGISTER_URL, { body, headers: { 'Content-Type': 'application/json' }, method: 'POST' });
  });
});
