'use client';

// The hint of a field label (`tooltip` on the fields): a button after the
// label that shows it on hover, keyboard focus or press. Its text names the
// button, so assistive technology reads it without opening anything. Styles:
// `@salmonui/inputs/form/styles.css`.

import { use, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ConfigContext } from '../config.js';
import { themeScopeOf, useOverlayPosition, usePortalTarget, useTopLayer } from '../overlay.js';

const CLOSE_DELAY = 100;

export function LabelTooltip({ children }: { readonly children: ReactNode }): ReactNode {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = (): void => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  // The pointer may cross the gap to the hint.
  const hide = (): void => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY);
  };
  return (
    <>
      <button
        ref={button}
        type="button"
        className="salmon-label-tooltip"
        onPointerEnter={(event) => event.pointerType !== 'touch' && show()}
        onPointerLeave={(event) => event.pointerType !== 'touch' && hide()}
        onFocus={(event) => event.currentTarget.matches(':focus-visible') && show()}
        onBlur={hide}
        onClick={show}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !open) return;
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }}
      >
        <span className="salmon-label-tooltip-name">{children}</span>
      </button>
      {open ? (
        <Hint anchor={button} onEnter={show} onLeave={hide}>
          {children}
        </Hint>
      ) : null}
    </>
  );
}

function Hint({ anchor, children, onEnter, onLeave }: { readonly anchor: { readonly current: HTMLButtonElement | null }; readonly children: ReactNode; readonly onEnter: () => void; readonly onLeave: () => void }): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const config = use(ConfigContext);
  const target = usePortalTarget(() => themeScopeOf(anchor.current, config));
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
