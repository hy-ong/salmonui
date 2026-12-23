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

/**
 * Where a text of several pieces is cut: the pieces before `index` show, then `text` of that piece
 * (`null`: it is an element and is left out). `rest` is the full text from that piece on.
 */
export interface InlineCut {
  readonly index: number;
  readonly text: string | null;
  readonly rest: string;
}

export interface InlineOptions {
  /** The box the text and its buttons flow in: a block, or an inline block. */
  readonly host: HTMLElement;
  /** The text element inside `host`. */
  readonly content: HTMLElement;
  /** The expand button inside `host`, shown while the text is cut. */
  readonly expand: HTMLElement;
  /** Decoration elements around the text. */
  readonly depth: number;
  /** The children of the text, each in an element of its own; undefined for a plain `text`. */
  readonly pieces: readonly unknown[] | undefined;
  readonly text: string | undefined;
  readonly suffix: string;
  readonly lines: number;
}

/**
 * Cuts the text so that it, an ellipsis, the suffix and the buttons after it
 * fill `lines` lines. `cut` is null when nothing is cut, and when not even the
 * first piece fits. `fills`: the whole text is as wide as the room, so not only forced breaks make its lines.
 * Measures on a hidden copy of `host`; null when it is not laid out.
 */
export function fitInline(options: InlineOptions): { readonly truncated: boolean; readonly text: string; readonly cut: InlineCut | null; readonly fills: boolean } | null {
  const { host, content, expand, depth, pieces, suffix, lines } = options;
  const doc = host.ownerDocument;
  if (host.offsetWidth === 0 || !host.parentNode) return null;
  const clone = host.cloneNode(true) as HTMLElement;
  /** The copy of a node of `host`. */
  const twin = (node: Node): HTMLElement => {
    const path: number[] = [];
    for (let n = node; n !== host; n = n.parentNode!) path.unshift(Array.prototype.indexOf.call(n.parentNode!.childNodes, n));
    return path.reduce<Node>((n, i) => n.childNodes[i]!, clone) as HTMLElement;
  };
  let target = twin(content);
  const button = twin(expand);
  const controls = button.parentElement!;
  target.removeAttribute('data-clamp');
  // Shortened plain text is inside one more element, beside the full text for screen readers.
  const shortened = pieces === undefined && target.firstElementChild?.hasAttribute('aria-hidden');
  for (let i = depth + (shortened ? 1 : 0); i > 0; i--) target = target.firstElementChild as HTMLElement;

  for (const el of [clone, ...clone.children]) for (const name of ['data-lines', 'data-suffix']) el.removeAttribute(name);
  for (const el of [clone, ...clone.querySelectorAll('[id]')]) el.removeAttribute('id');
  clone.setAttribute('data-inline', 'clamp');
  clone.setAttribute('aria-hidden', 'true');
  clone.setAttribute('inert', '');
  const { display, inlineSize } = getComputedStyle(host);
  Object.assign(clone.style, { visibility: 'hidden', maxInlineSize: 'none', blockSize: 'auto', minBlockSize: '0', maxBlockSize: 'none' });

  const units = pieces ? pieces.map((piece) => (typeof piece === 'string' || typeof piece === 'number' ? graphemes(String(piece)) : null)) : [graphemes(options.text ?? '')];
  // After the pieces of a cut text come the ellipsis and the text left out.
  const slots = (pieces ? Array.from(target.children).slice(0, pieces.length) : [doc.createElement('span')]) as HTMLElement[];
  const end = doc.createTextNode('');
  /** Shows the first `count` units (a character of a string, or a whole element); all of them without a count. */
  const write = (count?: number): Omit<InlineCut, 'rest'> | null => {
    let left = count ?? Infinity;
    let cut: Omit<InlineCut, 'rest'> | null = null;
    for (const [index, slot] of slots.entries()) {
      const unit = units[index];
      const size = unit ? unit.length : 1;
      const whole: boolean = !cut && left >= size;
      const shown: string | null = unit ? (whole ? unit : unit.slice(0, cut ? 0 : left)).join('') : null;
      if (unit) slot.textContent = whole ? shown : shown!.trimEnd();
      slot.hidden = !whole && (cut !== null || !unit);
      if (whole) left -= size;
      else cut ??= { index, text: unit ? shown!.trimEnd() : null };
    }
    end.data = cut ? `…${suffix}` : suffix;
    return cut;
  };

  target.replaceChildren(...slots, end);
  write();
  const texts = slots.map((slot) => slot.textContent ?? '');
  host.parentNode.insertBefore(clone, host.nextSibling);
  try {
    // An inline block is as wide as its text, which is cut: the room is that of its containing block.
    let width = inlineSize;
    let fills = true;
    if (display.startsWith('inline')) {
      Object.assign(clone.style, { inlineSize: 'fit-content', maxInlineSize: '100%' });
      const natural = clone.offsetWidth;
      Object.assign(clone.style, { inlineSize: '100%', maxInlineSize: 'none' });
      width = getComputedStyle(clone).inlineSize;
      fills = natural >= clone.offsetWidth;
    }
    Object.assign(clone.style, { position: 'absolute', inlineSize: width });
    /** Height of `count` lines, with the buttons on the last one. */
    const height = (count: number): number => {
      target.replaceChildren();
      for (let i = 0; i < count; i++) target.append(...(i ? [doc.createElement('br')] : []), 'x');
      return clone.offsetHeight;
    };
    const limit = height(lines);
    // Half a line of tolerance: a decoration may make a line a little taller.
    const max = limit + (limit - height(1)) / (lines - 1) / 2;
    target.replaceChildren(...slots, end);

    button.hidden = true;
    controls.hidden = controls.childElementCount === 1;
    write();
    const text = target.textContent ?? '';
    if (clone.offsetHeight <= max) return { truncated: false, text, cut: null, fills };

    button.hidden = false;
    controls.hidden = false;
    let low = 0;
    let high = units.reduce((sum, unit) => sum + (unit ? unit.length : 1), 0) - 1;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      write(middle);
      if (clone.offsetHeight <= max) low = middle;
      else high = middle - 1;
    }
    const cut = write(low);
    return { truncated: true, text, cut: !cut || (cut.index === 0 && cut.text === null) ? null : { ...cut, rest: texts.slice(cut.index).join('') }, fills };
  } finally {
    clone.remove();
  }
}
