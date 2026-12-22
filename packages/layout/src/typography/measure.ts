// Truncation measurements. Layout reads: call from effects only.

/** The clamped element holds more than it shows. */
export function overflows(el: HTMLElement, lines: number): boolean {
  return lines > 1 ? el.scrollHeight - el.clientHeight > 1 : el.scrollWidth - el.clientWidth > 1;
}

interface Segmenter {
  segment(text: string): Iterable<{ segment: string }>;
}

/** User-perceived characters, so a cut never splits a surrogate pair. */
function graphemes(text: string): string[] {
  const Ctor = (Intl as unknown as { Segmenter?: new () => Segmenter }).Segmenter;
  return Ctor ? Array.from(new Ctor().segment(text), (s) => s.segment) : Array.from(text);
}

/**
 * The visible string when `text + suffix` does not fit in `lines` lines of
 * `content`: the longest prefix, an ellipsis and the suffix. `null` when it
 * fits. Measures on a hidden copy next to `content`, removed before returning.
 */
export function fitSuffix(content: HTMLElement, text: string, suffix: string, lines: number): string | null {
  const width = content.offsetWidth;
  // Not laid out (display: none).
  if (width === 0 || !content.parentNode) return null;
  const clone = content.cloneNode(true) as HTMLElement;
  clone.querySelector('.salmon-visually-hidden')?.remove();
  clone.removeAttribute('id');
  clone.removeAttribute('aria-describedby');
  clone.setAttribute('aria-hidden', 'true');
  clone.setAttribute('inert', '');
  Object.assign(clone.style, { position: 'absolute', visibility: 'hidden', inlineSize: `${width}px`, maxInlineSize: 'none' });
  // The innermost decoration element holds the text.
  let target = clone;
  while (target.firstElementChild) target = target.firstElementChild as HTMLElement;
  content.parentNode.insertBefore(clone, content.nextSibling);
  const fits = (value: string): boolean => {
    target.textContent = value;
    return !overflows(clone, lines);
  };
  let result: string | null = null;
  if (!fits(text + suffix)) {
    const parts = graphemes(text);
    const cut = (n: number): string => `${parts.slice(0, n).join('').trimEnd()}…${suffix}`;
    let low = 0;
    let high = parts.length - 1;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (fits(cut(middle))) low = middle;
      else high = middle - 1;
    }
    result = cut(low);
  }
  clone.remove();
  return result;
}
