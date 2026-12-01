/*
 * How an ingredient's amount is written.
 *
 * An ingredient may have no amount at all ("Bread, to serve"), which used to
 * be stored as an invented 1 and drawn as "1 to serve". It is null now, and
 * every surface that prints an amount goes through here so none of them draws
 * a 0, a "null", or a stray space where there is nothing to say.
 */
import type { Component } from './types';

/** A quantity scaled and rounded for reading: 0.6666 → 0.67, 2.000 → 2. */
export function scaledQuantity(quantity: number | null | undefined, scale = 1): number | null {
  if (typeof quantity !== 'number' || !Number.isFinite(quantity)) return null;
  return Number((quantity * scale).toFixed(2));
}

/** "2 tbsp", "3", or '' when the ingredient has no amount. */
export function formatAmount(ing: Pick<Component, 'quantity' | 'unit'>, scale = 1): string {
  const q = scaledQuantity(ing.quantity, scale);
  if (q === null) return '';
  return ing.unit ? `${q} ${ing.unit}` : String(q);
}

/** "2 tbsp Olive oil", or just "Bread, to serve". */
export function formatIngredient(ing: Component, scale = 1): string {
  const amount = formatAmount(ing, scale);
  return amount ? `${amount} ${ing.name}` : ing.name;
}

/*
 * Ingredient groups.
 *
 * A recipe with a cake, a soak and a topping lists vanilla three times, and a
 * flat list cannot say which is which. Each ingredient may name the heading it
 * sits under (`group`); a run of rows with the same group is one section, and
 * rows with none come first, under no heading. Every surface that prints the
 * list prints the headings from here, so they read the same everywhere.
 */

/** The group a row belongs to, or null: blank and missing are the same. */
export const groupOf = (ing: Pick<Component, 'group'>): string | null => ing.group?.trim() || null;

/** Two group names that mean the same heading: "For the topping" and "TOPPING". */
export const sameGroup = (a: string | null | undefined, b: string | null | undefined) => normaliseGroup(a) === normaliseGroup(b);

function normaliseGroup(name: string | null | undefined): string {
  return (name ?? '').trim().toLowerCase().replace(/:$/, '').replace(/^for (the )?/, '').trim();
}

export interface IngredientSection<T> {
  /** null for the rows before any heading. */
  group: string | null;
  /** Each row with its index in the stored list, which ticks and links use. */
  items: { ing: T; index: number }[];
}

/** The list as runs under their headings, in order. */
export function ingredientSections<T extends Pick<Component, 'group'>>(ingredients: T[]): IngredientSection<T>[] {
  const sections: IngredientSection<T>[] = [];
  ingredients.forEach((ing, index) => {
    const group = groupOf(ing);
    const last = sections[sections.length - 1];
    if (last && last.group === group) last.items.push({ ing, index });
    else sections.push({ group, items: [{ ing, index }] });
  });
  return sections;
}

/** Trims each group and drops the blank ones, as a list is saved. */
export function tidyGroups<T extends Component>(ingredients: T[]): T[] {
  return ingredients.map((ing) => {
    const group = groupOf(ing);
    if (group === ing.group) return ing;
    const { group: _drop, ...rest } = ing;
    void _drop;
    return (group ? { ...rest, group } : rest) as T;
  });
}

/**
 * The list as lines of text, a heading written "--- Topping ---" where a group
 * starts: how the editor's one-box editing and the AI read it.
 */
export function ingredientsAsLines<T extends Component>(ingredients: T[], line: (ing: T) => string): string[] {
  return ingredientSections(ingredients).flatMap((section) => [
    ...(section.group ? [`--- ${section.group} ---`] : []),
    ...section.items.map(({ ing }) => line(ing)),
  ]);
}
