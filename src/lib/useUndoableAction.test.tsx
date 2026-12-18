import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToastProvider } from '../components/ui/Toast';
import { useUndoableAction } from './useUndoableAction';

function Undoable({ run, undo }: { run: () => Promise<unknown>; undo: () => Promise<unknown> }) {
  const act = useUndoableAction();
  return (
    <button type="button" onClick={() => void act({ message: 'Bake deleted', run, undo })}>
      Delete bake
    </button>
  );
}

describe('useUndoableAction', () => {
  it('acts at once, then offers Undo, which runs the inverse', async () => {
    const user = userEvent.setup();
    const run = vi.fn().mockResolvedValue(undefined);
    const undo = vi.fn().mockResolvedValue(undefined);
    render(<ToastProvider><Undoable run={run} undo={undo} /></ToastProvider>);
    await user.click(screen.getByRole('button', { name: 'Delete bake' }));
    expect(run).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('Bake deleted')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(undo).toHaveBeenCalledTimes(1);
  });

  it('says the action failed instead of offering to undo it', async () => {
    const user = userEvent.setup();
    const run = vi.fn().mockRejectedValue(new Error('The device is out of space.'));
    const undo = vi.fn();
    render(<ToastProvider><Undoable run={run} undo={undo} /></ToastProvider>);
    await user.click(screen.getByRole('button', { name: 'Delete bake' }));
    expect(await screen.findByText('The device is out of space.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument();
  });
});
