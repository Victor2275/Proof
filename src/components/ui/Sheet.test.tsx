import { describe, it, expect, vi } from 'vitest';
import { useRef, useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sheet } from './Sheet';

/*
 * The behaviours tested here are the reason the primitive exists. Every one of
 * them was missing from all eleven hand-rolled overlays it replaces, so a
 * regression in any of them puts a keyboard user back in a trap.
 */

function Harness({ dismissible = true }: { dismissible?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open the sheet</button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Ingredients" dismissible={dismissible}>
        <button>First</button>
        <button>Second</button>
      </Sheet>
    </>
  );
}

describe('Sheet', () => {
  it('draws nothing at all while closed', () => {
    render(
      <Sheet open={false} onClose={vi.fn()} title="Ingredients">
        <p>Flour</p>
      </Sheet>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByText('Flour')).not.toBeInTheDocument();
  });

  it('names itself to a screen reader from its silkscreened title', () => {
    render(
      <Sheet open onClose={vi.fn()} title="Ingredients">
        <p>Flour</p>
      </Sheet>,
    );
    expect(screen.getByRole('dialog', { name: 'Ingredients' })).toBeInTheDocument();
  });

  it('takes a label instead when it has no visible title', () => {
    render(
      <Sheet open onClose={vi.fn()} label="Voice help">
        <p>Say next.</p>
      </Sheet>,
    );
    expect(screen.getByRole('dialog', { name: 'Voice help' })).toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Sheet open onClose={onClose} title="Ingredients">
        <button>Flour</button>
      </Sheet>,
    );
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('closes when the scrim is pressed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { container } = render(
      <Sheet open onClose={onClose} title="Ingredients">
        <button>Flour</button>
      </Sheet>,
    );
    const scrim = document.querySelector('.scrim');
    expect(scrim).not.toBeNull();
    await user.click(scrim as Element);
    expect(onClose).toHaveBeenCalledOnce();
    expect(container).toBeTruthy();
  });

  it('closes from its own close control', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Sheet open onClose={onClose} title="Ingredients">
        <button>Flour</button>
      </Sheet>,
    );
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('refuses every casual dismissal when it is not dismissible', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Sheet open onClose={onClose} title="Crop image" dismissible={false}>
        <button>Flour</button>
      </Sheet>,
    );
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
    await user.keyboard('{Escape}');
    await user.click(document.querySelector('.scrim') as Element);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('keeps Tab inside the sheet rather than letting it walk into the page behind', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button>Behind the sheet</button>
        <Sheet open onClose={vi.fn()} title="Ingredients">
          <button>First</button>
          <button>Last</button>
        </Sheet>
      </>,
    );

    const first = screen.getByRole('button', { name: 'First' });
    const last = screen.getByRole('button', { name: 'Last' });
    const close = screen.getByRole('button', { name: 'Close' });
    const outside = screen.getByRole('button', { name: 'Behind the sheet' });

    // The sheet puts focus on its first control itself, a frame after opening;
    // starting before that frame races it.
    await waitFor(() => expect(close).toHaveFocus());
    await user.tab();
    expect(first).toHaveFocus();
    await user.tab();
    expect(last).toHaveFocus();
    // Past the last control it wraps to the first, and never reaches the page.
    await user.tab();
    expect(close).toHaveFocus();
    expect(outside).not.toHaveFocus();

    await user.tab({ shift: true });
    expect(last).toHaveFocus();
  });

  it('moves focus into the sheet on open and hands it back to the opener on close', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const opener = screen.getByRole('button', { name: 'Open the sheet' });
    await user.click(opener);

    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus());

    await user.keyboard('{Escape}');
    await waitFor(() => expect(opener).toHaveFocus());
  });

  it('stops the page behind from scrolling, and gives it back afterwards', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    expect(document.body.style.overflow).toBe('');

    await user.click(screen.getByRole('button', { name: 'Open the sheet' }));
    await waitFor(() => expect(document.body.style.overflow).toBe('hidden'));

    await user.keyboard('{Escape}');
    await waitFor(() => expect(document.body.style.overflow).toBe(''));
  });

  it('keeps the page locked while a second sheet is still open over the first', async () => {
    const { rerender } = render(
      <>
        <Sheet open onClose={vi.fn()} title="Ingredients">
          <button>Flour</button>
        </Sheet>
        <Sheet open onClose={vi.fn()} title="Bake log" layer={120}>
          <button>Note</button>
        </Sheet>
      </>,
    );
    await waitFor(() => expect(document.body.style.overflow).toBe('hidden'));

    // The upper sheet closes; the lower one is still up, so the page stays put.
    rerender(
      <>
        <Sheet open onClose={vi.fn()} title="Ingredients">
          <button>Flour</button>
        </Sheet>
        <Sheet open={false} onClose={vi.fn()} title="Bake log" layer={120}>
          <button>Note</button>
        </Sheet>
      </>,
    );
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('gives its close control a thumb-sized target, not a glyph-sized one', () => {
    render(
      <Sheet open onClose={vi.fn()} title="Ingredients">
        <p>Flour</p>
      </Sheet>,
    );
    // jsdom does not lay out, so the contract is checked as the classes that
    // set it: 44px square, which is the floor for anything a thumb must hit.
    expect(screen.getByRole('button', { name: 'Close' }).className).toMatch(/h-11/);
    expect(screen.getByRole('button', { name: 'Close' }).className).toMatch(/w-11/);
  });

  it('ranges its foot controls below the body', () => {
    render(
      <Sheet open onClose={vi.fn()} title="Link sub-recipe" footer={<button>Attach</button>}>
        <p>Pick a recipe.</p>
      </Sheet>,
    );
    expect(screen.getByRole('button', { name: 'Attach' })).toBeInTheDocument();
    expect(screen.getByText('Pick a recipe.')).toBeInTheDocument();
  });

  it('gives focus to a named control instead of the first, when asked', async () => {
    function WithField() {
      const ref = useRef<HTMLInputElement>(null);
      return (
        <Sheet open onClose={vi.fn()} title="Admin access" initialFocus={ref}>
          <input ref={ref} aria-label="PIN" />
        </Sheet>
      );
    }
    render(<WithField />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'PIN' })).toHaveFocus());
  });
});

