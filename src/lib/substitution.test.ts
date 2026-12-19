import { describe, it, expect } from 'vitest';
import { adjustRequest, previewIngredients, previewSteps } from './substitution';
import { makeRecipe } from '../test/utils';

const ingredients = [
  { quantity: 250, unit: 'g', name: 'flour', group: 'Dough' },
  { quantity: 113, unit: 'g', name: 'butter', group: 'Dough' },
  { quantity: 1, unit: 'tsp', name: 'vanilla', group: 'Glaze' },
];

describe('the request for an adjustment', () => {
  it('sends the list as stored, the real steps without headings, and the 1-based line', () => {
    const recipe = makeRecipe({ ingredients, instructions: ['--- Dough ---', 'Mix.', '', 'Bake.'] });
    expect(adjustRequest(recipe, 1, ' coconut oil ', 'butter')).toEqual({
      recipe: {
        title: 'Country Sourdough',
        servings: 2,
        ingredients: ingredients.map(({ quantity, unit, name }) => ({ quantity, unit, name })),
        steps: ['Mix.', 'Bake.'],
      },
      line: 2,
      substitute: 'coconut oil',
      ingredientName: 'butter',
    });
  });
});

describe('the preview of the ingredient list', () => {
  it('lays each change over its line, and puts a new line after the one it follows, in its group', () => {
    const lines = previewIngredients(ingredients, [
      { change: 'changed', line: 2, quantity: 90, unit: 'g', name: 'coconut oil', why: 'All fat' },
      { change: 'added', line: 2, quantity: 1, unit: 'tbsp', name: 'milk', why: '' },
      { change: 'removed', line: 3, quantity: null, unit: '', name: '', why: 'Clashes' },
    ]);
    expect(lines.map((l) => [l.status, l.ing.name, l.ing.group])).toEqual([
      ['same', 'flour', 'Dough'],
      ['changed', 'coconut oil', 'Dough'],
      ['added', 'milk', 'Dough'],
      ['removed', 'vanilla', 'Glaze'],
    ]);
    expect(lines[1].was).toEqual(ingredients[1]);
    expect(lines[1].ing.quantity).toBe(90);
  });

  it('puts a line added at the top first', () => {
    const lines = previewIngredients(ingredients, [{ change: 'added', line: 0, quantity: null, unit: '', name: 'lemon zest', why: '' }]);
    expect(lines[0]).toMatchObject({ status: 'added', ing: { name: 'lemon zest', group: 'Dough' } });
  });
});

describe('the preview of the method', () => {
  it('labels each change by the step number the page prints, in method order', () => {
    expect(
      previewSteps([
        { change: 'changed', step: 3, text: 'Bake 10 min.', why: '' },
        { change: 'added', step: 1, text: 'Melt the oil.', why: '' },
        { change: 'added', step: 0, text: 'Chill the bowl.', why: '' },
        { change: 'changed', step: 1, text: 'Mix gently.', why: '' },
      ]).map((s) => s.label),
    ).toEqual(['New first step', 'Step 1', 'New, after step 1', 'Step 3']);
  });
});
