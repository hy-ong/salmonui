'use client';

// The hint of a field label (`tooltip` on the fields): a button after the
// label that shows it on hover, keyboard focus or press. Its text names the
// button, so assistive technology reads it without opening anything. The box
// (`label-hint.tsx`) is a lazy chunk, loaded when the hint first opens; the
// button and its text are in the server output. Styles:
// `@salmonui/inputs/form/styles.css`.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { loadOnce } from '../load-once.js';

type HintModule = typeof import('./label-hint.js');
const loadHint = loadOnce((): Promise<HintModule> => import('./label-hint.js'));

const CLOSE_DELAY = 100;

export function LabelTooltip({ children }: { readonly children: ReactNode }): ReactNode {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const [hint, setHint] = useState<HintModule | null>(null);
  useEffect(() => {
    if (!open || hint) return;
    let live = true;
    // A failed load leaves the hint closed; the next open tries again.
    loadHint().then(
      (m) => live && setHint(m),
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [open, hint]);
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
      {open && hint ? (
        <hint.LabelHint anchor={button} onEnter={show} onLeave={hide}>
          {children}
        </hint.LabelHint>
      ) : null}
    </>
  );
}
