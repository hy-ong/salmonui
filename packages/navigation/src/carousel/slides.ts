/** Class of the elements `peek.ts` adds to the track. */
export const GHOST = 'salmon-carousel-ghost';

/** The slides in the track, without the pictures of them that `peek` adds. */
export const slidesOf = (track: Element): HTMLElement[] => ([...track.children] as HTMLElement[]).filter((el) => !el.classList.contains(GHOST));

/** Places the pictures of a track again, called with every move of its slides. */
export const pictures = new WeakMap<Element, () => void>();
