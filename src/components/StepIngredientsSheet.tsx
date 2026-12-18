import { useState } from 'react';
import type { Component } from '../lib/types';
import { ingredientSections } from '../lib/ingredients';
import { friendlyAmountText, ingredientParts } from '../lib/quantities';
import { cleanText } from '../lib/recipeText';
import { Button, Sheet } from './ui';

/*
 * Choosing a step's ingredients by hand, in the recipe editor. The list opens
 * ticked with what the step uses now, guessed or chosen. Saving makes the
 * choice the step's list, which Baking Mode and the scale then use in place
 * of the guess; "Match automatically" goes back to the guess.
 */

export interface StepIngredientsSheetProps {
  open: boolean;
  stepNumber: number | null;
  ingredients: Component[];
  /** Indices into `ingredients` the step uses now. */
  using: number[];
  /** Whether the step's list was chosen by hand, so there is a guess to go back to. */
  chosen: boolean;
  onSave: (indices: number[]) => void;
  onAutomatic: () => void;
  onClose: () => void;
}

export default function StepIngredientsSheet(props: StepIngredientsSheetProps) {
  const { open, stepNumber, onClose } = props;
  return (
    <Sheet open={open} onClose={onClose} title={stepNumber ? `Ingredients for step ${stepNumber}` : 'Ingredients for this step'} size="md" flush>
      {/* Mounted afresh each time it opens, so the ticks start from the step's list. */}
      {open ? <Picker {...props} /> : null}
    </Sheet>
  );
}

function Picker({ ingredients, using, chosen, onSave, onAutomatic, onClose }: StepIngredientsSheetProps) {
  const [ticked, setTicked] = useState(() => new Set(using));
  const toggle = (i: number) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  const sections = ingredientSections(ingredients)
    .map((s) => ({ ...s, items: s.items.filter(({ ing }) => ing.name.trim()) }))
    .filter((s) => s.items.length > 0);

  return (
    <div className="flex flex-col">
      {sections.length === 0 ? (
        <p className="p-4 text-sm text-ink-muted">No ingredients yet.</p>
      ) : (
        <ul className="flex flex-col px-4">
          {sections.flatMap(({ group, items }, s) => [
            ...(group
              ? [
                  <li key={`group-${s}`} className="font-title pb-1 pt-4 text-[1.0625rem] italic text-ink-2">
                    {group}
                  </li>,
                ]
              : []),
            ...items.map(({ ing, index }) => (
              <li key={index}>
                <label className="flex min-h-12 cursor-pointer items-center gap-3 py-2">
                  <input type="checkbox" checked={ticked.has(index)} onChange={() => toggle(index)} className="h-5 w-5 shrink-0 accent-ink" />
                  <span className="flex min-w-0 flex-1 items-baseline gap-3">
                    <span className="w-20 shrink-0 font-sans text-sm font-semibold tabular-nums">{friendlyAmountText(ing.quantity, ing.unit)}</span>
                    <span className="font-prose min-w-0">{ingredientParts(cleanText(ing.name)).name}</span>
                  </span>
                </label>
              </li>
            )),
          ])}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-end gap-2 border-t border-rule p-4">
        {chosen ? (
          <Button
            variant="ghost"
            className="mr-auto"
            onClick={() => {
              onAutomatic();
              onClose();
            }}
          >
            Match automatically
          </Button>
        ) : null}
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            onSave([...ticked].sort((a, b) => a - b));
            onClose();
          }}
        >
          Save
        </Button>
      </div>
    </div>
  );
}
