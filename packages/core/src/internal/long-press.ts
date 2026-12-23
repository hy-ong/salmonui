// Touch long press of a `contextMenu` trigger: iOS sends no `contextmenu`
// event, so a timer opens it there; where the browser does send one
// (Android), the two count as one press. The state lives in the returned
// object, never in React state.

import type { PointerEvent, TouchEvent } from 'react';

/** A touch held this long (ms) without moving further than the slop (px) is a long press. */
export const LONG_PRESS_MS = 500;
export const LONG_PRESS_SLOP = 8;

export interface LongPress {
  /** From `pointerdown`: `onPress` runs once the touch was held. */
  start(event: PointerEvent, onPress: () => void): void;
  /** From `contextmenu`: true when it belongs to a touch press, which `onPress` then has answered. */
  menu(): boolean;
  /** Drops a press still waiting. */
  cancel(): void;
  /** The finger opened something and may still be down. */
  readonly fired: boolean;
  /** For the element with the `pointerdown` handler. */
  readonly handlers: {
    readonly onPointerMove: (event: PointerEvent) => void;
    readonly onPointerUp: () => void;
    readonly onPointerCancel: () => void;
    readonly onTouchEnd: (event: TouchEvent) => void;
  };
}

export function createLongPress(): LongPress {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let press: (() => void) | undefined;
  let fired = false;
  let x = 0;
  let y = 0;
  const cancel = (): void => {
    clearTimeout(timer);
    press = undefined;
  };
  const fire = (): void => {
    const run = press;
    cancel();
    fired = true;
    run?.();
  };
  return {
    start(event, onPress) {
      cancel();
      fired = false;
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      x = event.clientX;
      y = event.clientY;
      press = onPress;
      timer = setTimeout(fire, LONG_PRESS_MS);
    },
    menu() {
      if (press) fire();
      return fired;
    },
    cancel,
    get fired() {
      return fired;
    },
    handlers: {
      onPointerMove(event) {
        if (press && Math.hypot(event.clientX - x, event.clientY - y) > LONG_PRESS_SLOP) cancel();
      },
      onPointerUp: cancel,
      onPointerCancel: cancel,
      // The release is no click: it would toggle what the press opened or move the focus out of it.
      onTouchEnd(event) {
        if (fired && event.cancelable) event.preventDefault();
      },
    },
  };
}
