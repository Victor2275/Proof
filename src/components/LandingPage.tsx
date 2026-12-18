import { useNavigate } from 'react-router-dom';
import { Link2, Lock, Timer } from 'lucide-react';
import { Button, MarginNote, Stamp, Stars } from './ui';

/*
 * The landing page, the one screen that persuades. It renders outside the app
 * shell.
 *
 * The example recipe is drawn with the app's own pieces (the publish chip, a
 * step's timer, the bake log, a margin note, the Best stamp) so it can't
 * promise anything the app doesn't do. It is one picture to a screen reader,
 * described by its label.
 *
 * The photograph is self-hosted and precached so the page works offline.
 */

const BAKES = [
  { n: 1, note: 'Too wet. Less water.', stars: 2 },
  { n: 2, note: 'Better. Still dense.', stars: 3 },
  { n: 3, note: 'Crust perfect.', stars: 4, best: true },
  { n: 4, note: 'Rushed the proof. Flat.', stars: 3 },
];

const EXAMPLE_LABEL =
  'An example recipe page: Danish rye bread, private to this device, with a step that reads “Bake for 1 h 15” and a timer on the time. ' +
  'Four bakes, oldest to newest; the third is the best. Last time, three stars: “Rushed the proof. Flat.” ' +
  'A pencilled note for next time: “Proof an hour longer.”';

export default function LandingPage() {
  const navigate = useNavigate();
  const enter = (to: string) => {
    localStorage.setItem('hasVisited', 'true');
    navigate(to);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="mx-auto flex max-w-5xl flex-col px-4 pb-16 pt-safe md:px-8 md:pt-10">
        <header className="flex min-h-11 items-center">
          <span className="font-title text-[1.75rem] text-ink" style={{ fontVariationSettings: "'SOFT' 80" }}>
            Proof
          </span>
        </header>

        <section className="grid items-center gap-8 pt-4 md:grid-cols-2 md:gap-12 md:pt-10">
          <img
            src="/landing/danish-rye.webp"
            alt="A loaf of Danish rye bread on a board, three slices cut"
            width={700}
            height={525}
            className="-mx-4 aspect-[4/3] w-[calc(100%+2rem)] max-w-none object-cover sm:mx-0 sm:w-full sm:rounded-panel md:order-2"
          />
          <div className="flex flex-col gap-6">
            <h1 className="font-title text-[2.5rem] leading-[1.05] text-ink sm:text-5xl">
              Your recipes, and what happened each time you made them.
            </h1>
            <div className="flex flex-col items-start gap-3">
              <Button variant="primary" size="lg" onClick={() => enter('/')}>
                Open my cookbook
              </Button>
              <p className="text-[0.9375rem] text-ink-2">No account. It stays on your phone.</p>
            </div>
          </div>
        </section>

        <section id="example" aria-labelledby="example-heading" className="mt-16 flex scroll-mt-6 flex-col gap-4">
          <h2 id="example-heading" className="font-title text-2xl text-ink">
            Every bake, on the recipe it belongs to
          </h2>
          <div
            role="img"
            aria-label={EXAMPLE_LABEL}
            className="grid gap-6 rounded-sheet border border-rule bg-paper-raised p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:p-7"
          >
            <div className="flex flex-col gap-3" aria-hidden="true">
              <div className="flex items-start justify-between gap-3">
                <p className="font-title text-3xl leading-tight text-ink">Danish rye bread</p>
                <span className="mt-1 inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-key border border-rule px-3 text-[0.8125rem] font-medium text-ink">
                  <Link2 className="h-3.5 w-3.5" strokeWidth={2} />
                  Share
                </span>
              </div>
              <p className="text-sm text-ink-muted">Serves 10 · Prep 40 min · Bake 1 h 15 · Medium</p>
              <span className="inline-flex min-h-8 items-center gap-1.5 self-start rounded-full border border-rule bg-paper-raised px-3 text-[0.8125rem] text-ink-2">
                <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                Private · this device
              </span>
              <div className="relative flex flex-col gap-2 rounded-panel bg-paper-sunk px-4 pb-3 pt-4">
                <span className="flex items-baseline justify-between text-[0.8125rem]">
                  <span className="font-semibold text-ink">Last time · Oct 12</span>
                  <Stars value={3} />
                </span>
                <span className="font-prose text-[1.0625rem] leading-snug text-ink">“Rushed the proof. Flat.”</span>
                <MarginNote lead="Next time">Proof an hour longer.</MarginNote>
              </div>
              <div className="flex flex-col gap-1 pt-1">
                <p className="font-prose text-[1.0625rem] leading-relaxed text-ink">
                  Bake for
                  <span className="mx-1 inline-flex items-baseline gap-1 rounded-full bg-butter px-2 text-on-butter">
                    <Timer className="h-[0.85em] w-[0.85em] self-center" strokeWidth={2} />1 h 15
                  </span>
                  with the lid on.
                </p>
                <p className="text-[0.8125rem] text-ink-muted">Tap a time in a step and it counts down.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3" aria-hidden="true">
              <p className="font-title text-xl text-ink">Your bakes</p>
              <div className="grid grid-cols-4 gap-2">
                {BAKES.map((b) => (
                  <div key={b.n} className="relative flex min-w-0 flex-col gap-1.5">
                    <div className="flex aspect-[3/4] flex-col justify-between rounded-key bg-paper-sunk p-2">
                      <span className="font-title text-2xl leading-none text-pencil">{b.n}</span>
                      <span className="font-prose text-[0.75rem] italic leading-snug text-ink-2 sm:text-[0.8125rem]">“{b.note}”</span>
                    </div>
                    <Stars value={b.stars} />
                    {b.best ? <Stamp rating={b.stars} className="absolute -right-1 -top-1 scale-75" /> : null}
                  </div>
                ))}
              </div>
              <p className="font-prose text-ink-2">
                Oldest to newest. Your note for next time is waiting when you start again.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 flex flex-col items-start gap-3 border-t border-rule pt-8">
          <p className="font-title text-2xl text-ink">Start with the next thing you bake.</p>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="primary" size="lg" onClick={() => enter('/new')}>
              Add your first recipe
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => document.getElementById('example')?.scrollIntoView({ block: 'start' })}
            >
              See an example recipe
            </Button>
          </div>
          <p className="text-sm text-ink-muted">Free, with no account. An account is only for publishing recipes for others.</p>
        </footer>
      </div>
    </div>
  );
}
