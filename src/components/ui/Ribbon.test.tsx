import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Ribbon } from './Ribbon';

describe('Ribbon', () => {
  it('is decoration the card names, hidden from assistive technology', () => {
    const { container } = render(<Ribbon />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });
});
