import { screen, within } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import StarterShelf from './StarterShelf';
import { api } from '../lib/api';
import type { PublishedRecipe } from '../lib/types';
import { renderScreen } from '../test/utils';

vi.mock('../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/api')>()),
  api: { getPublished: vi.fn() },
}));

const starter = (n: number): PublishedRecipe => ({
  _id: `pub-${n}`,
  slug: `starter-${n}`,
  title: `Starter ${n}`,
  description: '',
  imageUrls: [],
  servings: null,
  difficulty: '',
  prepTime: '',
  cookTime: '',
  tags: [],
  folder: 'Bread',
  authorHandle: 'proof',
  sourceAttribution: '',
  publishedAt: '2026-12-01T00:00:00.000Z',
});

beforeEach(() => {
  vi.mocked(api.getPublished).mockResolvedValue({
    items: Array.from({ length: 8 }, (_, i) => starter(i + 1)),
    total: 8,
    offset: 0,
    limit: 8,
  });
});

describe('the starter shelf', () => {
  it('sets the featured recipes four to a row on a wide screen, two on a phone', async () => {
    renderScreen(<StarterShelf />);
    const list = await screen.findByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(8);
    expect(list).toHaveClass('grid-cols-2', 'md:grid-cols-4');
    expect(list.className).not.toMatch(/grid-cols-3/);
  });
});
