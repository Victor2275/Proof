import { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Stars, StarRating } from './Stars';

describe('Stars', () => {
  it('reads as one value, and prints nothing for a bake with no rating', () => {
    const { rerender, container } = render(<Stars value={4} />);
    expect(screen.getByRole('img', { name: '4 of 5 stars' })).toBeInTheDocument();
    rerender(<Stars value={null} />);
    expect(container).toBeEmptyDOMElement();
  });
});

function Rating() {
  const [value, setValue] = useState<number | null>(null);
  return <StarRating label="Stars" value={value} onChange={setValue} />;
}

describe('StarRating', () => {
  it('is a radio group reached once, moved by the arrow keys', async () => {
    const user = userEvent.setup();
    render(<Rating />);
    expect(screen.getByRole('radiogroup', { name: 'Stars' })).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: '3 stars' }));
    expect(screen.getByRole('radio', { name: '3 stars' })).toBeChecked();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: '4 stars' })).toBeChecked();
    expect(screen.getByRole('radio', { name: '4 stars' })).toHaveFocus();
    expect(screen.getAllByRole('radio').filter((r) => r.tabIndex === 0)).toHaveLength(1);
  });

  it('clears when the chosen star is pressed again: a bake need not be rated', async () => {
    const user = userEvent.setup();
    render(<Rating />);
    await user.click(screen.getByRole('radio', { name: '2 stars' }));
    await user.click(screen.getByRole('radio', { name: '2 stars' }));
    expect(screen.getAllByRole('radio').some((r) => r.getAttribute('aria-checked') === 'true')).toBe(false);
  });

  it('is a 44px target per star', () => {
    render(<Rating />);
    for (const star of screen.getAllByRole('radio')) expect(star).toHaveClass('h-11', 'w-11');
  });
});
