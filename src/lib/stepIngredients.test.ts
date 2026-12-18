import { describe, it, expect } from 'vitest';
import {
  ingredientsForStep,
  moveStepRefs,
  pickOf,
  removeStepRefs,
  renamePicks,
  resolvePicks,
  scaleTargetGrams,
  stepUses,
  tidyStepIngredients,
} from './stepIngredients';

const ing = (name: string, quantity = 1, unit = 'g') => ({ name, quantity, unit });

// The live Danish rye, whose "This step needs" panel was wrong on most steps.
const RYE = [
  ing('Rye Grain', 280),
  ing('Water', 0.75, 'cup'),
  ing('Rye Flour', 2.5, 'cup'),
  ing('All purpose flour', 0.75, 'cup'),
  ing('Yeast', 10),
  ing('Seeds', 130),
];
const names = (list: { name: string }[]) => list.map((i) => i.name);

describe('ingredientsForStep', () => {
  it('needs every distinguishing word, so rye grain is not rye flour', () => {
    const step = 'Combine rye grain and water in a saucepan and bring to a boil.';
    expect(names(ingredientsForStep(step, RYE))).toEqual(['Rye Grain', 'Water']);
  });

  it('matches whole words only, so "allow" is not "all purpose flour"', () => {
    expect(ingredientsForStep('Allow the bread to cool completely before slicing.', RYE)).toEqual([]);
  });

  it('finds each flour a step names, hyphenated or not', () => {
    const step = 'Add all-purpose flour and rye flour, and knead for about 10 minutes.';
    expect(names(ingredientsForStep(step, RYE))).toEqual(['Rye Flour', 'All purpose flour']);
  });

  it('folds plurals and ignores preparation words', () => {
    const list = [ing('Eggs', 2, 'unit'), ing('Garlic, minced', 2, 'clove'), ing('Extra virgin olive oil', 2, 'tbsp')];
    const step = 'Beat the egg, then fry the garlic in the olive oil.';
    expect(names(ingredientsForStep(step, list))).toEqual(['Eggs', 'Garlic, minced', 'Extra virgin olive oil']);
  });

  it('returns nothing rather than a guess when no ingredient is named', () => {
    expect(ingredientsForStep('Cover and leave somewhere warm.', RYE)).toEqual([]);
  });
});

