import { useMemo, useReducer } from 'react';

export type WinRect = { x: number; y: number; w: number; h: number };
export type WindowStatus = 'open' | 'minimized' | 'closed';

export type WinState<Id extends string = string> = {
  id: Id;
  status: WindowStatus;
  isMaximized: boolean;
  z: number;
  rect: WinRect;
};

export type WindowAction<Id extends string> =
  | { type: 'open'; id: Id; rect: WinRect }
  | { type: 'close' | 'focus' | 'minimize' | 'toggleMax'; id: Id }
  | { type: 'move'; id: Id; x: number; y: number }
  | { type: 'resize'; id: Id; w: number; h: number };

export type WindowsState<Id extends string> = { wins: Partial<Record<Id, WinState<Id>>>; top: number };

/** Строка меню и док лежат на z 900, поэтому z окон периодически сжимаем в 1..n. */
export const Z_COMPACT_THRESHOLD = 500;

const assertNever = (value: never): never => {
  throw new Error(`Unexpected action: ${JSON.stringify(value)}`);
};

const listWindows = <Id extends string>(wins: WindowsState<Id>['wins']) =>
  Object.values(wins).filter((w): w is WinState<Id> => w !== undefined);

export function compactZ<Id extends string>(state: WindowsState<Id>): WindowsState<Id> {
  if (state.top < Z_COMPACT_THRESHOLD) return state;
  const ordered = listWindows(state.wins).sort((a, b) => a.z - b.z);
  const wins: WindowsState<Id>['wins'] = {};
  ordered.forEach((w, i) => {
    wins[w.id] = { ...w, z: i + 1 };
  });
  return { wins, top: ordered.length };
}

export function windowsReducer<Id extends string>(prev: WindowsState<Id>, action: WindowAction<Id>): WindowsState<Id> {
  const state = compactZ(prev);
  const win = state.wins[action.id];
  const top = state.top + 1;
  const put = (next: WinState<Id>, raise = false): WindowsState<Id> => ({
    top: raise ? top : state.top,
    wins: { ...state.wins, [action.id]: next },
  });

  switch (action.type) {
    case 'open':
      return put(
        win
          ? { ...win, status: 'open', z: top }
          : { id: action.id, status: 'open', isMaximized: false, z: top, rect: action.rect },
        true,
      );
    case 'focus':
      return win && win.z !== state.top ? put({ ...win, z: top }, true) : state;
    case 'close':
      return win ? put({ ...win, status: 'closed', isMaximized: false }) : state;
    case 'minimize':
      return win ? put({ ...win, status: 'minimized' }) : state;
    case 'toggleMax':
      return win ? put({ ...win, isMaximized: !win.isMaximized, z: top }, true) : state;
    case 'move':
      return win ? put({ ...win, rect: { ...win.rect, x: action.x, y: action.y } }) : state;
    case 'resize':
      return win ? put({ ...win, rect: { ...win.rect, w: action.w, h: action.h } }) : state;
    default:
      return assertNever(action);
  }
}

export type WindowActions<Id extends string> = {
  open: (id: Id, rect: WinRect) => void;
  close: (id: Id) => void;
  focus: (id: Id) => void;
  minimize: (id: Id) => void;
  toggleMax: (id: Id) => void;
  move: (id: Id, x: number, y: number) => void;
  resize: (id: Id, w: number, h: number) => void;
};

const initialState = <Id extends string>(initial?: { id: Id; rect: WinRect }): WindowsState<Id> =>
  initial ? windowsReducer<Id>({ wins: {}, top: 0 }, { type: 'open', ...initial }) : { wins: {}, top: 0 };

export function useWindowManager<Id extends string>(initial?: { id: Id; rect: WinRect }) {
  const [state, dispatch] = useReducer(windowsReducer<Id>, initial, initialState<Id>);

  const actions = useMemo<WindowActions<Id>>(
    () => ({
      open: (id, rect) => dispatch({ type: 'open', id, rect }),
      close: (id) => dispatch({ type: 'close', id }),
      focus: (id) => dispatch({ type: 'focus', id }),
      minimize: (id) => dispatch({ type: 'minimize', id }),
      toggleMax: (id) => dispatch({ type: 'toggleMax', id }),
      move: (id, x, y) => dispatch({ type: 'move', id, x, y }),
      resize: (id, w, h) => dispatch({ type: 'resize', id, w, h }),
    }),
    [],
  );

  const focusedId =
    listWindows(state.wins)
      .filter((w) => w.status === 'open')
      .reduce<WinState<Id> | null>((top, w) => (!top || w.z > top.z ? w : top), null)?.id ?? null;

  return { windows: state.wins, focusedId, actions };
}
