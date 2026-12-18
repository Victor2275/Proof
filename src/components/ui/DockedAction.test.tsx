import { useRef } from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { DockedAction } from './DockedAction';

describe('DockedAction', () => {
  const observers: { cb: IntersectionObserverCallback }[] = [];
  const original = globalThis.IntersectionObserver;
  afterEach(() => {
    globalThis.IntersectionObserver = original;
    observers.length = 0;
  });

  function Docked() {
    const ref = useRef<HTMLButtonElement>(null);
    return (
      <>
        <button ref={ref} type="button">
          Start cooking
        </button>
        <DockedAction watch={ref}>
          <button type="button">Docked start</button>
        </DockedAction>
      </>
    );
  }

  it('appears only once the original has scrolled up off the screen', () => {
    globalThis.IntersectionObserver = vi.fn(function (this: unknown, cb: IntersectionObserverCallback) {
      observers.push({ cb });
      return { observe: vi.fn(), disconnect: vi.fn(), unobserve: vi.fn() };
    }) as unknown as typeof IntersectionObserver;
    render(<Docked />);
    const bar = screen.getByText('Docked start').parentElement!;
    expect(bar).toHaveAttribute('inert');
    const fire = (isIntersecting: boolean, top: number) =>
      act(() =>
        observers[0].cb([{ isIntersecting, boundingClientRect: { top } } as IntersectionObserverEntry], {} as IntersectionObserver),
      );
    fire(false, 900); // below the fold, not yet reached
    expect(bar).toHaveAttribute('inert');
    fire(false, -40); // scrolled away above
    expect(bar).not.toHaveAttribute('inert');
    fire(true, 100); // back in view
    expect(bar).toHaveAttribute('inert');
  });
});
