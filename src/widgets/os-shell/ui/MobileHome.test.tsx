import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { groupApps } from '../model/groups';
import type { AppDef } from '../model/types';
import { MobileHome } from './MobileHome';

const app = (id: AppDef['id'], title: string, group: AppDef['group']): AppDef => ({
  id,
  title: { ru: title, en: title },
  label: { ru: title, en: title },
  theme: 'ink',
  icon: { kind: 'text', text: title[0] ?? '?', bg: '#000' },
  size: { w: 400, h: 300 },
  group,
  placement: 'dock',
  render: (ctx) => (
    <button type="button" onClick={() => ctx.open('services')}>
      Перейти в услуги
    </button>
  ),
});

const groups = groupApps([
  app('hypso', 'Hypso', 'project'),
  app('about', 'О нас', 'system'),
  app('services', 'Услуги', 'system'),
]);

describe('MobileHome', () => {
  beforeEach(() => {
    history.replaceState(null, '', '/');
    window.matchMedia = (query: string) =>
      ({
        matches: query.includes('reduced-motion'),
        media: query,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
      }) as unknown as MediaQueryList;
  });

  it('opens an app full screen and mirrors it in the address', async () => {
    const user = userEvent.setup();
    render(<MobileHome groups={groups} />);
    await user.click(screen.getByRole('button', { name: 'О нас' }));
    const sheet = screen.getByRole('dialog', { name: 'О нас' });
    expect(sheet).toBeVisible();
    expect(location.hash).toBe('#about');
    expect(document.title).toContain('О нас');
  });

  it('navigates between apps from inside and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<MobileHome groups={groups} />);
    await user.click(screen.getByRole('button', { name: 'О нас' }));
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Перейти в услуги' }));
    expect(screen.getByRole('dialog', { name: 'Услуги' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Услуги' })).not.toBeInTheDocument());
    expect(location.hash).toBe('');
  });
});
