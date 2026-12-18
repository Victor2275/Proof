import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { useLocation } from 'react-router-dom';
import LandingPage from './LandingPage';
import { renderScreen } from '../test/utils';

function Where() {
  return <output data-testid="where">{useLocation().pathname}</output>;
}

const render = () =>
  renderScreen(
    <>
      <LandingPage />
      <Where />
    </>,
    { route: '/welcome' },
  );

beforeEach(() => localStorage.clear());

describe('the landing page', () => {
  it('says what the app does in a cook’s words, over a real loaf', () => {
    render();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Your recipes, and what happened each time you made them.' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'A loaf of Danish rye bread on a board, three slices cut' })).toHaveAttribute('src', '/landing/danish-rye.webp');
    expect(screen.queryByText(/pattern running/)).not.toBeInTheDocument();
  });

  it('asks for something different at the top and at the foot, with the promise as a sentence', () => {
    render();
    const open = screen.getByRole('button', { name: 'Open my cookbook' });
    const add = screen.getByRole('button', { name: 'Add your first recipe' });
    for (const b of [open, add]) {
      expect(b).toHaveClass('bg-accent');
      expect(b.querySelector('svg')).toBeNull();
    }
    expect(screen.getByText('No account. It stays on your phone.')).toBeInTheDocument();
  });

  it('shows a recipe with a bake note on it, rather than describing one', () => {
    render();
    expect(screen.getByRole('img', { name: /example recipe page.*next time.*Proof an hour longer/i })).toBeInTheDocument();
  });

  it('shows what else it does inside the example, not as a strip of features', () => {
    render();
    const example = screen.getByRole('img', { name: /example recipe page/i });
    expect(example).toHaveAccessibleName(/private to this device/i);
    expect(example).toHaveAccessibleName(/a timer on the time/i);
    expect(screen.queryByRole('heading', { name: 'Timers in every step' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'What else it does' })).not.toBeInTheDocument();
  });

  it('logs four bakes and stamps the one real best', () => {
    render();
    const example = screen.getByRole('img', { name: /example recipe page/i });
    expect(example).toHaveAccessibleName(/four bakes.*the third is the best/i);
    expect(example.textContent).toContain('Rushed the proof. Flat.');
  });

  it('enters the app and remembers that it has been seen', async () => {
    const user = userEvent.setup();
    render();
    await user.click(screen.getByRole('button', { name: 'Open my cookbook' }));
    expect(localStorage.getItem('hasVisited')).toBe('true');
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/);
  });

  it('opens a new recipe from the foot', async () => {
    const user = userEvent.setup();
    render();
    await user.click(screen.getByRole('button', { name: 'Add your first recipe' }));
    expect(localStorage.getItem('hasVisited')).toBe('true');
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/new$/);
  });
});
