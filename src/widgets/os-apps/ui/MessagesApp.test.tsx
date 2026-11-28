import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MessagesApp } from './MessagesApp';

describe('MessagesApp', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('types the greeting message by message, then offers quick replies', () => {
    const { container } = render(<MessagesApp />);
    const bubbles = () => container.querySelectorAll('.bubble:not(.typing)').length;

    expect(screen.getByText('Печатает…')).toBeInTheDocument();
    expect(bubbles()).toBe(0);

    act(() => vi.advanceTimersByTime(600));
    expect(bubbles()).toBe(1);
    expect(screen.queryByRole('link', { name: 'Продуктовый аудит' })).not.toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1100));
    expect(bubbles()).toBe(2);
    act(() => vi.advanceTimersByTime(1100));
    expect(bubbles()).toBe(3);
    expect(screen.queryByText('Печатает…')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Продуктовый аудит' })).toHaveAttribute(
      'href',
      expect.stringContaining('t.me'),
    );
  });
});
