import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from 'react';
import { cn } from '@/shared/lib/cn';

type OpenId = string | null;

const GroupContext = createContext<Dispatch<SetStateAction<OpenId>> | null>(null);
const OpenIdContext = createContext<OpenId>(null);

type RootValue = {
  id: string;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
};

const RootContext = createContext<RootValue | null>(null);

function useRoot(part: string): RootValue {
  const root = use(RootContext);
  if (!root) throw new Error(`Menu.${part} must be rendered inside Menu.Root`);
  return root;
}

const menuItems = (content: HTMLElement | null) => [
  ...(content?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []),
];

function Group({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<OpenId>(null);
  return (
    <GroupContext value={setOpenId}>
      <OpenIdContext value={openId}>{children}</OpenIdContext>
    </GroupContext>
  );
}

function Root({ id, children }: { id: string; children: ReactNode }) {
  const groupSetOpenId = use(GroupContext);
  const groupOpenId = use(OpenIdContext);
  const [localOpenId, setLocalOpenId] = useState<OpenId>(null);
  const setOpenId = groupSetOpenId ?? setLocalOpenId;
  const isOpen = (groupSetOpenId ? groupOpenId : localOpenId) === id;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const setOpen = (open: boolean) => setOpenId((current) => (open ? id : current === id ? null : current));

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setOpenId((current) => (current === id ? null : current));
    const isInside = (target: EventTarget | null) =>
      target instanceof Node && !!(triggerRef.current?.contains(target) || contentRef.current?.contains(target));

    menuItems(contentRef.current)[0]?.focus();

    const onPointerDown = (e: PointerEvent) => {
      if (!isInside(e.target)) close();
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!isInside(e.target)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const items = menuItems(contentRef.current);
      if (!items.length) return;
      e.preventDefault();
      const i = items.indexOf(document.activeElement as HTMLElement);
      items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
    };

    addEventListener('pointerdown', onPointerDown);
    addEventListener('focusin', onFocusIn);
    addEventListener('keydown', onKeyDown);
    return () => {
      removeEventListener('pointerdown', onPointerDown);
      removeEventListener('focusin', onFocusIn);
      removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, id, setOpenId]);

  return <RootContext value={{ id, isOpen, setOpen, triggerRef, contentRef }}>{children}</RootContext>;
}

type TriggerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type' | 'onClick' | 'aria-haspopup' | 'aria-expanded' | 'aria-controls'
> & { openClassName?: string };

function Trigger({ className, openClassName, ...props }: TriggerProps) {
  const { id, isOpen, setOpen, triggerRef } = useRoot('Trigger');
  return (
    <button
      {...props}
      ref={triggerRef}
      type="button"
      className={cn(className, isOpen && openClassName)}
      onClick={() => setOpen(!isOpen)}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      aria-controls={id}
    />
  );
}

function Content({ className, children }: { className?: string; children: ReactNode }) {
  const { id, isOpen, contentRef } = useRoot('Content');
  if (!isOpen) return null;
  return (
    <div className={className} id={id} role="menu" ref={contentRef}>
      {children}
    </div>
  );
}

function Item({ onSelect, children }: { onSelect: () => void; children: ReactNode }) {
  const { setOpen } = useRoot('Item');
  return (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        setOpen(false);
        onSelect();
      }}
    >
      {children}
    </button>
  );
}

export const Menu = { Group, Root, Trigger, Content, Item };
