import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LazyApp } from './LazyApp';

function Broken(): never {
  throw new Error('chunk failed');
}

describe('LazyApp', () => {
  it('shows a recoverable error instead of an empty window', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <LazyApp>
        <Broken />
      </LazyApp>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Не удалось загрузить приложение.');
    expect(screen.getByRole('button', { name: 'Обновить страницу' })).toBeInTheDocument();
  });
});
