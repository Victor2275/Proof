import { describe, it, expect } from 'vitest';
import type { Component } from './types';
import { ingredientSections, ingredientsAsLines, sameGroup, tidyGroups } from './ingredients';
import { parseIngredientBlock, parseIngredientLines } from './parseIngredient';
import { ingredientsForStep } from './stepIngredients';
import { ingredientsAsText, recipeAsText } from './share';
import { mergeAiFields, recipeForAi } from './aiRecipe';
import { makeRecipe } from '../test/utils';

/* The Sugar Spun Run tres leches: one vanilla for the cake, one for the soak, one for the cream. */
const TRES_LECHES: Component[] = [
  { name: 'large eggs, separated', quantity: 5, unit: '' },
  { name: 'vanilla extract', quantity: 1.5, unit: 'tsp' },
  { name: 'sweetened condensed milk', quantity: 14, unit: 'oz', group: 'Leches topping' },
  { name: 'heavy cream', quantity: 0.5, unit: 'cup', group: 'Leches topping' },
  { name: 'vanilla extract', quantity: 0.5, unit: 'tsp', group: 'Leches topping' },
  { name: 'heavy cream', quantity: 1.5, unit: 'cups', group: 'Whipped cream' },
  { name: 'vanilla extract', quantity: 0.5, unit: 'tsp', group: 'Whipped cream' },
  { name: 'ground cinnamon, for sprinkling', quantity: null, unit: '', group: 'Whipped cream' },
];

describe('ingredient groups', () => {
  it('reads the list as runs under their headings, keeping each row’s index', () => {
    const sections = ingredientSections(TRES_LECHES);
    expect(sections.map((s) => [s.group, s.items.map((i) => i.index)])).toEqual([
      [null, [0, 1]],
      ['Leches topping', [2, 3, 4]],
      ['Whipped cream', [5, 6, 7]],
    ]);
  });

  it('matches a heading however a recipe writes it', () => {
    expect(sameGroup('For the topping:', 'topping')).toBe(true);
    expect(sameGroup('Whipped cream', 'WHIPPED CREAM')).toBe(true);
    expect(sameGroup(null, '')).toBe(true);
    expect(sameGroup('Topping', 'Filling')).toBe(false);
  });

  it('drops a blank group as the list is saved', () => {
    const tidy = tidyGroups([
      { name: 'a', quantity: 1, unit: '', group: '  ' },
      { name: 'b', quantity: 1, unit: '', group: ' Glaze ' },
    ]);
    expect(tidy[0]).not.toHaveProperty('group');
    expect(tidy[1].group).toBe('Glaze');
  });

  it('writes and reads the list as lines, with "--- Heading ---" where a group starts', () => {
    const lines = ingredientsAsLines(TRES_LECHES, (i) => i.name);
    expect(lines.slice(0, 4)).toEqual(['large eggs, separated', 'vanilla extract', '--- Leches topping ---', 'sweetened condensed milk']);
    const back = parseIngredientLines(lines, (l) => TRES_LECHES.find((i) => i.name === l));
    expect(back.map((i) => i.group ?? null)).toEqual(TRES_LECHES.map((i) => i.group ?? null));
  });

  it('reads a pasted list whose headings are "For the …:" lines', () => {
    const rows = parseIngredientBlock('2 cups flour\nFor the glaze:\n1 cup icing sugar\n2 tbsp milk');
    expect(rows?.map((r) => [r.name, r.group ?? null])).toEqual([
      ['flour', null],
      ['icing sugar', 'Glaze'],
      ['milk', 'Glaze'],
    ]);
  });
});

describe("a step's ingredients, when the list repeats one", () => {
  it("takes the vanilla of the step's own section", () => {
    const soak = ingredientsForStep('Whisk the sweetened condensed milk, heavy cream and vanilla extract.', TRES_LECHES, 'Leches topping');
    expect(soak.map((i) => [i.name, i.group])).toEqual([
      ['sweetened condensed milk', 'Leches topping'],
      ['heavy cream', 'Leches topping'],
      ['vanilla extract', 'Leches topping'],
    ]);
    const cake = ingredientsForStep('Stir in vanilla extract.', TRES_LECHES, null);
    expect(cake).toEqual([TRES_LECHES[1]]);
  });

  it('keeps every ingredient listed once, even from another group', () => {
    // The method has no headings, the list does: the step still needs the topping's milk.
    const step = ingredientsForStep('Beat the eggs, then pour over the sweetened condensed milk.', TRES_LECHES, null);
    expect(step.map((i) => i.name)).toEqual(['large eggs, separated', 'sweetened condensed milk']);
  });
});

describe('a grouped recipe as text', () => {
  it('prints the headings when shared or copied', () => {
    const recipe = makeRecipe({ title: 'Tres Leches', ingredients: TRES_LECHES.slice(0, 3), instructions: ['Bake.'] });
    expect(recipeAsText(recipe)).toContain('- 1½ tsp vanilla extract\nLeches topping\n- 14 oz sweetened condensed milk');
    expect(ingredientsAsText(recipe)).toContain('Leches topping\n- [ ] 14 oz');
  });

  it('sends the AI its groups as heading lines, and amounts as a cook writes them', () => {
    const text = recipeForAi(makeRecipe({ title: 'Tres Leches', ingredients: TRES_LECHES, instructions: ['--- Leches topping ---', 'Whisk.'] }));
    expect(text).toContain('Ingredients:\n5 large eggs, separated\n1½ tsp vanilla extract\n--- Leches topping ---\n14 oz');
    expect(text).toContain('Method:\n--- Leches topping ---\nWhisk.');
    expect(text).not.toMatch(/undefined|null/);
  });

  it("lays the AI's answer over the form without clearing what it left empty", () => {
    const form = makeRecipe({ title: 'Cake', servings: 12, description: 'Mine.' });
    const next = mergeAiFields(form, { title: 'Tres Leches Cake', servings: null as unknown as number, description: '', tags: [] });
    expect(next).toMatchObject({ title: 'Tres Leches Cake', servings: 12, description: 'Mine.' });
  });
});
