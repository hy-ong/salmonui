import type { UIEvent } from 'react';
import type { DropdownControlProps } from './types.js';

/** Within this distance of the end the list counts as scrolled to its end (one row). */
const END_DISTANCE = 32;

/** Scroll handler of a popup list: the window update, `onPopupScroll` and `onScrollToEnd` (once per list length until it is scrolled away; `reported` holds that length). */
export function listScroll(reported: { current: number }, count: number, { onPopupScroll, onScrollToEnd }: Pick<DropdownControlProps, 'onPopupScroll' | 'onScrollToEnd'>, own?: () => void): ((event: UIEvent<HTMLElement>) => void) | undefined {
  if (!own && !onPopupScroll && !onScrollToEnd) return undefined;
  return (event) => {
    own?.();
    onPopupScroll?.(event);
    const el = event.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight > END_DISTANCE) reported.current = -1;
    else if (reported.current !== count) {
      reported.current = count;
      onScrollToEnd?.();
    }
  };
}
