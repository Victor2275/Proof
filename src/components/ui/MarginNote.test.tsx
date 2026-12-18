import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MarginNote } from './MarginNote';

describe('MarginNote', () => {
  it('is pencil, in the reading italic, with its lead', () => {
    render(<MarginNote lead="Next time">Ten minutes longer.</MarginNote>);
    const note = screen.getByText('Ten minutes longer.').closest('p')!;
    expect(note).toHaveClass('text-pencil', 'italic', 'font-prose');
    expect(note).toHaveTextContent('Next time: Ten minutes longer.');
  });

  it("wraps the note in .hand, so Settings can set it in the baker's hand", () => {
    render(<MarginNote lead="Next time">Less salt.</MarginNote>);
    expect(screen.getByText('Less salt.')).toHaveClass('hand');
  });
});
