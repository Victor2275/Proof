import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LetterRail } from './LetterRail';

describe('LetterRail', () => {
  it('links each letter that has entries, prints the rest pale, and jumps', async () => {
    const user = userEvent.setup();
    const onJump = vi.fn();
    render(<LetterRail letters={['A', 'C']} idFor={(l) => `i-${l}`} onJump={onJump} />);
    expect(screen.getByRole('navigation', { name: 'Jump to a letter' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'C' })).toHaveAttribute('href', '#i-C');
    expect(screen.queryByRole('link', { name: 'B' })).not.toBeInTheDocument();
    expect(screen.getByText('B')).toHaveAttribute('aria-hidden', 'true');
    await user.click(screen.getByRole('link', { name: 'C' }));
    expect(onJump).toHaveBeenCalledWith('C');
  });

  it('is a 44px column', () => {
    render(<LetterRail letters={['A']} idFor={(l) => l} onJump={() => undefined} />);
    expect(screen.getByRole('navigation')).toHaveClass('w-11');
  });
});
