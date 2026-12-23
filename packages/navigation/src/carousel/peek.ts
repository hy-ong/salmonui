// Loaded on demand by Carousel: `loop` with `peek` where a real slide cannot
// stand on both sides of an edge slide, because there are only two, or because
// a vertical track must end at its edge slides (past them the wheel and touch
// scroll the page). Two inert pictures of slides fill the places before the
// first and after the last slide of the track. They are DOM copies: a second
// React rendering would run the content's effects and refs twice. Browser only.

import { GHOST, pictures, slidesOf } from './slides.js';

const px = (value: string): number => parseFloat(value) || 0;

/** A copy of the slide's current content, without what would act on the page. */
function pictureOf(slide: HTMLElement): HTMLElement {
  const copy = slide.cloneNode(true) as HTMLElement;
  for (const name of ['role', 'aria-label', 'aria-roledescription', 'data-index', 'data-active', 'data-position', 'data-wrapped']) copy.removeAttribute(name);
  for (const el of [copy, ...copy.querySelectorAll('*')]) {
    // Ids and radio groups belong to the slide; media and frames would load and play twice.
    for (const name of ['id', 'name', 'autoplay']) el.removeAttribute(name);
    if (el.localName === 'iframe') for (const name of ['src', 'srcdoc']) el.removeAttribute(name);
  }
  const canvases = slide.querySelectorAll('canvas');
  copy.querySelectorAll('canvas').forEach((canvas, i) => {
    const from = canvases[i];
    if (from?.width && from.height) canvas.getContext('2d')?.drawImage(from, 0, 0);
  });
  return copy;
}

/** Keeps the two pictures in place until the returned function runs. */
export function attachPeek(track: HTMLElement, vertical: boolean): () => void {
  const ghost = (): HTMLElement => {
    const el = track.ownerDocument.createElement('div');
    el.className = GHOST;
    el.inert = true;
    el.setAttribute('aria-hidden', 'true');
    return el;
  };
  const before = ghost();
  const after = ghost();
  /** The slide each one shows; emptied when the content of a slide changed. */
  const shown = new Map<HTMLElement, HTMLElement>();

  const show = (host: HTMLElement, slide: HTMLElement, start: number, extent: number): void => {
    if (shown.get(host) !== slide) {
      host.replaceChildren(pictureOf(slide));
      shown.set(host, slide);
    }
    const { width, height } = getComputedStyle(slide);
    Object.assign((host.firstElementChild as HTMLElement).style, { width, height });
    host.style[vertical ? 'insetBlockStart' : 'insetInlineStart'] = `${start}px`;
    host.style[vertical ? 'blockSize' : 'inlineSize'] = `${Math.max(0, extent)}px`;
  };
  const place = (): void => {
    const slides = slidesOf(track);
    const total = slides.length;
    if (total < 2) return;
    const style = getComputedStyle(track);
    const gap = px(vertical ? style.rowGap : style.columnGap);
    const peek = px(vertical ? style.paddingTop : style.paddingLeft);
    const sizes = slides.map((slide) => px(getComputedStyle(slide)[vertical ? 'height' : 'width']));
    const sum = (list: readonly number[]): number => list.reduce((all, size) => all + size + gap, 0);
    // `loop` moved the first `wrapped` slides after the last one.
    const wrapped = slides.filter((slide) => slide.hasAttribute('data-wrapped')).length;
    const start = peek + sum(sizes.slice(0, wrapped));
    const last = (wrapped + total - 1) % total;
    const first = wrapped % total;
    show(before, slides[last] as HTMLElement, start - gap - (sizes[last] as number), sizes[last] as number);
    // Whole only inside the room of `data-wrap`: elsewhere it must not make the track longer.
    show(after, slides[first] as HTMLElement, start + sum(sizes), track.hasAttribute('data-wrap') && wrapped < 2 ? (sizes[first] as number) : peek - gap);
  };

  const sizes = new ResizeObserver(place);
  const watch = (): void => {
    for (const el of [track, ...slidesOf(track)]) sizes.observe(el);
  };
  const content = new MutationObserver((records) => {
    let changed = false;
    for (const { target, type, attributeName, addedNodes, removedNodes } of records) {
      if (before.contains(target) || after.contains(target)) continue;
      // The carousel's own state, which the pictures do not carry.
      if (type === 'attributes' && (target === track || (target.parentNode === track && attributeName?.startsWith('data-')))) continue;
      if (target === track) {
        if ([...addedNodes, ...removedNodes].every((node) => node === before || node === after)) continue;
        watch();
      }
      changed = true;
    }
    if (!changed) return;
    shown.clear();
    place();
  });
  track.style.position = 'relative';
  track.append(before, after);
  // Placed in step with the slides: later, a change of the track's length would end a running scroll.
  pictures.set(track, place);
  place();
  watch();
  content.observe(track, { attributes: true, childList: true, characterData: true, subtree: true });
  return () => {
    pictures.delete(track);
    content.disconnect();
    sizes.disconnect();
    before.remove();
    after.remove();
    track.style.position = '';
  };
}
