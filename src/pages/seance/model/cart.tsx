import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type Context,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { productById, type Product, type ProductId } from '@/entities/product';
import { tx, useT } from '@/shared/i18n';
import { useToast } from '@/shared/lib/hooks';

const TOAST_MS = 2000;
const ADDED_TO_BAG = tx('в корзине', 'added to bag');

export type CartLine = { uid: number; product: Product; size: string };

type Cart = { lines: readonly CartLine[]; total: number; addedCount: number };

type StoreUi = { openProductId: ProductId | null; isCartOpen: boolean };

type StoreActions = {
  addToCart: (id: ProductId, size: string) => void;
  removeFromCart: (uid: number) => void;
  setOpenProductId: Dispatch<SetStateAction<ProductId | null>>;
  setCartOpen: Dispatch<SetStateAction<boolean>>;
  showToast: (text: string) => void;
};

const ActionsContext = createContext<StoreActions | null>(null);
const CartContext = createContext<Cart | null>(null);
const UiContext = createContext<StoreUi | null>(null);
const ToastContext = createContext<string | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const [lines, setLines] = useState<readonly CartLine[]>([]);
  const [addedCount, setAddedCount] = useState(0);
  const [openProductId, setOpenProductId] = useState<ProductId | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const { message: toastMessage, show: showToast } = useToast(TOAST_MS);
  const nextUid = useRef(0);

  const addToCart = useCallback(
    (id: ProductId, size: string) => {
      const product = productById(id);
      const uid = nextUid.current++;
      setLines((current) => [...current, { uid, product, size }]);
      setAddedCount((n) => n + 1);
      showToast(`${t(product.name)} · ${size} — ${t(ADDED_TO_BAG)}`);
    },
    [t, showToast],
  );

  const removeFromCart = useCallback((uid: number) => {
    setLines((current) => current.filter((line) => line.uid !== uid));
  }, []);

  const actions = useMemo<StoreActions>(
    () => ({ addToCart, removeFromCart, setOpenProductId, setCartOpen, showToast }),
    [addToCart, removeFromCart, showToast],
  );
  const cart = useMemo<Cart>(
    () => ({ lines, total: lines.reduce((sum, line) => sum + line.product.price, 0), addedCount }),
    [lines, addedCount],
  );
  const ui = useMemo<StoreUi>(() => ({ openProductId, isCartOpen }), [openProductId, isCartOpen]);

  return (
    <ActionsContext value={actions}>
      <CartContext value={cart}>
        <UiContext value={ui}>
          <ToastContext value={toastMessage}>{children}</ToastContext>
        </UiContext>
      </CartContext>
    </ActionsContext>
  );
}

function useRequiredContext<T>(context: Context<T | null>, name: string): T {
  const value = useContext(context);
  if (value === null) throw new Error(`${name} вне StoreProvider`);
  return value;
}

export const useStoreActions = () => useRequiredContext(ActionsContext, 'useStoreActions');
export const useCart = () => useRequiredContext(CartContext, 'useCart');
export const useStoreUi = () => useRequiredContext(UiContext, 'useStoreUi');
export const useToastMessage = () => useContext(ToastContext);
