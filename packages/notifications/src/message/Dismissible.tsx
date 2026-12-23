'use client';

// The root of a `dismissible` Message: a "use client" island that hides
// itself. The close press fixes the height and sets `data-closing`; the
// stylesheet collapses it, and the message unmounts when its transitions
// have finished (at once under reduced motion or without the stylesheet).
import { useEffect, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { MessageDismiss } from './Dismiss.js';
import type { MessageLocaleText } from './Message.js';

export interface DismissibleMessageProps {
  /** Props of the message element. */
  root: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> | undefined };
  /** Renders no element (a `hidden` live message) and keeps the closed state. */
  absent: boolean | undefined;
  text: Partial<MessageLocaleText> | undefined;
  icon: ReactNode;
  onDismiss: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  onAfterClose: (() => void) | undefined;
  children: ReactNode;
}

/** @internal */
export function DismissibleMessage({ root, absent, text, icon, onDismiss, onAfterClose, children }: DismissibleMessageProps): ReactElement | null {
  // The height to collapse from while closing; null while open, -1 once closed.
  const [height, setHeight] = useState<number | null>(null);
  const element = useRef<HTMLDivElement>(null);
  const ref = useMergedRef(root.ref, element);
  const after = useRef(onAfterClose);
  useEffect(() => {
    after.current = onAfterClose;
  });
  const closing = height !== null && height >= 0;
  useEffect(() => {
    const el = element.current;
    if (!closing) return;
    let live = true;
    // The fixed height is in the committed style; read it, then collapse.
    // Without an element (`absent`) there is nothing to animate.
    void el?.offsetHeight;
    el?.setAttribute('data-closing', '');
    void Promise.allSettled(el?.getAnimations().map((animation) => animation.finished) ?? []).then(() => {
      if (!live) return;
      setHeight(-1);
      after.current?.();
    });
    return () => {
      live = false;
    };
  }, [closing, absent]);
  if (height === -1 || absent) return null;
  return (
    <div {...root} ref={ref} style={closing ? { ...root.style, blockSize: height } : root.style} inert={closing || undefined}>
      {children}
      <MessageDismiss
        text={text}
        icon={icon}
        onDismiss={(event) => {
          onDismiss?.(event);
          if (!event.defaultPrevented) setHeight(element.current?.offsetHeight ?? 0);
        }}
      />
    </div>
  );
}
