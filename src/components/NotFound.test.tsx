import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Routes, Route, useLocation } from 'react-router-dom';
import NotFound from './NotFound';
import { renderScreen } from '../test/utils';

function Where() {
  const { pathname, search } = useLocation();
  return <div data-testid="where">{pathname + search}</div>;
}

describe('404', () => {
  it("says the page isn't in this book and hands a search to the cookbook", async () => {
    const user = userEvent.setup();
    renderScreen(
      <>
        <Routes>
          <Route path="/nope" element={<NotFound />} />
          <Route path="*" element={null} />
        </Routes>
        <Where />
      </>,
      { route: '/nope' },
    );
    expect(screen.getByRole('heading', { level: 1, name: "That page isn't in this book." })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the cookbook' })).toHaveAttribute('href', '/');
    await user.type(screen.getByRole('searchbox', { name: 'Look for a recipe' }), 'rye loaf{Enter}');
    expect(screen.getByTestId('where')).toHaveTextContent('/?q=rye%20loaf');
  });
});
