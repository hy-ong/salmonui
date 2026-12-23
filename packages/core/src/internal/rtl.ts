/** Writing direction of an element, read from the DOM at call time. */
export function isRtl(el: Element | null | undefined): boolean {
  if (!el) return false;
  const win = el.ownerDocument.defaultView;
  const style = win?.getComputedStyle(el);
  return style ? style.direction === 'rtl' : el.closest('[dir]')?.getAttribute('dir') === 'rtl';
}
