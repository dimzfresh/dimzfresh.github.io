export function withSignal(signal?: AbortSignal): AddEventListenerOptions {
  return signal ? { signal } : {};
}
