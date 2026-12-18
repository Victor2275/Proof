/*
 * Which ingredients a step uses.
 *
 * Baking Mode prints "You need" under each step, and the Bluetooth scale
 * auto-advances when the weight of those ingredients is on it. Both are only
 * worth having if the list is right.
 *
 * A baker can choose a step's ingredients by hand in the editor
 * (`recipe.stepIngredients`), and that choice replaces the guess. Otherwise the
 * step is read, in two passes over its words (names are read as
 * lib/ingredientNames.ts reads them):
 *
 *  1. Whole names, longest first. A name claims the words it covers, so "egg
 *     nog" in a step is the eggnog's and cannot also be the egg's; the egg
 *     counts only if the step names it again on its own.
 *  2. Short names. The last words of a name stand for it ("flour" for Bread
 *     flour, "brown sugar" for Light brown sugar), and so does what a part
 *     comes from ("the lemon" for Lemon juice), when only one ingredient fits.
 *     When several do, the step's own section decides, then what the step
 *     does ("squeeze" wants the juice, "grate" the zest), then the kind a bare
 *     word means ("sugar" is the granulated); when that still leaves more than
 *     one, the step gets none of them. A short name that fits an ingredient the
 *     step already named refers back to it.
 *
 * When nothing qualifies the panel shows nothing: an empty list is honest, a
 * guessed one sends a baker for the wrong bag.
 */

import { gramsOf } from './bakersMath';
import { groupOf, sameGroup } from './ingredients';
import { isDefaultKind, nameWords, sourceOf, standsFor, stepWantsPart, textWords } from './ingredientNames';
import { methodSteps } from './recipeText';
import type { StepIngredients, StepPick } from './types';

interface Ingredient {
  name: string;
  quantity: number | null;
  unit: string;
  group?: string;
}

/** Every place `tail` occurs in `list` with none of its words claimed yet. */
function runsAt(list: string[], claimed: boolean[], tail: string[]): number[] {
  const at: number[] = [];
  for (let i = 0; i + tail.length <= list.length; i++) {
    if (tail.every((w, k) => list[i + k] === w && !claimed[i + k])) at.push(i);
  }
  return at;
}

/**
 * The ingredients a step names. When the same ingredient is listed under more
 * than one group — vanilla for the cake, the soak and the cream — the step's
 * own section decides which: a step under "Whipped cream" takes the whipped
 * cream's vanilla, a step under no heading the ungrouped one. Only repeats are
 * narrowed; an ingredient listed once always counts.
 */
export function ingredientsForStep<T extends Ingredient>(stepText: string, ingredients: T[], section: string | null = null): T[] {
  const step = textWords(stepText);
  const claimed = step.map(() => false);
  const claim = (from: number, length: number) => {
    for (let k = 0; k < length; k++) claimed[from + k] = true;
  };

  // Ingredients that read the same ("vanilla extract" twice) are one name here.
  const names = new Map<string, { words: string[]; items: T[] }>();
  for (const ing of ingredients) {
    const words = nameWords(ing.name ?? '');
    if (!words.length) continue;
    const key = words.join(' ');
    const entry = names.get(key) ?? { words, items: [] };
    entry.items.push(ing);
    names.set(key, entry);
  }
  const byLength = [...names.entries()].sort((a, b) => b[1].words.length - a[1].words.length);
  const matched = new Set<string>();

  // 1. Whole names, written together, longest first.
  for (const [key, { words }] of byLength) {
    const at = runsAt(step, claimed, words);
    if (!at.length) continue;
    at.forEach((i) => claim(i, words.length));
    matched.add(key);
  }
  // ...then written apart ("the yolks of the eggs"), as long as one of the
  // words is the step's own and not inside a name already found.
  for (const [key, { words }] of byLength) {
    if (matched.has(key) || words.length < 2) continue;
    const spots = words.map((w) => step.findIndex((s, i) => s === w && !claimed[i]));
    const anywhere = words.every((w) => step.includes(w));
    if (!anywhere || spots.every((i) => i === -1)) continue;
    spots.forEach((i) => i !== -1 && claim(i, 1));
    matched.add(key);
  }

  // 2. Short names, read left to right: the last words of a longer name, or
  //    what a part comes from ("squeeze the lemon" for Lemon juice).
  const shortNames = (words: string[]): string[][] => {
    const forms: string[][] = [];
    for (let length = words.length - 1; length >= 1; length--) if (standsFor(words, length)) forms.push(words.slice(-length));
    const source = sourceOf(words);
    if (source) for (let length = source.length; length >= 1; length--) forms.push(source.slice(-length));
    return forms;
  };
  for (let i = 0; i < step.length; i++) {
    if (claimed[i]) continue;
    let best: { length: number; keys: string[] } | null = null;
    for (const [key, { words }] of names) {
      const length = Math.max(0, ...shortNames(words).filter((form) => form.every((w, k) => step[i + k] === w && !claimed[i + k])).map((form) => form.length));
      if (!length || (best && length < best.length)) continue;
      if (!best || length > best.length) best = { length, keys: [key] };
      else best.keys.push(key);
    }
    if (!best) continue;
    const said = step.slice(i, i + best.length);
    claim(i, best.length);
    // "Add the rye flour, then knead the flour": the second flour is the rye.
    if (best.keys.some((key) => matched.has(key))) continue;
    // Several fit: the step's section, then what the step does ("squeeze" is
    // the juice), then the kind the bare word means ("sugar" is granulated).
    let fits = best.keys;
    const prefer = (test: (key: string) => boolean) => {
      const kept = fits.filter(test);
      if (fits.length > 1 && kept.length > 0) fits = kept;
    };
    prefer((key) => names.get(key)!.items.some((ing) => sameGroup(groupOf(ing), section)));
    prefer((key) => stepWantsPart(step, names.get(key)!.words));
    prefer((key) => isDefaultKind(said, names.get(key)!.words));
    if (fits.length === 1) matched.add(fits[0]);
  }

  const keyOf = (ing: T) => nameWords(ing.name ?? '').join(' ');
  const found = ingredients.filter((ing) => matched.has(keyOf(ing)));
  return found.filter((ing) => {
    const same = found.filter((other) => keyOf(other) === keyOf(ing));
    if (same.length < 2 || !same.some((other) => sameGroup(groupOf(other), section))) return true;
    return sameGroup(groupOf(ing), section);
  });
}