function DetentSheet({ onClose = vi.fn() }: { onClose?: () => void }) {
  const [open, setOpen] = useState(true);
  return (
    <Sheet
      open={open}
      onClose={() => {
        onClose();
        setOpen(false);
      }}
      title="New recipe"
      placement="bottom"
      detents
    >
      <a href="#write">Write it</a>
    </Sheet>
  );
}

describe('Sheet detents', () => {
  it('opens at half height, and its grabber is a button that cycles the detents', async () => {
    const user = userEvent.setup();
    render(<DetentSheet />);
    const dialog = await screen.findByRole('dialog', { name: 'New recipe' });
    expect(dialog.style.height).toContain('50dvh');
    await user.click(screen.getByRole('button', { name: 'Expand sheet' }));
    expect(dialog.style.height).toContain('92dvh');
    await user.click(screen.getByRole('button', { name: 'Shrink sheet' }));
    expect(dialog.style.height).toContain('50dvh');
  });

  it('always has a visible Done', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<DetentSheet onClose={onClose} />);
    await user.click(await screen.findByRole('button', { name: 'Done' }));
    expect(onClose).toHaveBeenCalled();
  });

  it('closes when dragged down past a third of the screen, and keeps focus inside while dragged', async () => {
    const onClose = vi.fn();
    render(<DetentSheet onClose={onClose} />);
    const grabber = await screen.findByRole('button', { name: 'Expand sheet' });
    grabber.focus();
    fireEvent.pointerDown(grabber, { clientY: 400, pointerId: 1 });
    fireEvent.pointerMove(grabber, { clientY: 500, pointerId: 1 });
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement);
    fireEvent.pointerUp(grabber, { clientY: 700, pointerId: 1 });
    await waitFor(() => expect(onClose).toHaveBeenCalled());
  });

  it('snaps to the nearer detent when let go', async () => {
    render(<DetentSheet />);
    const grabber = await screen.findByRole('button', { name: 'Expand sheet' });
    // Dragged up by most of the screen: it rests nearly full.
    fireEvent.pointerDown(grabber, { clientY: 600, pointerId: 1 });
    fireEvent.pointerUp(grabber, { clientY: 300, pointerId: 1 });
    expect(screen.getByRole('dialog').style.height).toContain('92dvh');
  });

  it('leaves a sheet without detents as it was: a close control, no resizing', async () => {
    render(
      <Sheet open onClose={() => {}} title="Plain" placement="bottom">
        body
      </Sheet>,
    );
    await screen.findByRole('dialog', { name: 'Plain' });
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /expand sheet/i })).not.toBeInTheDocument();
  });
});
