'use client';

// The box of a label's hint: a lazy chunk of `label-tooltip.tsx`, because
// the positioning and top layer code is most of its size and few fields
// have a `tooltip`.

import { useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { themeScopeOf, useOverlayPosition, usePortalTarget, useTopLayer } from '../overlay.js';

export interface LabelHintProps {
  readonly anchor: { readonly current: HTMLButtonElement | null };
  readonly children: ReactNode;
  readonly onEnter: () => void;
  readonly onLeave: () => void;
}

export function LabelHint({ anchor, children, onEnter, onLeave }: LabelHintProps): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const target = usePortalTarget(() => themeScopeOf(anchor.current));
  useTopLayer(ref, true, 'hint');
  useOverlayPosition(ref, () => anchor.current, { placement: 'top', offset: 6 });
  if (!target) return null;
  return createPortal(
    <div ref={ref} className="salmon-label-tooltip-popup" style={{ position: 'fixed', top: 0, left: 0, margin: 0 }} aria-hidden="true" data-salmon-overlay="" onPointerEnter={onEnter} onPointerLeave={onLeave}>
      {children}
    </div>,
    target,
  );
}
