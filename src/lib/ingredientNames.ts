/*
 * What an ingredient's name says it is.
 *
 * Two places ask whether a name means a given ingredient: Baking Mode, reading
 * a step ("add the flour"), and the pantry, reading the cupboard ("Bread
 * flour" in, "Flour" needed). Both read names the same way, from here:
 *
 *  - Words, not spelling. The pantry used to compare with a fuzzy string
 *    search, so Malt was Salt, Ice was Rice and Buttermilk was butter.
 *  - Preparation and variety words are left off ("fresh", "chopped",
 *    "unsalted", "instant"): the step says "butter", not the label on the pack.
 *  - A short list of baking synonyms, so "AP flour" is all-purpose flour and
 *    "icing sugar" is powdered sugar, and compounds written apart are joined
 *    ("egg nog" is eggnog, not an egg).
 *  - The last word is the thing itself ("bread flour" is a flour). Some names
 *    are a different product that happens to end in a common word (peanut
 *    butter is not butter), and those never answer to the bare word. A few are
 *    different only in the cupboard: a step's "flour" may be its almond flour,
 *    but almond flour on the shelf is not the flour a recipe asks for.
 */

import { cleanText } from './recipeText';

/** Folds plurals so "eggs" meets "egg" and "potatoes" meets "potato". */
function stem(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith('oes')) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

