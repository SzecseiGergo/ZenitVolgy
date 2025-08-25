import { screen } from '@testing-library/react';
import CardItems from './CardItems';
import renderWithAllProviders from '../../test-utils/test-utils';

it('Renders correctly', () => {
  renderWithAllProviders(<CardItems />);
  const cardImg = screen.getByTestId('cardImg');
  const cardTitle = screen.getByTestId('cardTitle');
  const price = screen.getByTestId('price');
  expect(cardImg).toBeInTheDocument();
  expect(cardTitle).toBeInTheDocument();
  expect(price).toBeInTheDocument();
});
