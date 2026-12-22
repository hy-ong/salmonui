'use client';

// StatisticTimer: a countdown to a time, or the time elapsed since one. The
// clock is read only in effects and timeouts: the server and the hydration
// render a hidden zero of the same shape. Each tick reads Date.now() again,
// so a throttled background tab does not drift.

import { useLayoutEffect, useRef, useState, type ReactElement } from 'react';
import { formatDuration, showsMilliseconds } from './format.js';
import { StatisticFrame, type StatisticBaseProps } from './frame.js';

export interface StatisticTimerProps extends StatisticBaseProps {
  /** Countdown: the target time; count up: the start time. Milliseconds since the epoch, or a Date. */
  readonly value: number | Date;
  /** Default `'down'`. */
  readonly direction?: 'down' | 'up' | undefined;
  /** `Y M D H m s S` tokens, `[...]` for literal text. Default `'HH:mm:ss'`. */
  readonly format?: string | undefined;
  /** Each tick: milliseconds left (`down`) or elapsed (`up`). */
  readonly onValueChange?: ((milliseconds: number) => void) | undefined;
  /** Once, when a running countdown reaches zero. Not called for a target that had already passed. */
  readonly onFinish?: (() => void) | undefined;
}

/** Timer statistic (`.salmon-statistic`, value with `role="timer"`). */
export function StatisticTimer(props: StatisticTimerProps): ReactElement {
  const { value, direction = 'down', format = 'HH:mm:ss', onValueChange, onFinish, ...rest } = props;
  const time = typeof value === 'number' ? value : value.getTime();
  const down = direction === 'down';
  const fast = showsMilliseconds(format);
  const [now, setNow] = useState<number | null>(null);

  // The latest callbacks, so a new identity does not restart the timer.
  const callbacks = useRef({ onValueChange, onFinish });
  useLayoutEffect(() => {
    callbacks.current = { onValueChange, onFinish };
  });

  useLayoutEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const schedule = (current: number): void => {
      if (down) {
        const remaining = time - current;
        if (remaining > 0) timeout = setTimeout(tick, Math.min(remaining, fast ? 33 : (remaining % 1000) + 1));
      } else {
        // The second boundary also for a start in the future (a negative elapsed time).
        const elapsed = current - time;
        timeout = setTimeout(tick, fast ? 33 : 1000 - (((elapsed % 1000) + 1000) % 1000));
      }
    };
    const tick = (): void => {
      const current = Date.now();
      const milliseconds = Math.max(0, down ? time - current : current - time);
      setNow(current);
      schedule(current);
      callbacks.current.onValueChange?.(milliseconds);
      if (down && milliseconds === 0) callbacks.current.onFinish?.();
    };
    const start = Date.now();
    setNow(start);
    schedule(start);
    return () => clearTimeout(timeout);
  }, [time, down, fast]);

  const milliseconds = now === null ? 0 : down ? time - now : now - time;
  return (
    <StatisticFrame {...rest} timer pending={now === null}>
      {formatDuration(milliseconds, format)}
    </StatisticFrame>
  );
}
