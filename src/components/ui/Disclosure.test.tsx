import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Disclosure } from './Disclosure';

describe('Disclosure', () => {
  it('opens and closes, saying so with aria-expanded', async () => {
    const user = userEvent.setup();
    render(
      <Disclosure summary="Show 5 more" openSummary="Show fewer">
        <a href="#pasta">Pasta</a>
      </Disclosure>,
    );
    const toggle = screen.getByRole('button', { name: 'Show 5 more' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'Show fewer' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('keeps a closed body out of reach of the keyboard and of assistive technology', async () => {
    const user = userEvent.setup();
    render(
      <Disclosure summary="More">
        <a href="#pasta">Pasta</a>
      </Disclosure>,
    );
    const body = document.getElementById(screen.getByRole('button').getAttribute('aria-controls')!)!;
    expect(body).toHaveAttribute('inert');
    expect(screen.queryByRole('link', { name: 'Pasta' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'More' }));
    expect(body).not.toHaveAttribute('inert');
    expect(screen.getByRole('link', { name: 'Pasta' })).toBeInTheDocument();
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Disclosure summary="More" open onOpenChange={onOpenChange}>
        body
      </Disclosure>,
    );
    await user.click(screen.getByRole('button', { name: 'More' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    // Still open: the owner decides.
    expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute('aria-expanded', 'true');
  });
});
