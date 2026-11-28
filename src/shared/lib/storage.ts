/** Во встроенных браузерах (Telegram, Instagram, приватный режим) хранилище может бросать исключение. */
type Kind = 'local' | 'session';
const store = (kind: Kind): Storage | null => {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
};

export function readStorage(key: string, kind: Kind = 'local'): string | null {
  try {
    return store(kind)?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string, kind: Kind = 'local') {
  try {
    store(kind)?.setItem(key, value);
  } catch {
    /* хранилище недоступно */
  }
}
