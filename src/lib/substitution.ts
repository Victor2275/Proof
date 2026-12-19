/*
 * A recipe worked through for one substitute, as a preview.
 *
 * The server answers with the changes only (server/services/substitutionPrompt.ts):
 * lines and steps named by the 1-based numbers it was sent. Here the request
 * is built from the recipe, and the answer laid back over it so the sheet can
 * print the whole ingredient list with each change in place. Nothing is saved.
 */
import { cleanText, methodSteps } from './recipeText';
import type { Component } from './types';

export interface Substitution {
  substitute: string;
  ratio: string;
  notes: string;
}

export interface IngredientChange {
  change: 'changed' | 'added' | 'removed';
  /** The 1-based line it changes or removes; for an added line, the line it follows (0 for the top). */
  line: number;
  quantity: number | null;
  unit: string;
  name: string;
  why: string;
}

export interface StepChange {
  change: 'changed' | 'added';
  /** The 1-based step it rewrites; for an added step, the step it follows (0 for the top). */
  step: number;
  text: string;
  why: string;
}

export interface Adjustment {
  ingredients: IngredientChange[];
  steps: StepChange[];
  expect: string;
}

/** What the sheet needs of a recipe: one of the cookbook's own, or a shared one. */
export interface SubstitutionRecipe {
  _id: string;
  updatedAt?: string;
  title: string;
  servings?: number | null;
  ingredients?: Component[];
  instructions?: string[];
}

export interface AdjustRequest {
  recipe: {
    title: string;
    servings: number | null;
    ingredients: { quantity: number | null; unit: string; name: string }[];
    steps: string[];
  };
  line: number;
  substitute: string;
  ingredientName: string;
}

/** What the server is sent: the list as stored, the method's real steps in order, headings left out. */
export function adjustRequest(recipe: SubstitutionRecipe, index: number, substitute: string, ingredientName: string): AdjustRequest {
  return {
    recipe: {
      title: recipe.title,
      servings: recipe.servings ?? null,
      ingredients: (recipe.ingredients ?? []).map(({ quantity, unit, name }) => ({ quantity, unit, name: cleanText(name) })),
      steps: methodSteps(recipe.instructions).map((s) => s.text),
    },
    line: index + 1,
    substitute: substitute.trim(),
    ingredientName,
  };
}

export interface PreviewLine {
  ing: Component;
  status: 'same' | 'changed' | 'added' | 'removed';
  /** The line as the recipe has it, for a changed one. */
  was?: Component;
  why?: string;
}

/** The whole list with the changes in place: new lines after the one they follow. */
export function previewIngredients(ingredients: Component[], changes: IngredientChange[]): PreviewLine[] {
  const byLine = new Map(changes.filter((c) => c.change !== 'added').map((c) => [c.line, c]));
  const addedAfter = (line: number, group?: string): PreviewLine[] =>
    changes
      .filter((c) => c.change === 'added' && c.line === line)
      .map((c) => ({ ing: { name: c.name, quantity: c.quantity, unit: c.unit, ...(group ? { group } : {}) }, status: 'added', why: c.why }));

  const lines: PreviewLine[] = addedAfter(0, ingredients[0]?.group);
  ingredients.forEach((ing, i) => {
    const c = byLine.get(i + 1);
    if (!c) lines.push({ ing, status: 'same' });
    else if (c.change === 'removed') lines.push({ ing, status: 'removed', why: c.why });
    else lines.push({ ing: { ...ing, name: c.name, quantity: c.quantity, unit: c.unit }, status: 'changed', was: ing, why: c.why });
    lines.push(...addedAfter(i + 1, ing.group));
  });
  return lines;
}

export interface PreviewStep {
  /** "Step 4", or where a new step goes: "New, after step 3". */
  label: string;
  text: string;
  why: string;
}

/** Only the steps that change, in method order, labelled by the numbers the recipe page prints. */
export function previewSteps(changes: StepChange[]): PreviewStep[] {
  return [...changes]
    .sort((a, b) => a.step - b.step || (a.change === 'added' ? 1 : -1))
    .map((c) => ({
      label: c.change === 'changed' ? `Step ${c.step}` : c.step === 0 ? 'New first step' : `New, after step ${c.step}`,
      text: c.text,
      why: c.why,
    }));
}
