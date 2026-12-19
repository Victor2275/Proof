import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import { formatAmount, formatIngredient, ingredientSections } from '../lib/ingredients';
import { ingredientParts } from '../lib/quantities';
import { cleanText } from '../lib/recipeText';
import { usePlan } from '../lib/session';
import {
  adjustRequest,
  previewIngredients,
  previewSteps,
  type Adjustment,
  type PreviewLine,
  type Substitution,
  type SubstitutionRecipe,
} from '../lib/substitution';
import { refreshAccount } from '../lib/useAccount';
import { cn } from '../lib/cn';
import { AiAllowance, AiGateNotice } from './AiGateSheet';
import { Button, Field, Sheet, Skeleton, Tag } from './ui';

export interface AISubstitutionsModalProps {
  recipe: SubstitutionRecipe;
  /** The ingredient's index in the recipe's list. */
  index: number;
  /** The scale the page prints the list at, so the preview's amounts match it. */
  scale?: number;
  onClose: () => void;
}

/*
 * Substitutes for one ingredient, and the recipe worked through for one.
 *
 * Suggestions are asked for as the sheet opens. Pressing one, or typing any
 * substitute, shows the recipe as it would change: the whole ingredient list
 * with each change in place, the steps that change, and what to expect. It is
 * a preview; nothing is saved. Answers are held for the session, so going back
 * and forth costs no second wait (and the server's cache, no second action).
 */
const AI_QUERY = { staleTime: Infinity, gcTime: 30 * 60_000, retry: false, refetchOnWindowFocus: false } as const;

export default function AISubstitutionsModal({ recipe, index, scale = 1, onClose }: AISubstitutionsModalProps) {
  const name = ingredientParts(cleanText(recipe.ingredients?.[index]?.name ?? '')).name;
  const { can } = usePlan();
  const allowed = can('ai');
  const [choice, setChoice] = useState<string | null>(null);
  const [returned, setReturned] = useState(false);

  const suggestions = useQuery({
    queryKey: ['ai', 'substitutions', recipe.title, name],
    queryFn: async () => {
      const data = await api.getAISubstitutions(name, recipe.title);
      void refreshAccount();
      return data.substitutions ?? [];
    },
    enabled: allowed && !!name,
    ...AI_QUERY,
  });

  const adjusted = useQuery({
    queryKey: ['ai', 'adjust', recipe._id, recipe.updatedAt, index, choice?.toLowerCase()],
    queryFn: async () => {
      const data = await api.adjustForSubstitute(adjustRequest(recipe, index, choice!, name));
      void refreshAccount();
      return data;
    },
    enabled: allowed && !!choice,
    ...AI_QUERY,
  });

  return (
    <Sheet open onClose={onClose} title="Substitutes" size="md" footer={allowed ? <AiAllowance /> : undefined}>
      {!allowed ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-ink-muted">
            Swap <strong className="font-medium text-ink">{name}</strong> and see how the recipe changes.
          </p>
          <AiGateNotice feature="Substitutions" />
        </div>
      ) : choice ? (
        <Preview
          recipe={recipe}
          scale={scale}
          substitute={choice}
          query={adjusted}
          onBack={() => {
            setChoice(null);
            setReturned(true);
          }}
        />
      ) : (
        <Choose name={name} query={suggestions} focusField={returned} onChoose={setChoice} />
      )}
    </Sheet>
  );
}

interface QueryState<T> {
  data: T | undefined;
  isPending: boolean;
  error: Error | null;
  refetch: () => unknown;
}

