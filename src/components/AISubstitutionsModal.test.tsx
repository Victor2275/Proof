import { screen, fireEvent, waitFor, within } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import AISubstitutionsModal from './AISubstitutionsModal';
import { api } from '../lib/api';
import { setAccount } from '../lib/session';
import { makeRecipe, renderScreen, signInAs } from '../test/utils';

vi.mock('../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/api')>()),
  api: {
    getAISubstitutions: vi.fn(),
    adjustForSubstitute: vi.fn(),
    // The allowance is re-read after each AI call; a read that never answers leaves the account as it is.
    me: vi.fn(() => new Promise(() => {})),
  },
}));

const recipe = makeRecipe({
  title: 'Buttermilk scones',
  ingredients: [
    { quantity: 300, unit: 'g', name: 'self-raising flour' },
    { quantity: 175, unit: 'ml', name: 'buttermilk, cold' },
    { quantity: 1, unit: 'tsp', name: 'baking soda' },
  ],
  instructions: ['--- Dough ---', 'Rub the butter into the flour.', 'Bake at 220C for 12 minutes.'],
});

const SUBS = { substitutions: [{ substitute: 'Milk + Lemon Juice', ratio: '1 cup milk + 1 tbsp lemon', notes: 'Curdles in 5 mins' }] };

const renderModal = (scale = 1) =>
  renderScreen(<AISubstitutionsModal recipe={recipe} index={1} scale={scale} onClose={() => {}} />);

/** The sheet takes focus a frame after it opens; a person is never faster than that. */
const opened = () => waitFor(() => expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement));

describe('AISubstitutionsModal Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(api.getAISubstitutions).mockReset();
    vi.mocked(api.adjustForSubstitute).mockReset();
  });

  it('explains why the AI is closed to a stranger, and asks it nothing', () => {
    renderModal();
    expect(screen.getByText(/buttermilk/i)).toBeInTheDocument();
    expect(screen.getByText(/needs an account/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Instead of/i)).not.toBeInTheDocument();
    expect(api.getAISubstitutions).not.toHaveBeenCalled();
  });

  describe('for a confirmed account', () => {
    beforeEach(() => void signInAs());
    afterEach(() => setAccount(null));

    it('asks for substitutions as it opens, by the ingredient name without its note', async () => {
      vi.mocked(api.getAISubstitutions).mockResolvedValue(SUBS);
      renderModal();
      expect(await screen.findByText('Milk + Lemon Juice')).toBeInTheDocument();
      expect(screen.getByText('Curdles in 5 mins')).toBeInTheDocument();
      expect(api.getAISubstitutions).toHaveBeenCalledWith('buttermilk', 'Buttermilk scones');
    });

    it('says so when nothing comes back, rather than drawing an empty list', async () => {
      vi.mocked(api.getAISubstitutions).mockResolvedValue({ substitutions: [] });
      renderModal();
      expect(await screen.findByText(/No substitutions came back for buttermilk/i)).toBeInTheDocument();
    });

    it('names a failure and offers the request again', async () => {
      vi.mocked(api.getAISubstitutions).mockRejectedValueOnce(new Error('The AI service is unavailable.')).mockResolvedValue(SUBS);
      renderModal();
      expect(await screen.findByRole('alert')).toHaveTextContent(/unavailable/i);
      fireEvent.click(screen.getByRole('button', { name: /try again/i }));
      expect(await screen.findByText('Milk + Lemon Juice')).toBeInTheDocument();
    });

    it('shows the recipe adjusted for a substitute the baker types', async () => {
      vi.mocked(api.getAISubstitutions).mockResolvedValue(SUBS);
      vi.mocked(api.adjustForSubstitute).mockResolvedValue({
        ingredients: [
          { change: 'changed', line: 2, quantity: 150, unit: 'g', name: 'Greek yoghurt', why: 'Thicker than buttermilk' },
          { change: 'added', line: 2, quantity: 2, unit: 'tbsp', name: 'milk', why: 'Loosens the yoghurt' },
        ],
        steps: [{ change: 'changed', step: 2, text: 'Bake at 220C for 14 minutes.', why: 'A wetter dough' }],
        expect: 'A slightly denser, tangier scone.',
      });
      renderModal(2);
      await opened();

      fireEvent.change(screen.getByLabelText('Instead of buttermilk'), { target: { value: 'Greek yoghurt' } });
      fireEvent.click(screen.getByRole('button', { name: 'Adjust' }));

      expect(await screen.findByText('A slightly denser, tangier scone.')).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'With Greek yoghurt' })).toHaveFocus();
      expect(api.adjustForSubstitute).toHaveBeenCalledWith({
        recipe: {
          title: 'Buttermilk scones',
          servings: 2,
          ingredients: recipe.ingredients.map(({ quantity, unit, name }) => ({ quantity, unit, name })),
          steps: ['Rub the butter into the flour.', 'Bake at 220C for 12 minutes.'],
        },
        line: 2,
        substitute: 'Greek yoghurt',
        ingredientName: 'buttermilk',
      });

      const list = screen.getByRole('region', { name: 'Ingredients' });
      const changed = within(list).getByText('Greek yoghurt').closest('li')!;
      // At the scale the page shows: twice the recipe.
      expect(changed).toHaveTextContent('300 g');
      expect(changed).toHaveTextContent('Was 350 ml buttermilk, cold');
      expect(within(changed).getByText('Changed')).toBeInTheDocument();
      expect(within(within(list).getByText('milk').closest('li')!).getByText('New')).toBeInTheDocument();
      expect(within(list).getByText('self-raising flour')).toBeInTheDocument();

      const method = screen.getByRole('region', { name: 'Method' });
      expect(within(method).getByText('Step 2')).toBeInTheDocument();
      expect(within(method).getByText('Bake at 220C for 14 minutes.')).toBeInTheDocument();
    });

    it('adjusts for a suggestion when it is pressed, and goes back to the suggestions', async () => {
      vi.mocked(api.getAISubstitutions).mockResolvedValue(SUBS);
      vi.mocked(api.adjustForSubstitute).mockResolvedValue({ ingredients: [], steps: [], expect: '' });
      renderModal();

      fireEvent.click(await screen.findByRole('button', { name: /Milk \+ Lemon Juice/ }));
      expect(await screen.findByText('The method stays the same.')).toBeInTheDocument();
      expect(vi.mocked(api.adjustForSubstitute).mock.calls[0][0].substitute).toBe('Milk + Lemon Juice');

      fireEvent.click(screen.getByRole('button', { name: 'Substitutes' }));
      await waitFor(() => expect(screen.getByLabelText('Instead of buttermilk')).toHaveFocus());
      // Held for the session: back is not a second request.
      expect(api.getAISubstitutions).toHaveBeenCalledTimes(1);
    });

    it('names a failed adjustment and offers it again', async () => {
      vi.mocked(api.getAISubstitutions).mockResolvedValue(SUBS);
      vi.mocked(api.adjustForSubstitute).mockRejectedValue(new Error('The AI took too long to answer.'));
      renderModal();
      fireEvent.change(screen.getByLabelText('Instead of buttermilk'), { target: { value: 'kefir' } });
      fireEvent.click(screen.getByRole('button', { name: 'Adjust' }));
      expect(await screen.findByRole('alert')).toHaveTextContent('The AI took too long to answer.');
      expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    });
  });
});
