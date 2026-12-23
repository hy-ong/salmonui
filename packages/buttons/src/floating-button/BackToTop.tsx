'use client';

import { use, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactElement, type ReactNode, type RefObject } from 'react';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { Button, type ButtonBaseProps, type ButtonProps } from '../button/Button.js';
import { ButtonGroupContext, compose } from '../button/context.js';

/** Strings of `BackToTop`: the `backToTop` family of a `LocaleProvider`. */
export interface BackToTopLocaleText {
  /** Accessible name of the icon-only button. */
  readonly label?: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly backToTop?: BackToTopLocaleText | undefined;
  }
}

export interface BackToTopProps extends Omit<ButtonBaseProps, 'children' | 'iconOnly' | 'render' | 'repeat' | 'onRepeat'> {
  /** Text next to the icon; without it the button is icon-only, named by `localeText.label`. */
  children?: ReactNode;
  /** The scrolling element (default the window). */
  target?: RefObject<HTMLElement | null> | undefined;
  /** Scroll distance in px from which the button shows. Default 400. */
  threshold?: number | undefined;
  /** Draws the scroll progress as a ring around the button edge. Default `false`. */
  showProgress?: boolean | undefined;
  localeText?: BackToTopLocaleText | undefined;
}

const ARROW_UP = (
  <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d="M8 13V3.5M3.5 7.5 8 3l4.5 4.5" />
  </svg>
);

// Written to the element, not held in state: a scroll then renders nothing.
function writeProgress(scroller: Window | HTMLElement, button: HTMLElement): void {
  const el = scroller instanceof Window ? scroller.document.documentElement : scroller;
  const range = el.scrollHeight - el.clientHeight;
  const ratio = range > 0 ? (scroller instanceof Window ? scroller.scrollY : el.scrollTop) / range : 0;
  button.style.setProperty('--salmon-back-to-top-progress', String(Math.min(1, Math.max(0, ratio))));
}

/**
 * A floating button that appears once its target has scrolled past
 * `threshold` and scrolls it back to the top (at once under
 * `prefers-reduced-motion`). Renders nothing on the server.
 */
export function BackToTop(props: BackToTopProps): ReactElement | null {
  const { target, threshold = 400, showProgress = false, ref, localeText, children, floating, iconStart = ARROW_UP, onClick, ...rest } = props;
  const text = useLocaleText('backToTop', localeText);
  const grouped = use(ButtonGroupContext)?.floating;
  const [visible, setVisible] = useState(false);
  const button = useRef<HTMLButtonElement | null>(null);
  const buttonRef = useMergedRef(ref, button);
  useEffect(() => {
    const el = target ? target.current : window;
    if (!el) return;
    const update = (): void => {
      setVisible((el instanceof Window ? el.scrollY : el.scrollTop) >= threshold);
      if (showProgress && button.current) writeProgress(el, button.current);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    return () => el.removeEventListener('scroll', update);
  }, [target, threshold, showProgress]);
  // The button mounts after the scroll that reveals it: set its ring before paint.
  useLayoutEffect(() => {
    const el = target ? target.current : window;
    if (visible && showProgress && el && button.current) writeProgress(el, button.current);
  }, [visible, showProgress, target]);
  if (!visible) return null;
  const label = text?.label ?? 'Back to top';
  const own = {
    'aria-label': children == null ? label : undefined,
    ...rest,
    ref: buttonRef,
    'data-scroll-progress': showProgress ? '' : undefined,
    iconOnly: children == null,
    floating: grouped ? undefined : (floating ?? true),
    iconStart,
    children,
    onClick: compose<MouseEvent<HTMLButtonElement>>(onClick, () => {
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      (target ? target.current : window)?.scrollTo({ top: 0, behavior });
    }),
  } as ButtonProps;
  return <Button {...own} />;
}
