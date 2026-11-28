import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { WindowActions, WinState } from '../model/windows';
import { Window } from './Window';

const win: WinState<'about'> = {
  id: 'about',
  status: 'open',
  isMaximized: false,
  z: 1,
  rect: { x: 10, y: 50, w: 400, h: 300 },
};

const makeActions = (): WindowActions<'about'> => ({
  open: vi.fn(),
  close: vi.fn(),
  focus: vi.fn(),
  minimize: vi.fn(),
  toggleMax: vi.fn(),
  move: vi.fn(),
  resize: vi.fn(),
});

const renderWindow = (actions = makeActions(), onClose = vi.fn()) => {
  render(
    <Window win={win} title="О нас" theme="ink" isFocused actions={actions} onClose={onClose}>
      <input aria-label="Поле" />
    </Window>,
  );
  return { actions, onClose };
};

describe('Window', () => {
  it('is a labelled dialog', () => {
    renderWindow();
    expect(screen.getByRole('dialog', { name: 'О нас' })).toBeInTheDocument();
  });

  it('closes, minimizes and maximizes through its title bar buttons', async () => {
    const user = userEvent.setup();
    const { actions, onClose } = renderWindow();
    await user.click(screen.getByRole('button', { name: 'Закрыть «О нас»' }));
    await user.click(screen.getByRole('button', { name: 'Свернуть «О нас»' }));
    await user.click(screen.getByRole('button', { name: 'Развернуть' }));
    expect(onClose).toHaveBeenCalledWith('about');
    expect(actions.minimize).toHaveBeenCalledWith('about');
    expect(actions.toggleMax).toHaveBeenCalledWith('about');
  });

  it('closes on Escape, but not while typing in a field', async () => {
    const user = userEvent.setup();
    const { onClose } = renderWindow();
    await user.click(screen.getByLabelText('Поле'));
    await user.keyboard('{Escape}');
    expect(onClose).not.toHaveBeenCalled();
    screen.getByRole('dialog').focus();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledWith('about');
  });
});