function Choose({
  name,
  query,
  focusField,
  onChoose,
}: {
  name: string;
  query: QueryState<Substitution[]>;
  focusField: boolean;
  onChoose: (substitute: string) => void;
}) {
  const [draft, setDraft] = useState('');
  const fieldRef = useRef<HTMLInputElement>(null);

  // Back from a preview: the control that was pressed is gone, so focus lands here.
  useEffect(() => {
    if (focusField) fieldRef.current?.focus();
  }, [focusField]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim()) onChoose(draft.trim());
  };

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={submit} className="flex items-end gap-2">
        <Field
          ref={fieldRef}
          label={`Instead of ${name}`}
          placeholder="Any ingredient"
          value={draft}
          maxLength={100}
          onChange={(e) => setDraft(e.target.value)}
          className="min-w-0 flex-1"
        />
        <Button type="submit" variant="primary" disabled={!draft.trim()}>
          Adjust
        </Button>
      </form>

      <section aria-labelledby="substitute-suggestions" className="flex flex-col gap-2">
        <h3 id="substitute-suggestions" className="ui-label text-ink-2">
          Suggestions
        </h3>

        {query.isPending ? (
          <div className="flex flex-col border-t border-rule" role="status" aria-label="Finding substitutions">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-2 border-b border-rule py-3">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-full" />
              </div>
            ))}
          </div>
        ) : query.error ? (
          <Failure message={query.error.message} onRetry={query.refetch} />
        ) : query.data && query.data.length === 0 ? (
          <p className="text-sm text-ink-muted">No substitutions came back for {name}.</p>
        ) : (
          <ul className="flex flex-col border-t border-rule">
            {query.data?.map((sub) => (
              <li key={sub.substitute} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => onChoose(sub.substitute)}
                  className="pressable -mx-1.5 flex min-h-12 w-[calc(100%+0.75rem)] items-center gap-3 rounded-key px-1.5 py-3 text-left hover:bg-paper-sunk"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="font-medium text-ink">{sub.substitute}</span>
                      <span className="ui-label text-ink-muted">{sub.ratio}</span>
                    </span>
                    <span className="text-sm leading-relaxed text-ink-muted">{sub.notes}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

const TAGS: Record<Exclude<PreviewLine['status'], 'same'>, string> = {
  changed: 'Changed',
  added: 'New',
  removed: 'Left out',
};

function Preview({
  recipe,
  scale,
  substitute,
  query,
  onBack,
}: {
  recipe: SubstitutionRecipe;
  scale: number;
  substitute: string;
  query: QueryState<Adjustment>;
  onBack: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The control that opened the preview is gone; its heading takes the focus.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const lines = query.data ? previewIngredients(recipe.ingredients ?? [], query.data.ingredients) : [];
  const steps = query.data ? previewSteps(query.data.steps) : [];
  const sections = ingredientSections(lines.map((l) => l.ing));

  return (
    <div className="flex flex-col gap-5">
      <Button
        variant="ghost"
        className="-ml-3 self-start"
        onClick={onBack}
        icon={<ChevronLeft className="h-4 w-4" aria-hidden="true" />}
      >
        Substitutes
      </Button>

      <h3 ref={headingRef} tabIndex={-1} className="font-title text-2xl leading-tight text-ink focus:outline-none">
        With {substitute}
      </h3>

      {query.isPending ? (
        <div className="flex flex-col gap-3" role="status" aria-label="Adjusting the recipe">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-5 w-full" />
          ))}
        </div>
      ) : query.error ? (
        <Failure message={query.error.message} onRetry={query.refetch} />
      ) : (
        <>
          {query.data?.expect ? (
            <p className="font-prose text-[1.0625rem] leading-relaxed text-ink">{query.data.expect}</p>
          ) : null}

          <section aria-labelledby="preview-ingredients" className="flex flex-col gap-2">
            <h4 id="preview-ingredients" className="ui-label text-ink-2">
              Ingredients
            </h4>
            {sections.map((section, s) => (
              <div key={s} className="flex flex-col">
                {section.group ? <p className="font-title pb-1 pt-2 text-base text-ink">{section.group}</p> : null}
                <ul className="flex flex-col border-t border-rule">
                  {section.items.map(({ index }) => (
                    <IngredientRow key={index} line={lines[index]} scale={scale} />
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="preview-method" className="flex flex-col gap-2">
            <h4 id="preview-method" className="ui-label text-ink-2">
              Method
            </h4>
            {steps.length === 0 ? (
              <p className="text-sm text-ink-muted">The method stays the same.</p>
            ) : (
              <ol className="flex flex-col border-t border-rule">
                {steps.map((step, i) => (
                  <li key={i} className="flex flex-col gap-1 border-b border-rule py-3">
                    <span className="ui-label text-ink-2">{step.label}</span>
                    <p className="font-prose leading-relaxed text-ink">{step.text}</p>
                    {step.why ? <p className="text-sm text-ink-muted">{step.why}</p> : null}
                  </li>
                ))}
              </ol>
            )}
          </section>

          <p className="text-sm text-ink-muted">Preview only. Nothing is saved.</p>
        </>
      )}
    </div>
  );
}

function IngredientRow({ line, scale }: { line: PreviewLine; scale: number }) {
  const same = line.status === 'same';
  const removed = line.status === 'removed';
  return (
    <li className="flex items-baseline gap-3 border-b border-rule py-2.5">
      <span
        className={cn(
          'w-[4.25rem] shrink-0 font-sans text-[0.9375rem] tabular-nums',
          same ? 'text-ink-2' : 'font-semibold text-ink',
          removed && 'text-ink-muted line-through',
        )}
      >
        {formatAmount(line.ing, scale)}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={cn(
            'font-prose text-[1.0625rem] leading-snug',
            same ? 'text-ink-2' : 'text-ink',
            removed && 'text-ink-muted line-through',
          )}
        >
          {cleanText(line.ing.name)}
        </span>
        {line.was ? <span className="text-sm text-ink-muted">Was {cleanText(formatIngredient(line.was, scale))}</span> : null}
        {line.why ? <span className="text-sm text-ink-muted">{line.why}</span> : null}
      </span>
      {!same ? <Tag className="shrink-0 self-center">{TAGS[line.status as keyof typeof TAGS]}</Tag> : null}
    </li>
  );
}

function Failure({ message, onRetry }: { message: string; onRetry: () => unknown }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-sm text-fault" role="alert">
        {message} Try again, or substitute by hand.
      </p>
      <Button onClick={() => void onRetry()}>Try again</Button>
    </div>
  );
}
