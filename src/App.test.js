import { render, screen } from '@testing-library/react';
import App from './App';

test('mom and dad buttons link to the celtics page', () => {
  render(<App />);
  expect(screen.getByText('mom')).toHaveAttribute('href', '#/celtics');
  expect(screen.getByText('dad')).toHaveAttribute('href', '#/celtics');
});

test('celtics page shows the ticket title', () => {
  window.location.hash = '#/celtics';
  render(<App />);
  expect(screen.getByText(/celtics ticket/i)).toBeInTheDocument();
  window.location.hash = '';
});
