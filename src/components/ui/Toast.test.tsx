import { describe, it, expect, vi, afterEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToastProvider } from './Toast';
import { TOAST_MS, useToast } from './toastContext';

function ToastButton({ undo = vi.fn() }: { undo?: () => void }) {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast.show({ message: 'Recipe deleted', action: { label: 'Undo', onAction: undo } })}>
      Delete
    </button>
  );
}

describe('Toast', () => {
  afterEach(() => vi.useRealTimers());

  it('reports politely, in a live region that is there before the first report', () => {
    render(<ToastProvider><ToastButton /></ToastProvider>);
    const region = screen.getByRole('status');
    expect(region).toHaveAttribute('aria-live', 'polite');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(region).toHaveTextContent('Recipe deleted');
  });

  it('runs its action from a real button, by keyboard, and goes', async () => {
    const user = userEvent.setup();
    const undo = vi.fn();
    render(<ToastProvider><ToastButton undo={undo} /></ToastProvider>);
    await user.click(screen.getByRole('button', { name: 'Delete' }));
    screen.getByRole('button', { name: 'Undo' }).focus();
    await user.keyboard('{Enter}');
    expect(undo).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Recipe deleted')).not.toBeInTheDocument();
  });

  it('leaves after six seconds', () => {
    vi.useFakeTimers();
    render(<ToastProvider><ToastButton /></ToastProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    act(() => vi.advanceTimersByTime(TOAST_MS - 100));
    expect(screen.getByText('Recipe deleted')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(200));
    expect(screen.queryByText('Recipe deleted')).not.toBeInTheDocument();
  });

  it('waits while the pointer is over it or focus is inside it', () => {
    vi.useFakeTimers();
    render(<ToastProvider><ToastButton /></ToastProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    const undo = screen.getByRole('button', { name: 'Undo' });
    fireEvent.pointerEnter(undo.parentElement!);
    act(() => vi.advanceTimersByTime(TOAST_MS * 3));
    expect(screen.getByText('Recipe deleted')).toBeInTheDocument();
    fireEvent.pointerLeave(undo.parentElement!);
    act(() => vi.advanceTimersByTime(TOAST_MS));
    expect(screen.queryByText('Recipe deleted')).not.toBeInTheDocument();
  });

  it('shows one report at a time, the newest', () => {
    render(<ToastProvider><ToastButton /></ToastProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getAllByText('Recipe deleted')).toHaveLength(1);
  });

  it('is a quiet no-op outside a provider', () => {
    render(<ToastButton />);
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'Delete' }))).not.toThrow();
  });
});
