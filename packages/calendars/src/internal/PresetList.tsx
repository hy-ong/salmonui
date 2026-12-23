'use client';

// The preset listbox of DatePicker and DateRangePicker, in their lazy popup
// chunks: one tab stop, Up / Down / Home / End move and Enter or Space chooses.

import { useId, useState, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { cx, sourceOf, type ChangeSource } from './picker.js';

export interface PresetListProps {
  readonly ref?: Ref<HTMLDivElement> | undefined;
  readonly 'aria-label': string;
  readonly className?: string | undefined;
  readonly optionClassName?: string | undefined;
  readonly items: readonly { readonly label: ReactNode; readonly selected: boolean; readonly disabled?: boolean | undefined }[];
  readonly onChoose: (index: number, source: ChangeSource) => void;
  /** The enabled preset under the pointer, `null` when it leaves. */
  readonly onHover?: ((index: number | null) => void) | undefined;
}

export function PresetList(props: PresetListProps) {
  const { items } = props;
  const id = useId();
  const [active, setActive] = useState(0);
  if (!items.length) return null;
  const choose = (i: number, source: ChangeSource): void => {
    if (items[i] && !items[i].disabled) props.onChoose(i, source);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.altKey) return;
    let next = active;
    if (e.key === 'ArrowDown') next = Math.min(items.length - 1, active + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, active - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else if (e.key === 'Enter' || e.key === ' ') choose(active, 'keyboard');
    else return;
    e.preventDefault();
    setActive(next);
  };
  return (
    <div ref={props.ref} role="listbox" tabIndex={0} className={cx('salmon-picker__presets', props.className)} aria-label={props['aria-label']} aria-activedescendant={`${id}-${active}`} onKeyDown={onKeyDown} onPointerLeave={() => props.onHover?.(null)}>
      {items.map((item, i) => (
        <div
          key={i}
          id={`${id}-${i}`}
          role="option"
          className={cx('salmon-picker__preset', props.optionClassName)}
          aria-selected={item.selected}
          aria-disabled={item.disabled || undefined}
          data-active={i === active ? '' : undefined}
          data-selected={item.selected ? '' : undefined}
          onPointerEnter={() => props.onHover?.(item.disabled ? null : i)}
          onClick={(e) => {
            setActive(i);
            choose(i, sourceOf(e));
          }}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
}