/* ── Chosen by hand ─────────────────────────────────────────────────── */

const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** How a step remembers an ingredient: by name, and by group where the list repeats it. */
export function pickOf(ing: Pick<Ingredient, 'name' | 'group'>): StepPick {
  const group = groupOf(ing);
  return group ? { name: ing.name, group } : { name: ing.name };
}

/**
 * The ingredients a hand-made choice names, in the list's order. A pick finds
 * the row with its name in its group; if the group has since been renamed, it
 * finds the rows with its name in any group. A pick whose ingredient is gone
 * finds nothing.
 */
export function resolvePicks<T extends Pick<Ingredient, 'name' | 'group'>>(picks: StepPick[], ingredients: T[]): T[] {
  return ingredients.filter((ing) =>
    picks.some((pick) => {
      if (!sameName(pick.name, ing.name ?? '')) return false;
      if (sameGroup(pick.group, groupOf(ing))) return true;
      return !ingredients.some((other) => sameName(pick.name, other.name ?? '') && sameGroup(pick.group, groupOf(other)));
    }),
  );
}

/** The choices after an ingredient is renamed or moved to another group in the editor: its picks follow it. */
export function renamePicks(
  choices: StepIngredients[] | undefined,
  from: Pick<Ingredient, 'name' | 'group'>,
  to: Pick<Ingredient, 'name' | 'group'>,
): StepIngredients[] {
  const renamed = pickOf(to);
  return (choices ?? []).map((choice) => ({
    ...choice,
    ingredients: choice.ingredients.map((pick) =>
      sameName(pick.name, from.name ?? '') && sameGroup(pick.group, groupOf(from)) ? renamed : pick,
    ),
  }));
}

/** The hand-made choice for a step, if the baker made one. */
export function choiceFor(recipe: { stepIngredients?: StepIngredients[] }, stepIndex: number): StepIngredients | undefined {
  return recipe.stepIngredients?.find((s) => s.stepIndex === stepIndex);
}

/** What a step uses: the baker's choice where there is one, the guess otherwise. */
export function stepUses<T extends Ingredient>(
  recipe: { ingredients: T[]; stepIngredients?: StepIngredients[] },
  step: { index: number; text: string; heading: string | null },
): T[] {
  const choice = choiceFor(recipe, step.index);
  return choice ? resolvePicks(choice.ingredients, recipe.ingredients) : ingredientsForStep(step.text, recipe.ingredients, step.heading);
}

/**
 * The choices as a recipe is saved: one per real step, each pick naming an
 * ingredient the list still has. A choice of nothing is kept — the baker said
 * the step needs nothing — but one emptied by removing its ingredients goes
 * back to the guess.
 */
export function tidyStepIngredients(recipe: { instructions: string[]; ingredients: Ingredient[]; stepIngredients?: StepIngredients[] }): StepIngredients[] {
  const real = new Set(methodSteps(recipe.instructions).map((s) => s.index));
  const seen = new Set<number>();
  return (recipe.stepIngredients ?? []).flatMap((choice) => {
    if (!real.has(choice.stepIndex) || seen.has(choice.stepIndex)) return [];
    seen.add(choice.stepIndex);
    const kept = choice.ingredients.filter((pick) => resolvePicks([pick], recipe.ingredients).length > 0);
    if (choice.ingredients.length > 0 && kept.length === 0) return [];
    return [{ stepIndex: choice.stepIndex, ingredients: kept }];
  });
}

/** Step references after the step at `from` moves to `to`: the ones between shift by one. */
export function moveStepRefs<R extends { stepIndex: number }>(refs: R[] | undefined, from: number, to: number): R[] {
  return (refs ?? []).map((ref) => {
    if (ref.stepIndex === from) return { ...ref, stepIndex: to };
    if (from < to && ref.stepIndex > from && ref.stepIndex <= to) return { ...ref, stepIndex: ref.stepIndex - 1 };
    if (from > to && ref.stepIndex >= to && ref.stepIndex < from) return { ...ref, stepIndex: ref.stepIndex + 1 };
    return ref;
  });
}

/** Step references after the step at `index` is removed: its own go with it. */
export function removeStepRefs<R extends { stepIndex: number }>(refs: R[] | undefined, index: number): R[] {
  return (refs ?? []).filter((ref) => ref.stepIndex !== index).map((ref) => (ref.stepIndex > index ? { ...ref, stepIndex: ref.stepIndex - 1 } : ref));
}

/**
 * The weight the scale should reach for a step, in grams — or null when any
 * ingredient the step uses is not weighed. The old target summed quantities in
 * whatever unit they came in ("assume grams"), so a step needing 280 g of grain
 * and 2.5 cups of flour asked the scale for 282.5 g and auto-advanced on it.
 */
export function scaleTargetGrams(ingredients: { name?: string; quantity?: number | null; unit?: string }[]): number | null {
  if (ingredients.length === 0) return null;
  let total = 0;
  for (const ing of ingredients) {
    const grams = gramsOf(ing);
    if (grams === null) return null;
    total += grams;
  }
  return Math.round(total);
}
