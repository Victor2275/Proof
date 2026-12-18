import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Sparkline } from './Sparkline';

describe('Sparkline', () => {
  it('draws nothing for fewer than three ratings', () => {
    const { container } = render(<Sparkline values={[4, 5]} label="Rye" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('carries every rating in its name, oldest first, on the stars’ own scale', () => {
    render(<Sparkline values={[2, 4, 5]} label="Rye" />);
    const chart = screen.getByRole('img', { name: 'Rye, stars over 3 bakes, oldest first: 2, 4, 5' });
    const points = chart.querySelector('polyline')!.getAttribute('points')!.split(' ').map((p) => Number(p.split(',')[1]));
    // Five stars sits at the top line, one star would be at the bottom.
    expect(points[2]).toBeCloseTo(3);
    expect(points[0]).toBeGreaterThan(points[1]);
  });
});
