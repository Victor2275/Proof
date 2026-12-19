import { SchemaType, type ResponseSchema } from '@google/generative-ai';

/*
 * Substitutes for an ingredient, and a recipe worked through for one of them.
 *
 * The adjustment answers with the changes only, never the whole recipe back:
 * a reply a quarter of the length arrives in a quarter of the time, and the
 * app already holds everything that stays the same. Lines and steps are
 * named by the numbers the prompt printed, and each number is checked against
 * the recipe before the answer leaves the server.
 */

export const MAX_SUBSTITUTE_CHARS = 100;
export const MAX_ADJUST_INGREDIENTS = 80;
export const MAX_ADJUST_STEPS = 60;
export const MAX_LINE_CHARS = 300;
export const MAX_STEP_CHARS = 2000;

export interface Substitution {
  substitute: string;
  ratio: string;
  notes: string;
}

export const SUBSTITUTIONS_SCHEMA: ResponseSchema = {
  type: SchemaType.ARRAY,
  items: {
    type: SchemaType.OBJECT,
    properties: {
      substitute: { type: SchemaType.STRING },
      ratio: { type: SchemaType.STRING },
      notes: { type: SchemaType.STRING },
    },
    required: ['substitute', 'ratio', 'notes'],
  },
};

export const substitutionsPrompt = (ingredient: string, recipeTitle: string) =>
  `You are a professional baker. Give 3 substitutes for "${ingredient}" in "${recipeTitle || 'this recipe'}".
For each: the substitute, the ratio to use it at, and one short sentence on how it changes the result.`;

export function normaliseSubstitutions(raw: unknown): Substitution[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((s): s is Record<string, unknown> => !!s && typeof s === 'object')
    .map((s) => ({ substitute: text(s.substitute, MAX_SUBSTITUTE_CHARS), ratio: text(s.ratio, 120), notes: text(s.notes, 400) }))
    .filter((s) => s.substitute)
    .slice(0, 5);
}

/** A recipe as the adjustment is given it: the real steps only, headings left out. */
export interface AdjustRecipe {
  title: string;
  servings: number | null;
  ingredients: { quantity: number | null; unit: string; name: string }[];
  steps: string[];
}

export interface IngredientChange {
  change: 'changed' | 'added' | 'removed';
  /** 1-based line of the recipe's list it changes or removes; for an added line, the line it follows (0 for the top). */
  line: number;
  quantity: number | null;
  unit: string;
  name: string;
  why: string;
}

export interface StepChange {
  change: 'changed' | 'added';
  /** 1-based step it rewrites; for an added step, the step it follows (0 for the top). */
  step: number;
  text: string;
  why: string;
}

export interface Adjustment {
  ingredients: IngredientChange[];
  steps: StepChange[];
  /** How the result will differ, in a sentence or two. */
  expect: string;
}

export const ADJUSTMENT_SCHEMA: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    ingredients: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          change: { type: SchemaType.STRING, format: 'enum', enum: ['changed', 'added', 'removed'] },
          line: { type: SchemaType.INTEGER },
          quantity: { type: SchemaType.NUMBER, nullable: true },
          unit: { type: SchemaType.STRING },
          name: { type: SchemaType.STRING },
          why: { type: SchemaType.STRING },
        },
        required: ['change', 'line', 'quantity', 'unit', 'name', 'why'],
      },
    },
    steps: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          change: { type: SchemaType.STRING, format: 'enum', enum: ['changed', 'added'] },
          step: { type: SchemaType.INTEGER },
          text: { type: SchemaType.STRING },
          why: { type: SchemaType.STRING },
        },
        required: ['change', 'step', 'text', 'why'],
      },
    },
    expect: { type: SchemaType.STRING },
  },
  required: ['ingredients', 'steps', 'expect'],
};

const amount = (ing: AdjustRecipe['ingredients'][number]) =>
  [ing.quantity ?? '', ing.unit, ing.name].filter((part) => part !== '').join(' ');

