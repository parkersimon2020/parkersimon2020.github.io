import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the chewie title', () => {
  render(<App />);
  const heading = screen.getByText(/chewie/i);
  expect(heading).toBeInTheDocument();
});
