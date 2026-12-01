import type { Recipe } from './types';
import { amountForField } from './parseIngredient';
import { ingredientsAsLines } from './ingredients';

/*
 * The recipe as the AI reads it, and its answer laid over the form.
 *
 * The AI only sees what it is sent: the editor's recipe used to go as a
 * flattened list, so an imported tres leches lost its groups before the model
 * ever saw it. Groups now go as "--- Topping ---" lines, the same form the
 * prompt asks it to keep, and an amount goes as the cook would write it.
 */

/** The editor's recipe as labelled text for the restructure route. */
export function recipeForAi(recipe: Pick<Recipe, 'title' | 'description' | 'prepTime' | 'cookTime' | 'servings' | 'tags' | 'ingredients' | 'instructions' | 'labNotes'>): string {
  const line = (i: Recipe['ingredients'][number]) => [amountForField(i.quantity), i.unit, i.name].filter(Boolean).join(' ');
  return [
    `Title: ${recipe.title}`,
    `Description: ${recipe.description}`,
    `Prep: ${recipe.prepTime} minutes, Cook: ${recipe.cookTime} minutes, Servings: ${recipe.servings ?? ''}`,
    `Tags: ${(recipe.tags ?? []).join(', ')}`,
    'Ingredients:',
    ...ingredientsAsLines(recipe.ingredients ?? [], line),
    'Method:',
    ...(recipe.instructions ?? []),
    ...(recipe.labNotes ? ['Notes:', recipe.labNotes] : []),
  ].join('\n');
}

const said = (v: unknown) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);

/** The AI's answer over the form, field by field: a field it left empty never clears one the form had. */
export function mergeAiFields<T extends object>(form: T, answer: Partial<T>): T {
  const next = { ...form };
  for (const [key, value] of Object.entries(answer) as [keyof T, T[keyof T]][]) {
    if (said(value)) next[key] = value;
  }
  return next;
}
