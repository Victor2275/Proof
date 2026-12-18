import { screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import RecipeEditor from './RecipeEditor';
import { ToastProvider } from './ui';
import { api } from '../lib/api';
import { repo } from '../lib/repo';
import { setAccount } from '../lib/session';
import { makeRecipe, renderScreen, seed, signInAs } from '../test/utils';
import { readRecipeDraft, saveRecipeDraft } from '../lib/recipeDraft';

vi.mock('../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/api')>()),
  api: {
    extractRecipe: vi.fn(),
    restructureRecipe: vi.fn(),
    readRecipePhoto: vi.fn(),
    // The allowance is re-read after each AI call; a read that never answers leaves the account as it is.
    me: vi.fn(() => new Promise(() => {})),
    getMyPublications: vi.fn().mockResolvedValue({ items: [] }),
  },
}));

// react-image-crop wants one.
(globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

const renderNew = async () => {
  const utils = renderScreen(<RecipeEditor />, { route: '/new', path: '/new' });
  await screen.findByRole('button', { name: /Create recipe/i });
  return utils;
};

const renderExisting = (id = 'r1') => renderScreen(<RecipeEditor />, { route: `/edit/${id}`, path: '/edit/:id' });

const STIR_FRY = makeRecipe({
  _id: 'r1',
  title: 'Prawn stir-fry',
  prepTime: '20 mins',
  cookTime: '1 hr 30 mins',
  servings: 4,
});

describe('RecipeEditor', () => {
  it('renders correctly for a new recipe', async () => {
    await renderNew();
    expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toBeInTheDocument();
  });

  it('opens with the import ready when New was "Paste a link or text"', async () => {
    renderScreen(<RecipeEditor />, { route: '/new?start=paste', path: '/new' });
    expect(await screen.findByRole('textbox', { name: 'Recipe URL' })).toBeInTheDocument();
  });

  it('opens on a blank page when New was "Write it"', async () => {
    await renderNew();
    expect(screen.queryByRole('textbox', { name: 'Recipe URL' })).not.toBeInTheDocument();
  });

  it('blocks submission if the title is missing', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: /Create recipe/i }));
    await new Promise((r) => setTimeout(r, 20));
    expect(await repo.getRecipes()).toHaveLength(0);
  });

  it('creates the recipe on this device and opens it', async () => {
    const user = userEvent.setup();
    await renderNew();
    await user.type(screen.getByPlaceholderText(/72-Hour Sourdough/i), 'Rye loaf');
    await user.click(screen.getByRole('button', { name: /Create recipe/i }));

    await waitFor(async () => expect((await repo.getRecipes()).map((r) => r.title)).toEqual(['Rye loaf']));
    expect(await screen.findByTestId('elsewhere')).toBeInTheDocument();
  });

  it('reports what the recipe amounts to as it is built', async () => {
    await renderNew();
    // Both counts start at nothing, and the header says so in the plural.
    expect(screen.getByText('0 ingredients · 0 steps')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Add an ingredient' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add a step' }));

    // One of each, and the header switches to the singular rather than "1 steps".
    expect(screen.getByText('1 ingredient · 1 step')).toBeInTheDocument();
  });

  it('allows adding a new ingredient dynamically', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: 'Add an ingredient' }));
    expect(screen.getAllByRole('textbox', { name: 'Ingredient 1' })).toHaveLength(1);
  });

  it('splits a pasted list into rows, each read as amount, unit and name', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: 'Add an ingredient' }));
    fireEvent.paste(screen.getByRole('textbox', { name: 'Ingredient 1' }), {
      clipboardData: { getData: () => '500 g bread flour\n1½ tsp salt\n3 eggs' },
    });
    expect(screen.getByRole('textbox', { name: 'Ingredient 3' })).toHaveValue('eggs');
    expect(screen.getByRole('textbox', { name: 'Ingredient 1' })).toHaveValue('bread flour');
    expect(screen.getByRole('textbox', { name: 'Unit 1' })).toHaveValue('g');
    expect(screen.getByRole('textbox', { name: 'Amount 2' })).toHaveValue('1½');
  });

  it('reads an amount as a cook writes it and keeps it as a number', async () => {
    const user = userEvent.setup();
    await renderNew();
    await user.type(screen.getByPlaceholderText(/72-Hour Sourdough/i), 'Scones');
    await user.click(screen.getByRole('button', { name: 'Add an ingredient' }));
    await user.type(screen.getByRole('textbox', { name: 'Amount 1' }), '2/3');
    await user.type(screen.getByRole('textbox', { name: 'Ingredient 1' }), 'cup milk');
    await user.click(screen.getByRole('button', { name: /Create recipe/i }));
    await waitFor(async () => expect((await repo.getRecipes())[0]?.ingredients[0].quantity).toBeCloseTo(2 / 3));
  });

  it('allows adding an instruction dynamically', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: 'Add a step' }));
    expect(screen.getAllByRole('textbox', { name: 'Step 1 text' })).toHaveLength(1);
  });

  it('groups ingredients under a heading, and a row moved past it joins the other group', async () => {
    await seed('recipes', [
      makeRecipe({
        _id: 'r9',
        title: 'Tres leches',
        ingredients: [
          { name: 'flour', quantity: 2, unit: 'cups' },
          { name: 'heavy cream', quantity: 0.5, unit: 'cup', group: 'Topping' },
        ],
        instructions: ['Bake.'],
      }),
    ]);
    renderExisting('r9');
    const heading = await screen.findByRole('textbox', { name: 'Heading' });
    expect(heading).toHaveValue('Topping');

    // Renaming the heading renames the group of every row under it.
    fireEvent.change(heading, { target: { value: 'Leches topping' } });
    // A new row joins the last group; a new heading starts an empty one.
    fireEvent.click(screen.getByRole('button', { name: 'Add an ingredient' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add a heading to the ingredients' }));
    expect(screen.getAllByRole('textbox', { name: 'Heading' }).map((f) => (f as HTMLInputElement).value)).toEqual(['Leches topping', '']);

    // Flour, moved down past the heading, joins the topping rather than swapping places.
    fireEvent.click(screen.getAllByRole('button', { name: /Ingredient 1/ })[0]);
    fireEvent.click(await screen.findByRole('menuitem', { name: /Move down/ }));
    expect(screen.getAllByRole('textbox', { name: 'Heading' })[0]).toHaveValue('Leches topping');
    expect(screen.getByRole('textbox', { name: 'Ingredient 1' })).toHaveValue('flour');

    // Removing a heading keeps its rows, under the group above.
    fireEvent.click(screen.getByRole('button', { name: 'Remove the heading “Leches topping”' }));
    expect(screen.getAllByRole('textbox', { name: 'Heading' })).toHaveLength(1);
  });

  it("marks a photo from another site as one that won't publish", async () => {
    await seed('recipes', [makeRecipe({ _id: 'r8', title: 'Imported', imageUrls: ['https://someblog.example/cake.jpg'], instructions: ['Bake.'] })]);
    renderExisting('r8');
    expect(await screen.findByText("Won't publish")).toBeInTheDocument();
  });

  it('keeps what the form had where the AI answered nothing', async () => {
    signInAs();
    vi.mocked(api.restructureRecipe).mockResolvedValue({ title: 'Tidied', servings: null, description: '' } as never);
    await renderNew();
    fireEvent.change(screen.getByRole('textbox', { name: 'A line about it' }), { target: { value: 'Ours.' } });
    fireEvent.click(screen.getByRole('button', { name: /Start from a link, text or a photograph/ }));
    fireEvent.change(screen.getByRole('textbox', { name: "Or paste the recipe's text" }), { target: { value: 'Cake. Flour, eggs.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Tidy it into a recipe' }));
    expect(await screen.findByDisplayValue('Tidied')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Ours.')).toBeInTheDocument();
    setAccount(null);
  });

  it('adds a heading that groups the steps after it', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: 'Add a heading to the method' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Section heading, line 1' }), { target: { value: 'The dough' } });
    expect(screen.getByRole('textbox', { name: 'Section heading, line 1' })).toHaveValue('The dough');
  });

  it('displays the URL extractor', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: /Start from a link, text or a photograph/ }));
    expect(screen.getByPlaceholderText(/allrecipes\.com/i)).toBeInTheDocument();
  });

  it('explains the AI import instead of calling it, for someone it is not open to', async () => {
    await renderNew();
    fireEvent.click(screen.getByRole('button', { name: /Start from a link, text or a photograph/ }));
    fireEvent.change(screen.getByPlaceholderText(/allrecipes\.com/i), {
      target: { value: 'https://example.com/recipe' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Read the page' }));

    expect(await screen.findByRole('dialog', { name: 'Import from a URL' })).toBeInTheDocument();
    expect(api.extractRecipe).not.toHaveBeenCalled();
  });

  describe('for a confirmed account', () => {
    beforeEach(() => void signInAs());
    afterEach(() => setAccount(null));

    it('calls extractRecipe when a URL is pasted and the button clicked', async () => {
      vi.mocked(api.extractRecipe).mockResolvedValue({ title: 'Extracted Title' });
      await renderNew();
      fireEvent.click(screen.getByRole('button', { name: /Start from a link, text or a photograph/ }));

      fireEvent.change(screen.getByPlaceholderText(/allrecipes\.com/i), {
        target: { value: 'https://example.com/recipe' },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Read the page' }));

      await waitFor(() => {
        expect(api.extractRecipe).toHaveBeenCalledWith('https://example.com/recipe');
        expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Extracted Title');
      });
    });

    it('reads a photographed page into the form', async () => {
      vi.mocked(api.readRecipePhoto).mockResolvedValue({ title: 'Grandma’s Scones', instructions: ['Rub in the butter.'] });
      renderScreen(<RecipeEditor />, { route: '/new?start=photo', path: '/new' });
      const input = await screen.findByLabelText('Photograph a page');
      fireEvent.change(input, { target: { files: [new File(['jpeg'], 'page.jpg', { type: 'image/jpeg' })] } });
      await waitFor(() => expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Grandma’s Scones'));
      expect(vi.mocked(api.readRecipePhoto).mock.calls[0][0]).toMatch(/^data:image\/jpeg;base64,/);
    });
  });

  it('explains the photograph import instead of sending it, for someone it is not open to', async () => {
    renderScreen(<RecipeEditor />, { route: '/new?start=photo', path: '/new' });
    const input = await screen.findByLabelText('Photograph a page');
    fireEvent.change(input, { target: { files: [new File(['jpeg'], 'page.jpg', { type: 'image/jpeg' })] } });
    expect(await screen.findByRole('dialog', { name: 'Photograph a page' })).toBeInTheDocument();
    expect(api.readRecipePhoto).not.toHaveBeenCalled();
  });

  it('links a sub-recipe to a step, searching rather than listing the whole library', async () => {
    const user = userEvent.setup();
    await seed('recipes', [makeRecipe({ _id: 'rec1', title: 'Frosting' }), makeRecipe({ _id: 'rec2', title: 'Ganache' })]);
    await renderNew();

    fireEvent.click(screen.getByRole('button', { name: 'Add a step' }));
    await user.click(screen.getByRole('button', { name: /Step 1: move, link or remove/ }));
    await user.click(await screen.findByRole('menuitem', { name: /Link a recipe to it/ }));

    expect(await screen.findByRole('dialog', { name: /Link a recipe to step 1/i })).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText(/Search recipes/i), 'gana');
    expect(screen.queryByRole('button', { name: 'Frosting' })).not.toBeInTheDocument();

    await user.click(await screen.findByRole('button', { name: 'Ganache' }));
    expect(await screen.findByText('Ganache')).toBeInTheDocument();
  });

  describe("a step's ingredients", () => {
    const BREAD = makeRecipe({
      _id: 'r1',
      title: 'Loaf',
      ingredients: [
        { name: 'Bread flour', quantity: 500, unit: 'g' },
        { name: 'Water', quantity: 350, unit: 'g' },
        { name: 'Salt', quantity: 10, unit: 'g' },
      ],
      instructions: ['Add the flour and water.', 'Rest.', 'Knead.'],
    });

    beforeEach(async () => {
      await seed('recipes', [BREAD]);
    });

    it('shows under each step what it uses, guessed from its words', async () => {
      renderExisting();
      expect(await screen.findByRole('button', { name: 'Ingredients for step 1: Bread flour, Water. Change' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Ingredients for step 2: none. Change' })).toBeInTheDocument();
    });

    it('saves a list chosen by hand in place of the guess', async () => {
      const user = userEvent.setup();
      renderExisting();
      await user.click(await screen.findByRole('button', { name: /^Ingredients for step 3/ }));
      const sheet = await screen.findByRole('dialog', { name: 'Ingredients for step 3' });
      await user.click(within(sheet).getByRole('checkbox', { name: /Salt/ }));
      await user.click(within(sheet).getByRole('button', { name: 'Save' }));

      expect(await screen.findByRole('button', { name: 'Ingredients for step 3: Salt, chosen by hand. Change' })).toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: /^Save$/ }));
      await screen.findByTestId('elsewhere');
      expect((await repo.getRecipe('r1'))?.stepIngredients).toEqual([{ stepIndex: 2, ingredients: [{ name: 'Salt' }] }]);
    });

    it('leaves a step automatic when its guess is saved unchanged, and can go back to the guess', async () => {
      const user = userEvent.setup();
      await seed('recipes', [{ ...BREAD, stepIngredients: [{ stepIndex: 0, ingredients: [{ name: 'Salt' }] }] }]);
      renderExisting();
      await user.click(await screen.findByRole('button', { name: 'Ingredients for step 1: Salt, chosen by hand. Change' }));
      await user.click(await screen.findByRole('button', { name: 'Match automatically' }));
      expect(await screen.findByRole('button', { name: 'Ingredients for step 1: Bread flour, Water. Change' })).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: /^Ingredients for step 2/ }));
      await user.click(within(await screen.findByRole('dialog')).getByRole('button', { name: 'Save' }));
      expect(await screen.findByRole('button', { name: 'Ingredients for step 2: none. Change' })).toBeInTheDocument();
    });

    it('carries a chosen list with its step when the steps are reordered', async () => {
      const user = userEvent.setup();
      await seed('recipes', [{ ...BREAD, stepIngredients: [{ stepIndex: 2, ingredients: [{ name: 'Salt' }] }] }]);
      renderExisting();
      await user.click(await screen.findByRole('button', { name: /Step 3: move, link or remove/ }));
      await user.click(await screen.findByRole('menuitem', { name: /Move up/ }));
      expect(await screen.findByRole('button', { name: 'Ingredients for step 2: Salt, chosen by hand. Change' })).toBeInTheDocument();
    });
  });

  it('deletes at once, with Undo, rather than asking first', async () => {
    const user = userEvent.setup();
    await seed('recipes', [STIR_FRY]);
    // The toast sits above the routes, as in the app, so it outlives the editor it came from.
    renderScreen(
      <ToastProvider>
        <Routes>
          <Route path="/edit/:id" element={<RecipeEditor />} />
          <Route path="*" element={<div data-testid="elsewhere" />} />
        </Routes>
      </ToastProvider>,
      { route: '/edit/r1' },
    );

    await user.click(await screen.findByRole('button', { name: 'More: delete' }));
    await user.click(await screen.findByRole('menuitem', { name: /Delete this recipe/ }));
    await waitFor(async () => expect(await repo.getRecipes()).toHaveLength(0));
    await user.click(await screen.findByRole('button', { name: 'Undo' }));
    await waitFor(async () => expect(await repo.getRecipes()).toHaveLength(1));
  });

  it('tidies pasted text into the form', async () => {
    signInAs();
    vi.mocked(api.restructureRecipe).mockResolvedValue({ title: 'Lemon drizzle', ingredients: [], instructions: ['Bake.'] });
    renderScreen(<RecipeEditor />, { route: '/new?start=paste', path: '/new' });
    fireEvent.change(await screen.findByRole('textbox', { name: "Or paste the recipe's text" }), {
      target: { value: 'Lemon drizzle. Bake.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tidy it into a recipe' }));
    await waitFor(() => expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Lemon drizzle'));
    setAccount(null);
  });

  /*
   * Audit #1: the editor used to render a blank form, with live Save and
   * Delete, over a recipe it had failed to load. Saving wrote the blank over
   * the real recipe.
   */
  it('offers no form, and no Save or Delete, for a recipe that is not here', async () => {
    renderExisting('missing');
    expect(await screen.findByText(/This recipe is not in the cookbook/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Save$/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Delete/i })).not.toBeInTheDocument();
  });

  it('offers no form when the recipe cannot be read, and leaves it untouched', async () => {
    await seed('recipes', [STIR_FRY]);
    const spy = vi.spyOn(repo, 'getRecipe').mockRejectedValue(new Error('blocked'));
    renderExisting();
    expect(await screen.findByText(/Couldn't open this recipe on this device/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Save$/ })).not.toBeInTheDocument();
    spy.mockRestore();
  });

  describe('resetting an existing recipe from a link', () => {
    beforeEach(async () => {
      void signInAs();
      await seed('recipes', [
        { ...STIR_FRY, labNotes: 'Less chilli next time.', sourceUrl: 'https://example.com/stir-fry', ingredients: [{ name: 'prawns', quantity: 300, unit: 'g' }] },
      ]);
    });
    afterEach(() => setAccount(null));

    it('warns first, then replaces the recipe with the page and keeps the notes', async () => {
      vi.mocked(api.extractRecipe).mockResolvedValue({ title: 'Better stir-fry', ingredients: [{ name: 'tofu', quantity: 200, unit: 'g' }] });
      renderExisting();
      await waitFor(() => expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Prawn stir-fry'));

      fireEvent.click(screen.getByRole('button', { name: /Reset from a link/ }));
      // The page it came from is filled in.
      expect(screen.getByRole('textbox', { name: 'Recipe URL' })).toHaveValue('https://example.com/stir-fry');
      fireEvent.click(screen.getByRole('button', { name: 'Reset from the page' }));

      // Nothing is read until the warning is accepted.
      expect(await screen.findByRole('dialog', { name: 'Reset this recipe?' })).toBeInTheDocument();
      expect(api.extractRecipe).not.toHaveBeenCalled();
      fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

      await waitFor(() => expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Better stir-fry'));
      expect(api.extractRecipe).toHaveBeenCalledWith('https://example.com/stir-fry');
      expect(screen.getByRole('textbox', { name: 'Ingredient 1' })).toHaveValue('tofu');
      expect(screen.queryByRole('textbox', { name: 'Ingredient 2' })).not.toBeInTheDocument();
      expect(screen.getByDisplayValue('Less chilli next time.')).toBeInTheDocument();
    });

    it('leaves the recipe alone when the warning is cancelled', async () => {
      renderExisting();
      await waitFor(() => expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Prawn stir-fry'));
      fireEvent.click(screen.getByRole('button', { name: /Reset from a link/ }));
      fireEvent.click(screen.getByRole('button', { name: 'Reset from the page' }));
      fireEvent.click(await screen.findByRole('button', { name: 'Cancel' }));

      expect(api.extractRecipe).not.toHaveBeenCalled();
      expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Prawn stir-fry');
    });
  });

  /*
   * The time fields were `type="number"` while 199 of the 203 live recipes
   * store "20 mins" / "30 mins", so the browser rendered them empty and any
   * save wiped both values.
   */
  describe('times that the library actually stores', () => {
    beforeEach(async () => {
      await seed('recipes', [STIR_FRY]);
    });

    it('shows a unit-annotated time rather than an empty field', async () => {
      renderExisting();
      await waitFor(() => expect(screen.getByLabelText('Prep time')).toHaveValue('20'));
      expect(screen.getByLabelText('Cook time')).toHaveValue('90');
    });

    it('does not wipe the times when the recipe is saved untouched', async () => {
      const user = userEvent.setup();
      renderExisting();
      await waitFor(() => expect(screen.getByLabelText('Prep time')).toHaveValue('20'));

      await user.click(screen.getByRole('button', { name: /^Save$/ }));

      await screen.findByTestId('elsewhere');
      const saved = await repo.getRecipe('r1');
      expect(saved?.prepTime).toBe('20 mins');
      expect(saved?.cookTime).toBe('1 hr 30 mins');
    });

    it('writes a retyped time back as bare minutes, the schema convention', async () => {
      const user = userEvent.setup();
      renderExisting();
      await waitFor(() => expect(screen.getByLabelText('Prep time')).toHaveValue('20'));

      const prep = screen.getByLabelText('Prep time');
      await user.clear(prep);
      await user.type(prep, '45');
      await user.click(screen.getByRole('button', { name: /^Save$/ }));

      await screen.findByTestId('elsewhere');
      expect((await repo.getRecipe('r1'))?.prepTime).toBe('45');
    });
  });

  describe('drafts', () => {
    const withToasts = (route: string) =>
      renderScreen(
        <ToastProvider>
          <Routes>
            <Route path="/new" element={<RecipeEditor />} />
            <Route path="/edit/:id" element={<RecipeEditor />} />
            <Route path="*" element={<div data-testid="elsewhere" />} />
          </Routes>
        </ToastProvider>,
        { route },
      );

    it('keeps a new recipe left unsaved, and reopens on it', async () => {
      const user = userEvent.setup();
      const first = await renderNew();
      await user.type(screen.getByPlaceholderText(/72-Hour Sourdough/i), 'Rye loaf');
      first.unmount();

      expect(readRecipeDraft('new')?.recipe.title).toBe('Rye loaf');
      await renderNew();
      expect(screen.getByPlaceholderText(/72-Hour Sourdough/i)).toHaveValue('Rye loaf');
      expect(screen.getByRole('status')).toHaveTextContent(/Unsaved draft from/);
    });

    it('forgets the draft once the recipe is saved', async () => {
      const user = userEvent.setup();
      await renderNew();
      await user.type(screen.getByPlaceholderText(/72-Hour Sourdough/i), 'Rye loaf');
      await user.click(screen.getByRole('button', { name: /Create recipe/i }));
      await screen.findByTestId('elsewhere');
      expect(readRecipeDraft('new')).toBeNull();
    });

    it('discards a draft with Undo, putting the recipe back as it was saved', async () => {
      const user = userEvent.setup();
      await seed('recipes', [STIR_FRY]);
      saveRecipeDraft('r1', { ...STIR_FRY, title: 'Prawn stir-fry, hotter' }, STIR_FRY.updatedAt);
      withToasts('/edit/r1');

      const title = await screen.findByDisplayValue('Prawn stir-fry, hotter');
      await user.click(screen.getByRole('button', { name: 'Discard draft' }));
      expect(title).toHaveValue('Prawn stir-fry');
      expect(readRecipeDraft('r1')).toBeNull();
      expect(screen.queryByRole('button', { name: 'Discard draft' })).not.toBeInTheDocument();

      await user.click(await screen.findByRole('button', { name: 'Undo' }));
      expect(title).toHaveValue('Prawn stir-fry, hotter');
      expect(readRecipeDraft('r1')?.recipe.title).toBe('Prawn stir-fry, hotter');
    });

    it('says when the recipe was saved again after the draft began', async () => {
      await seed('recipes', [{ ...STIR_FRY, updatedAt: '2026-10-25T10:00:00.000Z' }]);
      saveRecipeDraft('r1', { ...STIR_FRY, title: 'Older idea' }, '2026-10-20T10:00:00.000Z');
      withToasts('/edit/r1');
      expect(await screen.findByText(/The recipe has been saved since it was started./)).toBeInTheDocument();
    });

    it('starts afresh from a chosen start, leaving the old draft until something is typed', async () => {
      const user = userEvent.setup();
      saveRecipeDraft('new', { ...STIR_FRY, title: 'Half-written' });
      renderScreen(<RecipeEditor />, { route: '/new?start=blank', path: '/new' });
      const title = await screen.findByPlaceholderText(/72-Hour Sourdough/i);
      expect(title).toHaveValue('');
      expect(readRecipeDraft('new')?.recipe.title).toBe('Half-written');
      await user.type(title, 'B');
      expect(readRecipeDraft('new')?.recipe.title).toBe('B');
    });
  });
});
