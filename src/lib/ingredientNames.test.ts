import { describe, it, expect } from 'vitest';
import { nameWords, pantryMatcher } from './ingredientNames';

const inPantry = (have: string, need: string) => pantryMatcher([{ name: have }])(need);

describe('nameWords', () => {
  it('reads what an ingredient is, without how it is prepared', () => {
    expect(nameWords('Bread flour, sifted')).toEqual(['bread', 'flour']);
    expect(nameWords('Unsalted butter (softened)')).toEqual(['butter']);
    expect(nameWords('Flour for dusting')).toEqual(['flour']);
    expect(nameWords('2 large eggs')).toEqual(['egg']);
  });

  it('writes synonyms and split compounds one way', () => {
    expect(nameWords('Plain flour')).toEqual(nameWords('AP flour'));
    expect(nameWords('Icing sugar')).toEqual(nameWords("Confectioners' sugar"));
    expect(nameWords('Egg nog')).toEqual(['eggnog']);
    expect(nameWords('Corn starch')).toEqual(['cornstarch']);
  });
});

describe('pantryMatcher', () => {
  it('matches words, not spelling', () => {
    expect(inPantry('Malt', 'Salt')).toBe(false);
    expect(inPantry('Rice', 'Ice')).toBe(false);
    expect(inPantry('Baking soda', 'Baking powder')).toBe(false);
    expect(inPantry('Cornstarch', 'Corn')).toBe(false);
    expect(inPantry('Buttermilk', 'Butter')).toBe(false);
    expect(inPantry('Egg nog', 'Egg')).toBe(false);
    expect(inPantry('Eggs', 'egg')).toBe(true);
  });

  it('lets a generic name and a kind of it cover each other', () => {
    expect(inPantry('Bread flour', 'Flour')).toBe(true);
    expect(inPantry('Flour', 'Bread flour')).toBe(true);
    expect(inPantry('Sugar', 'Light brown sugar')).toBe(true);
  });

  it('does not let two named kinds stand in for each other', () => {
    expect(inPantry('Rye flour', 'Bread flour')).toBe(false);
    expect(inPantry('Brown sugar', 'Powdered sugar')).toBe(false);
  });

  it('lets the whole cover its parts, not the other way round', () => {
    expect(inPantry('Eggs', 'Egg yolks')).toBe(true);
    expect(inPantry('Eggs', 'Egg whites')).toBe(true);
    expect(inPantry('Lemons', 'Lemon juice')).toBe(true);
    expect(inPantry('Lemon juice', 'Lemon')).toBe(false);
  });

  it('ignores variety words', () => {
    expect(inPantry('Salted butter', 'Unsalted butter')).toBe(true);
    expect(inPantry('Instant yeast', 'Active dry yeast')).toBe(true);
  });

  it('never takes a different product for the common word', () => {
    expect(inPantry('Peanut butter', 'Butter')).toBe(false);
    expect(inPantry('Butter', 'Peanut butter')).toBe(false);
    expect(inPantry('Oat milk', 'Milk')).toBe(false);
    expect(inPantry('Milk', 'Sweetened condensed milk')).toBe(false);
    expect(inPantry('Almond flour', 'Flour')).toBe(false);
    expect(inPantry('Peanut butter', 'Creamy peanut butter')).toBe(true);
  });

  it('knows synonyms', () => {
    expect(inPantry('Plain flour', 'All-purpose flour')).toBe(true);
    expect(inPantry('Icing sugar', 'Powdered sugar')).toBe(true);
  });

  it('has nothing when the pantry is empty', () => {
    expect(pantryMatcher([])('Flour')).toBe(false);
  });
});
