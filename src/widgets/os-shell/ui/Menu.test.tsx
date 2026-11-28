import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Menu } from './Menu';

const renderMenus = (onSelect = vi.fn()) => {
  render(
    <>
      <Menu.Group>
        <Menu.Root id="menu-a">
          <Menu.Trigger className="mb-item" openClassName="on">
            A
          </Menu.Trigger>
          <Menu.Content className="mb-menu">
            <Menu.Item onSelect={() => onSelect('a1')}>A1</Menu.Item>
            <Menu.Item onSelect={() => onSelect('a2')}>A2</Menu.Item>
            <Menu.Item onSelect={() => onSelect('a3')}>A3</Menu.Item>
          </Menu.Content>
        </Menu.Root>
        <Menu.Root id="menu-b">
          <Menu.Trigger>B</Menu.Trigger>
          <Menu.Content>
            <Menu.Item onSelect={() => onSelect('b1')}>B1</Menu.Item>
          </Menu.Content>
        </Menu.Root>
      </Menu.Group>
      <button type="button">Outside</button>
    </>,
  );
  return { onSelect, triggerA: screen.getByRole('button', { name: 'A' }) };
};

describe('Menu', () => {
  it('wires the trigger to its menu and focuses the first item on open', async () => {
    const user = userEvent.setup();
    const { triggerA } = renderMenus();
    expect(triggerA).toHaveAttribute('aria-haspopup', 'menu');
    expect(triggerA).toHaveAttribute('aria-expanded', 'false');
    expect(triggerA).toHaveAttribute('aria-controls', 'menu-a');
    expect(triggerA).toHaveClass('mb-item');
    expect(triggerA).not.toHaveClass('on');

    await user.click(triggerA);
    expect(triggerA).toHaveAttribute('aria-expanded', 'true');
    expect(triggerA).toHaveClass('mb-item', 'on');
    expect(screen.getByRole('menu')).toHaveAttribute('id', 'menu-a');
    expect(screen.getByRole('menu')).toHaveClass('mb-menu');
    expect(screen.getByRole('menuitem', { name: 'A1' })).toHaveFocus();
  });

  it('cycles items with the arrow keys', async () => {
    const user = userEvent.setup();
    const { triggerA } = renderMenus();
    await user.click(triggerA);
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'A2' })).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'A1' })).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: 'A3' })).toHaveFocus();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    const { triggerA } = renderMenus();
    await user.click(triggerA);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(triggerA).toHaveFocus();
  });

  it('closes on a click outside and when focus leaves', async () => {
    const user = userEvent.setup();
    const { triggerA } = renderMenus();
    await user.click(triggerA);
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    await user.click(triggerA);
    await user.tab();
    await user.tab();
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole('button', { name: 'B' })).toHaveFocus();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('keeps only one menu open and closes after picking an item', async () => {
    const user = userEvent.setup();
    const { triggerA, onSelect } = renderMenus();
    await user.click(triggerA);
    await user.click(screen.getByRole('button', { name: 'B' }));
    expect(screen.getAllByRole('menu')).toHaveLength(1);
    expect(screen.getByRole('menu')).toHaveAttribute('id', 'menu-b');

    await user.click(screen.getByRole('menuitem', { name: 'B1' }));
    expect(onSelect).toHaveBeenCalledWith('b1');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});
