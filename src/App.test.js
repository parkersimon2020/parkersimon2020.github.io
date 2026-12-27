import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('mom and dad buttons link to the celtics page', () => {
  render(<App />);
  expect(screen.getByText('mom')).toHaveAttribute('href', '#/celtics');
  expect(screen.getByText('dad')).toHaveAttribute('href', '#/celtics');
});

test('celtics wheel always lands on the celtics ticket', () => {
  window.location.hash = '#/celtics';
  const { container } = render(<App />);
  expect(screen.getByRole('heading')).toHaveTextContent('click to spin the wheel');
  expect(screen.queryByText('celtics ticket')).not.toBeInTheDocument();
  expect(container.querySelector('.collage')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /spin the prize wheel/i }));
  expect(container.querySelector('.wheel-label.winner')).toHaveTextContent('celtics ticket');
  expect(container.querySelector('.collage')).not.toBeInTheDocument();

  fireEvent.transitionEnd(container.querySelector('.wheel svg'));

  expect(screen.getByRole('heading')).toHaveTextContent('celtics ticket');
  expect(container.querySelector('.collage')).toBeInTheDocument();
  window.location.hash = '';
});