describe('ingredientsForStep, when a step names an ingredient short', () => {
  it('reads "flour" as the only flour in the recipe', () => {
    const list = [ing('Bread flour', 500), ing('Water', 350), ing('Salt', 10)];
    expect(names(ingredientsForStep('Add the flour and mix.', list))).toEqual(['Bread flour']);
  });

  it('reads the last words of a name, so "brown sugar" is the light brown sugar', () => {
    const list = [ing('Granulated sugar', 100), ing('Light brown sugar', 100)];
    expect(names(ingredientsForStep('Beat in the brown sugar.', list))).toEqual(['Light brown sugar']);
  });

  it('never reads a first word as the whole name', () => {
    expect(ingredientsForStep('Add the rye and stir.', [ing('Rye flour', 200)])).toEqual([]);
  });

  it('gives a step none of several that fit, rather than a guess', () => {
    const list = [ing('Bread flour', 400), ing('Whole wheat flour', 100)];
    expect(ingredientsForStep('Add the flour.', list)).toEqual([]);
  });

  it("lets the step's own section choose between several that fit", () => {
    const list = [
      { ...ing('Bread flour', 400), group: 'Dough' },
      { ...ing('Rye flour', 50), group: 'Starter' },
    ];
    expect(names(ingredientsForStep('Add the flour.', list, 'Dough'))).toEqual(['Bread flour']);
    expect(names(ingredientsForStep('Feed with the flour.', list, 'For the starter'))).toEqual(['Rye flour']);
    expect(ingredientsForStep('Add the flour.', list, 'Shaping')).toEqual([]);
  });

  it('reads a short name after a full one as the same ingredient', () => {
    const list = [ing('Bread flour', 400), ing('Rye flour', 100)];
    expect(names(ingredientsForStep('Add the rye flour, then knead the flour well.', list))).toEqual(['Rye flour']);
  });

  it('never reads a common word as a different product', () => {
    expect(ingredientsForStep('Cream the butter and sugar.', [ing('Peanut butter', 100), ing('Sugar', 100)]).map((i) => i.name)).toEqual(['Sugar']);
    expect(names(ingredientsForStep('Warm the peanut butter.', [ing('Creamy peanut butter', 100)]))).toEqual(['Creamy peanut butter']);
  });

  it("reads a gluten-free recipe's \"flour\" as its almond flour", () => {
    const list = [ing('Almond flour', 200), ing('Eggs', 2, '')];
    expect(names(ingredientsForStep('Fold in the flour.', list))).toEqual(['Almond flour']);
  });

  it('reads "the lemon" as the lemon juice, and what the step does as which part', () => {
    expect(names(ingredientsForStep('Squeeze in the lemon.', [ing('Lemon juice', 2, 'tbsp')]))).toEqual(['Lemon juice']);
    const both = [ing('Lemon juice', 2, 'tbsp'), ing('Lemon zest', 1, 'tsp')];
    expect(names(ingredientsForStep('Squeeze in the lemon.', both))).toEqual(['Lemon juice']);
    expect(names(ingredientsForStep('Grate the lemon over the batter.', both))).toEqual(['Lemon zest']);
    expect(ingredientsForStep('Add the lemon.', both)).toEqual([]);
  });

  it('reads "sugar" as the granulated sugar when the recipe has several', () => {
    expect(names(ingredientsForStep('Add the sugar.', [ing('Light brown sugar', 100), ing('Granulated sugar', 100)]))).toEqual(['Granulated sugar']);
    expect(names(ingredientsForStep('Add the sugar.', [ing('White sugar', 100), ing('Powdered sugar', 30)]))).toEqual(['White sugar']);
    // The step's section still comes first.
    const grouped = [
      { ...ing('Granulated sugar', 100), group: 'Cake' },
      { ...ing('Powdered sugar', 30), group: 'Glaze' },
    ];
    expect(names(ingredientsForStep('Whisk in the sugar.', grouped, 'Glaze'))).toEqual(['Powdered sugar']);
  });

  it('reads "the yolks" as the egg yolks', () => {
    const list = [ing('Eggs', 2, ''), ing('Egg yolks', 3, '')];
    expect(names(ingredientsForStep('Whisk the yolks with the sugar.', list))).toEqual(['Egg yolks']);
  });
});

describe('ingredientsForStep, when one name sits inside another', () => {
  it('gives "egg nog" to the eggnog, not the egg', () => {
    const list = [ing('Eggs', 2, ''), ing('Egg nog', 1, 'cup')];
    expect(names(ingredientsForStep('Pour in the egg nog.', list))).toEqual(['Egg nog']);
    expect(names(ingredientsForStep('Pour in the eggnog.', list))).toEqual(['Egg nog']);
  });

  it('counts the shorter name when the step also says it on its own', () => {
    const list = [ing('Eggs', 2, ''), ing('Egg nog', 1, 'cup')];
    expect(names(ingredientsForStep('Whisk the egg into the egg nog.', list))).toEqual(['Eggs', 'Egg nog']);
  });

  it('gives "lemon juice" to the juice, not the lemon or the zest', () => {
    const list = [ing('Lemon', 1, ''), ing('Lemon juice', 2, 'tbsp'), ing('Lemon zest', 1, 'tsp')];
    expect(names(ingredientsForStep('Stir in the lemon juice.', list))).toEqual(['Lemon juice']);
    expect(names(ingredientsForStep('Add the zest and juice of the lemon.', list.slice(1)))).toEqual(['Lemon juice', 'Lemon zest']);
  });

  it('finds each of two names that share their last word', () => {
    const list = [ing('Bread flour', 400), ing('Rye flour', 100)];
    expect(names(ingredientsForStep('Add the rye and bread flour.', list))).toEqual(['Bread flour', 'Rye flour']);
  });
});

describe('ingredientsForStep, with synonyms', () => {
  it('knows the names bakers use for the same thing', () => {
    expect(names(ingredientsForStep('Add the AP flour.', [ing('All-purpose flour', 250)]))).toEqual(['All-purpose flour']);
    expect(names(ingredientsForStep('Dust with icing sugar.', [ing("Confectioners' sugar", 30)]))).toEqual(["Confectioners' sugar"]);
    expect(names(ingredientsForStep('Mix in the levain.', [ing('Active sourdough starter', 100)]))).toEqual(['Active sourdough starter']);
  });
});

