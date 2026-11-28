import { describe, expect, it } from 'vitest';
import { pluralFor } from './index';

const ru: [string, string, string] = ['раз', 'раза', 'раз'];
const en: [string, string] = ['time', 'times'];

describe('pluralFor', () => {
  it.each([
    [1, 'раз'],
    [2, 'раза'],
    [5, 'раз'],
    [11, 'раз'],
    [21, 'раз'],
    [22, 'раза'],
    [112, 'раз'],
  ])('ru %i → %s', (n, form) => {
    expect(pluralFor('ru', n, ru, en)).toBe(form);
  });

  it('uses singular only for one in English', () => {
    expect(pluralFor('en', 1, ru, en)).toBe('time');
    expect(pluralFor('en', 0, ru, en)).toBe('times');
  });
});
