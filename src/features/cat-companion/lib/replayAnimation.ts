export function replayAnimation(el: HTMLElement, className: string) {
  el.classList.remove(className);
  // чтение offsetWidth форсирует reflow, иначе анимация не перезапустится
  void el.offsetWidth;
  el.classList.add(className);
}
