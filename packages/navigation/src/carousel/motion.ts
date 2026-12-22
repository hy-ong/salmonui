// Loaded on demand by Carousel: moves with a `duration` or `easing`, and
// dragging with the mouse (`draggable`). Browser only.

export interface GlideOptions {
  readonly vertical: boolean;
  readonly duration: number;
  readonly easing: string;
}

const running = new WeakMap<HTMLElement, readonly Animation[]>();
const start = (el: Element, vertical: boolean): number => el.getBoundingClientRect()[vertical ? 'top' : 'left'];

/**
 * Runs `scroll` (an instant scroll that places `slide`) and animates the
 * slides from where they were: the browser animates, no script per frame. A
 * glide still running is taken over from its current place, and its `done`
 * is not called.
 */
export function glide(track: HTMLElement, slide: Element, scroll: () => void, { vertical, duration, easing }: GlideOptions, done: () => void): void {
  const before = start(slide, vertical);
  for (const animation of running.get(track) ?? []) animation.cancel();
  scroll();
  const delta = before - start(slide, vertical);
  const from = vertical ? `translateY(${delta}px)` : `translateX(${delta}px)`;
  const animations = [...track.children].map((el) => el.animate([{ transform: from }, { transform: 'none' }], { duration, easing, composite: 'add' }));
  running.set(track, animations);
  animations[0]?.finished.then(done, () => {});
}

export interface DragOptions {
  readonly vertical: boolean;
  /** `effect="fade"`: nothing scrolls, the release picks the slide. */
  readonly fade: boolean;
  readonly start: () => void;
  /** `by`: -1 / 1 toward the left or top / right or bottom slide, 0 to stay. */
  readonly end: (by: -1 | 0 | 1) => void;
}

/** Mouse dragging on the track; touch and pen scroll natively. Returns the cleanup. */
export function attachDrag(track: HTMLElement, { vertical, fade, start: onStart, end }: DragOptions): () => void {
  let stop: (() => void) | null = null;
  const down = (event: PointerEvent): void => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.defaultPrevented) return;
    if ((event.target as Element).closest('input, textarea, select, [contenteditable], [draggable="true"]')) return;
    const at = (e: PointerEvent): number => (vertical ? e.clientY : e.clientX);
    const origin = at(event);
    let last = origin;
    let dragging = false;
    const move = (e: PointerEvent): void => {
      if (!dragging) {
        // Released outside the track before the drag began.
        if (!(e.buttons & 1)) return stop?.();
        if (Math.abs(at(e) - origin) < 5) return;
        dragging = true;
        track.setPointerCapture(e.pointerId);
        track.setAttribute('data-dragging', '');
        onStart();
      }
      const by = last - at(e);
      if (!fade) track.scrollBy(vertical ? { top: by, behavior: 'instant' } : { left: by, behavior: 'instant' });
      last = at(e);
    };
    const up = (e: PointerEvent): void => {
      stop?.();
      if (!dragging) return;
      // The click that ends a drag does not reach the slide's links and buttons.
      const swallow = (click: Event): void => {
        click.preventDefault();
        click.stopPropagation();
      };
      track.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => track.removeEventListener('click', swallow, true));
      const moved = last - origin;
      const size = vertical ? track.clientHeight : track.clientWidth;
      end(e.type === 'pointercancel' || Math.abs(moved) < size * 0.1 ? 0 : moved < 0 ? 1 : -1);
    };
    stop = () => {
      stop = null;
      track.removeAttribute('data-dragging');
      track.removeEventListener('pointermove', move);
      track.removeEventListener('pointerup', up);
      track.removeEventListener('pointercancel', up);
    };
    track.addEventListener('pointermove', move);
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', up);
  };
  // Images and links would start a native drag instead.
  const native = (event: DragEvent): void => {
    if (!(event.target as Element).closest?.('[draggable="true"]')) event.preventDefault();
  };
  track.addEventListener('pointerdown', down);
  track.addEventListener('dragstart', native);
  return () => {
    stop?.();
    track.removeEventListener('pointerdown', down);
    track.removeEventListener('dragstart', native);
  };
}
