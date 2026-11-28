import { describe, expect, it } from 'vitest';
import { windowsReducer, Z_COMPACT_THRESHOLD, type WindowsState } from './windows';

type Id = 'a' | 'b';
const rect = { x: 0, y: 0, w: 400, h: 300 };
const empty: WindowsState<Id> = { wins: {}, top: 0 };
const open = (state: WindowsState<Id>, id: Id) => windowsReducer(state, { type: 'open', id, rect });

describe('windowsReducer', () => {
  it('opens a window on top', () => {
    const state = open(open(empty, 'a'), 'b');
    expect(state.wins.b?.z).toBeGreaterThan(state.wins.a?.z ?? 0);
    expect(state.wins.a?.status).toBe('open');
  });

  it('focus raises a window above the others', () => {
    const state = windowsReducer(open(open(empty, 'a'), 'b'), { type: 'focus', id: 'a' });
    expect(state.wins.a?.z).toBe(state.top);
  });

  it('close keeps the last rect and drops maximize', () => {
    let state = open(empty, 'a');
    state = windowsReducer(state, { type: 'move', id: 'a', x: 50, y: 60 });
    state = windowsReducer(state, { type: 'toggleMax', id: 'a' });
    state = windowsReducer(state, { type: 'close', id: 'a' });
    expect(state.wins.a).toMatchObject({ status: 'closed', isMaximized: false, rect: { x: 50, y: 60 } });
  });

  it('reopening a minimized window restores it', () => {
    const minimized = windowsReducer(open(empty, 'a'), { type: 'minimize', id: 'a' });
    expect(open(minimized, 'a').wins.a?.status).toBe('open');
  });

  it('compacts z-indexes once the counter reaches the threshold', () => {
    const crowded: WindowsState<Id> = {
      top: Z_COMPACT_THRESHOLD,
      wins: {
        a: { id: 'a', status: 'open', isMaximized: false, z: 300, rect },
        b: { id: 'b', status: 'open', isMaximized: false, z: 499, rect },
      },
    };
    const state = windowsReducer(crowded, { type: 'focus', id: 'a' });
    expect(state.top).toBe(3);
    expect(state.wins.a?.z).toBe(3);
    expect(state.wins.b?.z).toBe(2);
  });
});
