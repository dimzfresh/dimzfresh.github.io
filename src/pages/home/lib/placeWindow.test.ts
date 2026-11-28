import { describe, expect, it } from 'vitest';
import { placeWindow } from './placeWindow';

const desktop = { width: 1440, height: 900 };

describe('placeWindow', () => {
  it('fits the window inside the viewport', () => {
    const rect = placeWindow({ w: 2000, h: 2000 }, 0, desktop);
    expect(rect.x + rect.w).toBeLessThanOrEqual(desktop.width);
    expect(rect.y + rect.h).toBeLessThanOrEqual(desktop.height);
  });

  it('cascades the next windows and wraps after five', () => {
    const first = placeWindow({ w: 600, h: 400 }, 0, desktop);
    const second = placeWindow({ w: 600, h: 400 }, 1, desktop);
    const sixth = placeWindow({ w: 600, h: 400 }, 5, desktop);
    expect(second.y - first.y).toBe(28);
    expect(sixth).toEqual(first);
  });
});
