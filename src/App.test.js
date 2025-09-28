import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CI/CD text', () => {
  render(<App />);
  const linkElement = screen.getByText(/CI\/CD Pipeline Working!/i);
  expect(linkElement).toBeInTheDocument();
});
