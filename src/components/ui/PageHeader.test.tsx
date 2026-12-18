import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PageHeader } from './PageHeader';

describe('PageHeader', () => {
  it('names the page as its one heading, with its controls beside it', () => {
    render(<PageHeader title="Bakes" subtitle="17 bakes · 6 recipes" actions={<button type="button">Log bake</button>} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Bakes' })).toBeInTheDocument();
    expect(screen.getByText('17 bakes · 6 recipes')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Log bake' })).toBeInTheDocument();
  });
});
