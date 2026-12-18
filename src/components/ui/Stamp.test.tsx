import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stamp } from './Stamp';

describe('Stamp', () => {
  it('names the personal best, with its stars, and is pressed on only when fresh', () => {
    const { rerender } = render(<Stamp rating={4} />);
    expect(screen.getByRole('img', { name: 'Personal best' })).toHaveTextContent('Best★4');
    expect(screen.getByRole('img')).not.toHaveClass('stamp-thump');
    rerender(<Stamp rating={4} fresh />);
    expect(screen.getByRole('img')).toHaveClass('stamp-thump');
  });
});