describe('a step chosen by hand', () => {
  const recipe = {
    ingredients: [ing('Bread flour', 400), ing('Water', 300), ing('Salt', 8)],
    stepIngredients: [
      { stepIndex: 0, ingredients: [{ name: 'Salt' }] },
      { stepIndex: 1, ingredients: [] },
    ],
  };

  it('uses the choice in place of the guess', () => {
    expect(names(stepUses(recipe, { index: 0, text: 'Add the flour and water.', heading: null }))).toEqual(['Salt']);
  });

  it('keeps a choice of nothing', () => {
    expect(stepUses(recipe, { index: 1, text: 'Add the flour.', heading: null })).toEqual([]);
  });

  it('guesses for a step with no choice', () => {
    expect(names(stepUses(recipe, { index: 2, text: 'Add the water.', heading: null }))).toEqual(['Water']);
  });

  it("finds a pick by its group, or by its name alone once the group is renamed", () => {
    const list = [
      { ...ing('Vanilla extract', 1), group: 'Cake' },
      { ...ing('Vanilla extract', 1), group: 'Soak' },
    ];
    expect(resolvePicks([{ name: 'vanilla extract', group: 'Soak' }], list)).toEqual([list[1]]);
    expect(resolvePicks([{ name: 'Vanilla extract', group: 'Milk soak' }], list)).toEqual(list);
    expect(pickOf(list[0])).toEqual({ name: 'Vanilla extract', group: 'Cake' });
    expect(pickOf(ing('Salt'))).toEqual({ name: 'Salt' });
  });

  it('follows an ingredient renamed in the editor', () => {
    const renamed = renamePicks(recipe.stepIngredients, { name: 'Salt' }, { name: 'Sea salt' });
    expect(renamed[0].ingredients).toEqual([{ name: 'Sea salt' }]);
  });

  it('is tidied as the recipe is saved', () => {
    const tidy = tidyStepIngredients({
      instructions: ['--- Dough ---', 'Mix.', 'Knead.', 'Rest.'],
      ingredients: [ing('Water', 300)],
      stepIngredients: [
        { stepIndex: 0, ingredients: [{ name: 'Water' }] }, // a heading, not a step
        { stepIndex: 1, ingredients: [{ name: 'Water' }, { name: 'Gone' }] },
        { stepIndex: 2, ingredients: [{ name: 'Gone' }] }, // emptied by a removal: back to the guess
        { stepIndex: 3, ingredients: [] }, // chosen as nothing: kept
        { stepIndex: 9, ingredients: [] }, // no such step
      ],
    });
    expect(tidy).toEqual([
      { stepIndex: 1, ingredients: [{ name: 'Water' }] },
      { stepIndex: 3, ingredients: [] },
    ]);
  });

  it('follows its step when steps are moved or removed', () => {
    const refs = [{ stepIndex: 0 }, { stepIndex: 1 }, { stepIndex: 2 }, { stepIndex: 3 }];
    expect(moveStepRefs(refs, 0, 2).map((r) => r.stepIndex)).toEqual([2, 0, 1, 3]);
    expect(moveStepRefs(refs, 3, 1).map((r) => r.stepIndex)).toEqual([0, 2, 3, 1]);
    expect(removeStepRefs(refs, 1).map((r) => r.stepIndex)).toEqual([0, 1, 2]);
  });
});

describe('scaleTargetGrams', () => {
  it('sums the weighed ingredients of a step in grams', () => {
    expect(scaleTargetGrams([ing('Yeast', 10), ing('Seeds', 130)])).toBe(140);
    expect(scaleTargetGrams([ing('Flour', 1, 'kg'), ing('Water', 700, 'ml')])).toBe(1700);
  });

  it('has no target when any ingredient is not weighed, rather than mixing units', () => {
    // 280 g of grain and 0.75 cup of water used to be a "280.75 g" target.
    expect(scaleTargetGrams([ing('Rye Grain', 280), ing('Water', 0.75, 'cup')])).toBeNull();
    expect(scaleTargetGrams([])).toBeNull();
  });
});
