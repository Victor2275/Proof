import { describe, it, expect } from 'vitest';
import { adjustmentPrompt, normaliseAdjustment, normaliseSubstitutions, readAdjustRecipe } from '../services/substitutionPrompt.js';

const recipe = {
  title: 'Brown butter cookies',
  servings: 12,
  ingredients: [
    { quantity: 225, unit: 'g', name: 'butter, browned' },
    { quantity: 200, unit: 'g', name: 'brown sugar' },
    { quantity: 1, unit: 'tsp', name: 'baking soda' },
    { quantity: null, unit: '', name: 'flaky salt, to finish' },
  ],
  steps: ['Brown the butter and cool it.', 'Cream with the sugar.', 'Bake at 180C for 11 minutes.'],
};

describe('the substitutions answer', () => {
  it('keeps well-formed substitutes and drops the rest', () => {
    expect(normaliseSubstitutions([{ substitute: ' Ghee ', ratio: '1:1', notes: 'Nuttier.' }, { ratio: '1:1' }, 'junk'])).toEqual([
      { substitute: 'Ghee', ratio: '1:1', notes: 'Nuttier.' },
    ]);
    expect(normaliseSubstitutions({ not: 'a list' })).toEqual([]);
  });
});

describe('the adjustment prompt', () => {
  it('numbers the lines and steps it will be answered by, and names the swap', () => {
    const prompt = adjustmentPrompt(recipe, 1, 'coconut oil');
    expect(prompt).toContain('1. 225 g butter, browned');
    expect(prompt).toContain('4. flaky salt, to finish');
    expect(prompt).toContain('3. Bake at 180C for 11 minutes.');
    expect(prompt).toContain('"coconut oil" instead of line 1 (225 g butter, browned)');
  });
});

describe('the adjustment answer', () => {
  it('keeps changes to real lines and steps, and drops numbers that point nowhere', () => {
    const out = normaliseAdjustment(
      {
        ingredients: [
          { change: 'changed', line: 1, quantity: 180, unit: 'g', name: 'coconut oil, melted', why: 'Oil is all fat' },
          { change: 'changed', line: 9, quantity: 1, unit: '', name: 'nothing', why: '' },
          { change: 'added', line: 1, quantity: 2, unit: 'tbsp', name: 'milk', why: 'Butter carries water' },
          { change: 'removed', line: 0, quantity: null, unit: '', name: '', why: '' },
        ],
        steps: [
          { change: 'changed', step: 3, text: 'Bake at 180C for 10 minutes.', why: 'Browns faster' },
          { change: 'changed', step: 2, text: 'Cream with the sugar.', why: 'unchanged' },
          { change: 'changed', step: 7, text: 'Nowhere.', why: '' },
          { change: 'added', step: 0, text: 'Melt the coconut oil.', why: '' },
        ],
        expect: 'Crisper edges, less caramel.',
      },
      recipe, 1, 'coconut oil',
    );
    expect(out.ingredients.map((c) => [c.change, c.line, c.name])).toEqual([
      ['changed', 1, 'coconut oil, melted'],
      ['added', 1, 'milk'],
    ]);
    expect(out.steps.map((c) => [c.change, c.step])).toEqual([['added', 0], ['changed', 3]]);
    expect(out.expect).toBe('Crisper edges, less caramel.');
  });

  it('always shows the swapped line, at its old amount when the answer forgot it', () => {
    const out = normaliseAdjustment({ ingredients: [], steps: [], expect: '' }, recipe, 2, 'honey');
    expect(out.ingredients).toEqual([{ change: 'changed', line: 2, quantity: 200, unit: 'g', name: 'honey', why: '' }]);
  });
});

describe('the recipe the adjustment is sent', () => {
  it('reads a bounded recipe and refuses one that is not', () => {
    expect(readAdjustRecipe(recipe)).toEqual(recipe);
    expect(readAdjustRecipe({ ...recipe, ingredients: [] })).toBeNull();
    expect(readAdjustRecipe({ ...recipe, ingredients: [{ quantity: 1 }] })).toBeNull();
    expect(readAdjustRecipe({ ...recipe, ingredients: Array(81).fill(recipe.ingredients[0]) })).toBeNull();
    expect(readAdjustRecipe('a recipe')).toBeNull();
  });
});