export function adjustmentPrompt(recipe: AdjustRecipe, line: number, substitute: string): string {
  const swapped = recipe.ingredients[line - 1];
  return `You are a professional baker adjusting a recipe for a substitution.

RECIPE: ${recipe.title || 'Untitled'}${recipe.servings ? `, serves ${recipe.servings}` : ''}

INGREDIENTS
${recipe.ingredients.map((ing, i) => `${i + 1}. ${amount(ing)}`).join('\n')}

METHOD
${recipe.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

The baker will use "${substitute}" instead of line ${line} (${amount(swapped)}).

Work out every change the swap needs, and nothing else:
- Line ${line} itself: "changed", with the substitute's name and the amount to use it at.
- Other lines the swap forces to change (less liquid, more leavening, an acid to activate soda):
  "changed" with the new amount, "removed", or "added" after the line it belongs beside.
- Steps whose wording, time or temperature must change: "changed", with the whole step rewritten
  in the recipe's own voice. A new step the swap needs: "added", after the step it follows.
- Leave out every line and step that stays the same.
- quantity is a number, or null when the line has no amount; unit as the recipe writes it, "" for a count.
- why: a few words on the reason for that change.
- expect: one or two plain sentences on how the result will differ (texture, flavour, rise, browning).`;
}

/** The answer, held to the recipe it was asked about: bad numbers and empty lines are dropped. */
export function normaliseAdjustment(raw: unknown, recipe: AdjustRecipe, line: number, substitute: string): Adjustment {
  const body = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const lines = recipe.ingredients.length;
  const steps = recipe.steps.length;

  const seen = new Set<number>();
  const ingredients: IngredientChange[] = [];
  for (const item of list(body.ingredients)) {
    const change = item.change === 'added' || item.change === 'removed' ? item.change : 'changed';
    const at = Math.trunc(Number(item.line));
    const name = text(item.name, MAX_LINE_CHARS);
    if (change === 'added' ? !(at >= 0 && at <= lines) : !(at >= 1 && at <= lines)) continue;
    if (change !== 'removed' && !name) continue;
    if (change !== 'added') {
      // One change per line: a second answer for the same line contradicts the first.
      if (seen.has(at)) continue;
      seen.add(at);
    }
    const quantity = typeof item.quantity === 'number' && Number.isFinite(item.quantity) && item.quantity > 0 ? item.quantity : null;
    ingredients.push({ change, line: at, quantity, unit: text(item.unit, 20), name, why: text(item.why, 200) });
  }

  // The line being swapped always shows the swap, at its old amount if the model forgot it.
  if (!seen.has(line)) {
    const swapped = recipe.ingredients[line - 1];
    ingredients.unshift({ change: 'changed', line, quantity: swapped.quantity, unit: swapped.unit, name: substitute, why: '' });
  }

  const rewritten = new Set<number>();
  const stepChanges: StepChange[] = [];
  for (const item of list(body.steps)) {
    const change = item.change === 'added' ? 'added' : 'changed';
    const at = Math.trunc(Number(item.step));
    const stepText = text(item.text, MAX_STEP_CHARS);
    if (!stepText) continue;
    if (change === 'added' ? !(at >= 0 && at <= steps) : !(at >= 1 && at <= steps)) continue;
    if (change === 'changed') {
      if (rewritten.has(at) || stepText === recipe.steps[at - 1]) continue;
      rewritten.add(at);
    }
    stepChanges.push({ change, step: at, text: stepText, why: text(item.why, 200) });
  }

  return {
    ingredients: ingredients.slice(0, 30),
    steps: stepChanges.sort((a, b) => a.step - b.step).slice(0, 30),
    expect: text(body.expect, 600),
  };
}

/** The request's recipe, bounded, or null when it is not one. */
export function readAdjustRecipe(raw: unknown): AdjustRecipe | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.ingredients) || !Array.isArray(r.steps)) return null;
  if (r.ingredients.length === 0 || r.ingredients.length > MAX_ADJUST_INGREDIENTS || r.steps.length > MAX_ADJUST_STEPS) return null;
  const ingredients = r.ingredients.map((ing) => {
    const i = (ing && typeof ing === 'object' ? ing : {}) as Record<string, unknown>;
    return {
      quantity: typeof i.quantity === 'number' && Number.isFinite(i.quantity) ? i.quantity : null,
      unit: text(i.unit, 20),
      name: text(i.name, MAX_LINE_CHARS),
    };
  });
  if (ingredients.some((ing) => !ing.name)) return null;
  const servings = typeof r.servings === 'number' && r.servings > 0 && r.servings < 1000 ? r.servings : null;
  return {
    title: text(r.title, 120),
    servings,
    ingredients,
    steps: r.steps.map((s) => text(s, MAX_STEP_CHARS)).filter(Boolean),
  };
}

function list(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter((v): v is Record<string, unknown> => !!v && typeof v === 'object') : [];
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}
