'use client';

// Client island of Avatar for text longer than two characters: text wider than
// the avatar minus `gap` on each side is scaled down. A DOM write React never
// owns, so the server markup hydrates unchanged.

import { useLayoutEffect, useRef, type ReactElement } from 'react';

export function FitText({ gap, children }: { readonly gap: number; readonly children: string | number }): ReactElement {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const text = ref.current;
    const avatar = text?.closest<HTMLElement>('.salmon-avatar');
    if (!text || !avatar) return undefined;
    // offsetWidth ignores transforms, so the measure is stable.
    const fit = (): void => {
      const room = Math.max(0, avatar.offsetWidth - 2 * gap);
      text.style.transform = text.offsetWidth > room ? `scale(${room / text.offsetWidth})` : '';
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(avatar);
    return () => observer.disconnect();
  }, [gap, children]);
  return (
    <span ref={ref} className="salmon-avatar-fit">
      {children}
    </span>
  );
}
