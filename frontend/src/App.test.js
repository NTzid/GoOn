import { render, screen } from '@testing-library/react';
import App from './App';

test('renders product list', () => {
  render(<App />);
  const linkElement = screen.getByText(/Product List/i);
  expect(linkElement).toBeInTheDocument();
});