function words(text: string): string[] {
  return cleanText(text)
    .toLowerCase()
    .replace(/['’]/g, '')
    .split(/[^a-z]+/)
    .filter(Boolean)
    .map(stem);
}

// How an ingredient is bought, prepared or sized rather than what it is. Left
// out of names and steps alike, so "2 cloves garlic, minced" meets "add the
// garlic" and "the softened butter" meets "Unsalted butter".
const PREPARATION = new Set(
  [
    'fresh', 'freshly', 'dried', 'ground', 'whole', 'large', 'small', 'medium', 'extra', 'virgin',
    'chopped', 'minced', 'diced', 'sliced', 'grated', 'crushed', 'beaten', 'softened', 'melted',
    'room', 'temperature', 'warm', 'cold', 'lukewarm', 'fine', 'finely', 'coarse', 'coarsely',
    'sifted', 'unsalted', 'salted', 'kosher', 'sea', 'optional', 'instant', 'active', 'dry', 'rapid',
    'packed', 'lightly', 'firmly', 'roughly', 'thinly', 'toasted', 'peeled', 'halved', 'cubed',
    'raw', 'organic', 'unbleached', 'bleached', 'pure', 'heaping', 'level', 'divided',
  ].map(stem),
);

// Words that join a name together but say nothing about it. Left out of names
// only: in a step, "butter and milk" must stay two things, not buttermilk.
const FILLER = new Set(
  ['plus', 'more', 'for', 'and', 'the', 'of', 'to', 'taste', 'about', 'cut', 'into', 'pieces', 'piece', 'a', 'an', 'or'].map(stem),
);

// One name for each thing a baker calls by several. Joined compounds come
// first in spirit: "egg nog" is eggnog, so it can never also be read as an egg.
const SYNONYMS: [string, string][] = [
  ['ap flour', 'all purpose flour'],
  ['plain flour', 'all purpose flour'],
  ['confectioners sugar', 'powdered sugar'],
  ['icing sugar', 'powdered sugar'],
  ['caster sugar', 'superfine sugar'],
  ['castor sugar', 'superfine sugar'],
  ['white sugar', 'granulated sugar'],
  ['sourdough starter', 'starter'],
  ['levain', 'starter'],
  ['scallion', 'green onion'],
  ['spring onion', 'green onion'],
  ['bicarbonate of soda', 'baking soda'],
  ['bicarb', 'baking soda'],
  ['corn starch', 'cornstarch'],
  ['cornflour', 'cornstarch'],
  ['corn meal', 'cornmeal'],
  ['egg nog', 'eggnog'],
  ['butter milk', 'buttermilk'],
  ['heavy whipping cream', 'heavy cream'],
  ['whipping cream', 'heavy cream'],
  ['double cream', 'heavy cream'],
];

// Names that end in a common word but are a different product. The bare word
// never stands in for them, in a step or in the pantry: "cream the butter"
// never means Peanut butter, and Oat milk in the cupboard is not Milk.
const DIFFERENT_PRODUCTS = [
  'peanut butter', 'almond butter', 'cashew butter', 'nut butter', 'seed butter', 'sunflower butter',
  'apple butter', 'cocoa butter',
  'almond milk', 'oat milk', 'soy milk', 'coconut milk', 'rice milk', 'cashew milk', 'condensed milk',
  'evaporated milk',
  'cream cheese', 'sour cream', 'ice cream', 'coconut cream',
];

// Different only in the cupboard. A gluten-free recipe's steps say "add the
// flour" and mean its almond flour; a wheat recipe's Flour is not covered by
// almond flour on the shelf.
const DIFFERENT_IN_THE_CUPBOARD = ['almond flour', 'coconut flour', 'rice flour', 'oat flour', 'chickpea flour'];

// The kind a bare word means when a recipe lists several: "add the sugar" in a
// recipe with granulated and brown sugar is the granulated.
const DEFAULT_KINDS: [string, string][] = [['sugar', 'granulated sugar']];

/** A phrase run through the same reading as the text it is matched against. */
const read = (phrase: string) => words(phrase).filter((w) => !PREPARATION.has(w));

const SYNONYM_WORDS = SYNONYMS.map(([from, to]) => ({ from: read(from), to: read(to) })).sort((a, b) => b.from.length - a.from.length);
const PRODUCT_WORDS = DIFFERENT_PRODUCTS.map(read);
const CUPBOARD_WORDS = DIFFERENT_IN_THE_CUPBOARD.map(read);
const DEFAULT_WORDS = DEFAULT_KINDS.map(([bare, kind]) => ({ bare: read(bare), kind: read(kind) }));

/** Rewrites each synonym to its one name, longest first, left to right. */
function canonical(list: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < list.length; ) {
    const hit = SYNONYM_WORDS.find(({ from }) => from.every((w, k) => list[i + k] === w));
    if (hit) {
      out.push(...hit.to);
      i += hit.from.length;
    } else {
      out.push(list[i]);
      i += 1;
    }
  }
  return out;
}

/**
 * The words that say what an ingredient is: "Bread flour, sifted" is
 * ["bread", "flour"]. Empty when the name says nothing that can be matched.
 */
export function nameWords(name: string): string[] {
  // "Garlic, minced", "Butter (softened)" and "Flour for dusting" are named
  // before the comma, the bracket or the "for".
  const core = (name ?? '').split(/[,(]|\bfor\b/i)[0];
  return canonical(read(core)).filter((w) => w.length > 1 && !FILLER.has(w));
}

/** A step's words in order, read the way names are, so the two can be lined up. */
export function textWords(text: string): string[] {
  return canonical(read(text ?? ''));
}

export const endsWith = (list: string[], tail: string[]) =>
  tail.length > 0 && tail.length <= list.length && tail.every((w, k) => list[list.length - tail.length + k] === w);

/**
 * Whether the last `length` words of a name may stand for the whole of it:
 * "flour" for Bread flour, "brown sugar" for Light brown sugar, but never
 * "butter" for Peanut butter, which is a different product. In the cupboard
 * (`inCupboard`) "flour" doesn't stand for Almond flour either.
 */
export function standsFor(name: string[], length: number, inCupboard = false): boolean {
  if (length < 1 || length > name.length) return false;
  const different = inCupboard ? [...PRODUCT_WORDS, ...CUPBOARD_WORDS] : PRODUCT_WORDS;
  return !different.some((product) => endsWith(name, product) && length < product.length);
}

/** Whether a name is the kind a bare word means among several ("granulated sugar" for "sugar"). */
export function isDefaultKind(bare: string[], name: string[]): boolean {
  return DEFAULT_WORDS.some((d) => d.bare.length === bare.length && d.bare.every((w, k) => w === bare[k]) && endsWith(name, d.kind));
}

// What an ingredient can be made from in the kitchen: Lemons give lemon juice
// and zest, Eggs give yolks and whites.
const PARTS = new Set(['juice', 'zest', 'yolk', 'white', 'peel', 'rind']);

/** The words of what a part comes from: ["lemon"] for Lemon juice, null for a name that is no part. */
export function sourceOf(name: string[]): string[] | null {
  return name.length > 1 && PARTS.has(name[name.length - 1]) ? name.slice(0, -1) : null;
}

// What a step does that says which part of the fruit it means: you squeeze
// for the juice and grate for the zest.
const PART_VERBS: Record<string, string[]> = { juice: ['squeeze'], zest: ['grate'] };

/** Whether a step's words say it wants this part ("squeeze the lemon" wants the juice). */
export function stepWantsPart(step: string[], name: string[]): boolean {
  const part = name[name.length - 1];
  return (PART_VERBS[part] ?? []).some((verb) => step.includes(verb));
}

/**
 * Whether what the pantry holds covers what a recipe needs. The same thing
 * does, and so does a generic name for a kind of it either way round (Flour
 * and Bread flour), and the whole for its part (Eggs for Egg yolks). Two named
 * kinds don't (Rye flour is not Bread flour), and neither does a different
 * product (Peanut butter is not Butter).
 */
function covers(have: string[], need: string[]): boolean {
  if (have.length === 0 || need.length === 0) return false;
  if (have.length === need.length && have.every((w, k) => w === need[k])) return true;
  const [short, long] = have.length < need.length ? [have, need] : [need, have];
  if (endsWith(long, short) && standsFor(long, short.length, true)) return true;
  const source = sourceOf(need);
  if (source) return covers(have, source);
  return false;
}

/** A test for whether the pantry has an ingredient, by its name. */
export function pantryMatcher(pantry: { name: string }[]): (ingredientName: string) => boolean {
  const held = pantry.map((item) => nameWords(item.name)).filter((w) => w.length > 0);
  return (ingredientName) => {
    const need = nameWords(ingredientName);
    return held.some((have) => covers(have, need));
  };
}
