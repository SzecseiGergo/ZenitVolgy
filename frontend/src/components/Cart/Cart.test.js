import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { setupServer } from 'msw/node';
import { rest } from 'msw';
import AuthProvider from '../../contexts/AuthContext';
import Cart from './Cart';

jest.mock('../../contexts/AuthContext/authReducer', () => ({
  __esModule: true,
  default: () => ({ auth: { user: { id: '123' }, token: 'token' } }),
}));

const AllProviders = ({ children }) => (
  <AuthProvider>
    <MemoryRouter>
      {children}
    </MemoryRouter>
  </AuthProvider>
);

const server = setupServer(
  rest.get('*/api/orders/:id', (req, res, ctx) => {
    return res(
      ctx.json({
        orders: [{
          id: 1,
          name: 'test ticket',
          status: 'pending',
          price: 100,
        },
        {
          id: 2,
          name: 'test ticket',
          status: 'pending',
          price: 100,
        }],
      }),
    );
  }),
);

describe('cart page', () => {
  beforeAll(() => {
    server.listen();
  });

  beforeEach(() => {
    server.resetHandlers();
  });

  afterAll(() => {
    server.close();
  });

  it('should renders the buy and reset buttons', async () => {
    render(<Cart />, { wrapper: AllProviders });
    await waitFor(() => screen.getByText(/^Buy$/));
    const buyButton = screen.getByText(/^Buy$/);
    const resetButton = screen.getByText('Reset');
    expect(buyButton).toBeInTheDocument();
    expect(resetButton).toBeInTheDocument();
  });

  it('should render "Cart is empty" when backend response empty array.', async () => {
    server.use(rest.get('*/api/orders/:id', (req, res, ctx) => {
      return res(
        ctx.json({
          orders: [],
        }),
      );
    }));
    render(<Cart />, { wrapper: AllProviders });
    await waitFor(() => screen.getByText('A kosarad üres!'));
    const empty = screen.getByText('A kosarad üres!');
    expect(empty).toBeInTheDocument();
  });

  it('should call fetch with bearer token.', async () => {
    const mockFetch = jest.fn().mockResolvedValue({
      json: jest.fn(),
      ok: true,
    });
    global.fetch = mockFetch;
    render(<Cart />, { wrapper: AllProviders });
    expect(mockFetch).toBeCalled();
    expect(mockFetch.mock.calls[0][1]).toMatchObject({
      headers: {
        authorization: 'Bearer token',
      },
    });
  });
});
