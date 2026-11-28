import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { productById } from '@/entities/product';
import { StoreProvider, useCart, useStoreActions, useToastMessage } from './cart';

const wrapper = ({ children }: { children: ReactNode }) => <StoreProvider>{children}</StoreProvider>;
const useStore = () => ({ cart: useCart(), actions: useStoreActions(), toast: useToastMessage() });

describe('SÉANCE cart', () => {
  it('adds items, sums the total and confirms with a toast', () => {
    const { result } = renderHook(useStore, { wrapper });
    act(() => result.current.actions.addToCart('coat', 'M'));
    act(() => result.current.actions.addToCart('bag', 'One size'));
    expect(result.current.cart.lines).toHaveLength(2);
    expect(result.current.cart.total).toBe(productById('coat').price + productById('bag').price);
    expect(result.current.toast).toContain('в корзине');
  });

  it('removes the right line by its id, not by position', () => {
    const { result } = renderHook(useStore, { wrapper });
    act(() => result.current.actions.addToCart('coat', 'M'));
    act(() => result.current.actions.addToCart('coat', 'L'));
    const first = result.current.cart.lines[0];
    if (!first) throw new Error('cart is empty');
    act(() => result.current.actions.removeFromCart(first.uid));
    expect(result.current.cart.lines.map((line) => line.size)).toEqual(['L']);
  });

  it('keeps actions stable between renders', () => {
    const { result, rerender } = renderHook(useStore, { wrapper });
    const before = result.current.actions;
    act(() => result.current.actions.addToCart('coat', 'M'));
    rerender();
    expect(result.current.actions).toBe(before);
  });
});
