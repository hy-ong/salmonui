'use client';

import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useDisabled } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { applyRovingMove, rovingMove } from '@salmonui/core/internal/roving';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { ButtonGroupContext, compose, type ButtonShape, type ButtonSize, type ButtonTone, type ButtonVariant, type ChangeSource } from './context.js';
import { useFormReset } from './form.js';
import { ToggleGroupContext, type ToggleGroupState } from './toggle-context.js';
import { ToggleButton, type ToggleButtonProps, type ToggleChangeEvent } from './ToggleButton.js';

/** One item of the `options` form. */
export interface ToggleButtonOption<V extends string | number = string> {
  readonly value: V;
  /** Item content. Default the value; without it, an option with an `icon` is icon-only and needs `aria-label`. */
  readonly label?: ReactNode;
  /** Decorative icon before the label. */
  readonly icon?: ReactNode;
  readonly disabled?: boolean | undefined;
  readonly title?: string | undefined;
  readonly 'aria-label'?: string | undefined;
  readonly className?: string | undefined;
}

export interface ToggleButtonGroupBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  /** `ToggleButton` items, each with a `value`. */
  children?: ReactNode;
  /** Data form of the items: plain values or objects. `children` win over it. */
  options?: readonly (string | ToggleButtonOption)[] | undefined;
  /** Layout and arrow-key axis. Default `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical' | undefined;
  /** Joined borders. Default `true`, `false` for `variant="chip"`. */
  attached?: boolean | undefined;
  /** Default `variant` of the items; `'chip'` gives choice and filter chips. */
  variant?: ButtonVariant | undefined;
  /** Default `tone` of the items. */
  tone?: ButtonTone | undefined;
  /** Default `size` of the items. */
  size?: ButtonSize | undefined;
  /** Corner shape of the group and default `shape` of the items. Default `'rounded'`. */
  shape?: ButtonShape | undefined;
  /** Fills the inline size of its container, the items in equal widths (`data-full-width`). Default `false`. */
  fullWidth?: boolean | undefined;
  /** Disables every item; nothing is submitted while disabled. */
  disabled?: boolean | undefined;
  /** Keeps one value selected (single) or at least one (multiple). Default `false`. */
  disallowEmpty?: boolean | undefined;
  /** Form field name: one hidden input per selected value. */
  name?: string | undefined;
  ref?: Ref<HTMLDivElement> | undefined;
}

export interface ToggleButtonGroupSingleProps extends ToggleButtonGroupBaseProps {
  /** APG Radio Group: `role="radiogroup"`, items `role="radio"`; arrow keys move and select. */
  selectionMode?: 'single' | undefined;
  value?: string | null | undefined;
  defaultValue?: string | null | undefined;
  onValueChange?: ((value: string | null, event: ToggleChangeEvent) => void) | undefined;
}

export interface ToggleButtonGroupMultipleProps extends ToggleButtonGroupBaseProps {
  /** A group of toggle buttons: `role="group"`, items `aria-pressed`; arrow keys move focus. */
  selectionMode: 'multiple';
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  onValueChange?: ((value: readonly string[], event: ToggleChangeEvent) => void) | undefined;
}

export type ToggleButtonGroupProps = ToggleButtonGroupSingleProps | ToggleButtonGroupMultipleProps;

type Value = string | null | readonly string[];
const NONE: readonly string[] = Object.freeze([]);
const ITEM = '[data-salmon-toggle-item]';

/** Takes part in the roving focus: a loading item keeps focus, a disabled one (`aria-disabled` when `render` swaps the element) is skipped. */
function focusable(item: HTMLElement): boolean {
  return !(item as HTMLButtonElement).disabled && (item.getAttribute('aria-disabled') !== 'true' || item.hasAttribute('data-loading'));
}

function itemsOf(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(ITEM)].filter((el) => el.closest('.salmon-toggle-button-group') === root);
}

/** `options` as the equivalent `ToggleButton` children. */
function renderOptions(options: readonly (string | ToggleButtonOption)[]): ReactNode {
  return options.map((option) => {
    const { label, icon, ...item }: ToggleButtonOption = typeof option === 'string' ? { value: option } : option;
    const iconOnly = icon != null && label == null;
    // An icon-only option brings its `aria-label`; Button warns in development when it does not.
    const props = { ...item, iconOnly, iconStart: icon, children: iconOnly ? null : (label ?? item.value) } as ToggleButtonProps;
    return <ToggleButton key={item.value} {...props} />;
  });
}

/**
 * The raised tile of a segmented control slides from the last selected
 * segment to the new one: button.css draws it on `data-sliding` and animates
 * it from this offset and size. Measured only when the selection changes.
 */
function slideTile(from: HTMLElement, to: HTMLElement): void {
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  const x = getComputedStyle(to).direction === 'rtl' ? a.right - b.right : a.left - b.left;
  for (const [name, px] of [['x', x], ['y', a.top - b.top], ['w', a.width], ['h', a.height]] as const) to.style.setProperty(`--salmon-toggle-button-slide-${name}`, `${px}px`);
  to.setAttribute('data-sliding', '');
}

/**
 * A selection group of `ToggleButton`s with one tab stop (roving tabindex;
 * arrow keys, Home / End, mirrored in RTL). `.salmon-toggle-button-group`
 * with `data-selection-mode`, `data-orientation`, `data-attached`,
 * `data-shape`, `data-full-width`.
 */
export function ToggleButtonGroup(props: ToggleButtonGroupProps): ReactElement {
  const {
    children,
    options,
    selectionMode,
    value,
    defaultValue,
    onValueChange,
    orientation = 'horizontal',
    variant,
    attached = variant !== 'chip',
    tone,
    size,
    shape,
    fullWidth = false,
    disabled: ownDisabled,
    disallowEmpty = false,
    name,
    className,
    onKeyDown,
    onBlur,
    ref,
    ...rest
  } = props;
  const disabled = useDisabled(ownDisabled);
  const multiple = selectionMode === 'multiple';
  const [current, propose] = useControllableState<Value, [ToggleChangeEvent]>(
    value,
    defaultValue ?? (multiple ? NONE : null),
    onValueChange as ((value: Value, event: ToggleChangeEvent) => void) | undefined,
    'ToggleButtonGroup value',
  );
  const set = (next: Value, source: ChangeSource, reason: ToggleChangeEvent['reason']) => propose(next, Object.freeze({ source, reason }));
  const selected: readonly string[] = multiple ? ((current as readonly string[] | null) ?? NONE) : current == null ? NONE : [current as string];
  const [focusValue, setFocusValue] = useState<string | null>(null);
  // The first enabled item, for as long as `selected` is the selection that gave no tab stop.
  const [fallback, setFallback] = useState<{ readonly value: string; readonly selected: string | undefined } | null>(null);
  const root = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, root);
  const initial = defaultValue ?? (multiple ? NONE : null);
  useFormReset(root, () => value === undefined && set(initial, 'api', 'reset'));
  // One tab stop: the focused item, else the (first) selected item, else the
  // first enabled item, found in the DOM after commit (no children traversal).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = itemsOf(el);
    // The selected item can take the tab stop (again): it loaded later, or was enabled.
    if (fallback && items.some((item) => item.dataset['value'] === selected[0] && focusable(item))) return setFallback(null);
    if (items.some((item) => item.tabIndex === 0 && focusable(item))) return;
    // The focused item is gone or disabled: the selection decides again.
    if (focusValue !== null) return setFocusValue(null);
    const first = items.find(focusable)?.dataset['value'];
    if (first !== undefined && (fallback?.value !== first || fallback.selected !== selected[0])) setFallback({ value: first, selected: selected[0] });
  });

  const tile = useRef<HTMLElement | null>(null);
  const segmented = attached && !multiple;
  useLayoutEffect(() => {
    const el = root.current;
    const from = tile.current;
    const to = (tile.current = (segmented && el && itemsOf(el).find((item) => item.hasAttribute('data-pressed'))) || null);
    if (from?.isConnected && to && from !== to) slideTile(from, to);
  }, [segmented, selected[0]]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (item: string, source: ChangeSource) => {
    const on = selected.includes(item);
    if (multiple) {
      if (on && disallowEmpty && selected.length === 1) return;
      set(on ? selected.filter((v) => v !== item) : [...selected, item], source, 'toggle');
    } else if (!on) set(item, source, 'toggle');
    else if (!disallowEmpty) set(null, source, 'toggle');
  };
  const state: ToggleGroupState = {
    mode: multiple ? 'multiple' : 'single',
    disabled,
    tabStop: focusValue ?? (fallback && fallback.selected === selected[0] ? fallback.value : (selected[0] ?? null)),
    isSelected: (item) => selected.includes(item),
    toggle,
    focused: setFocusValue,
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const el = root.current;
    if (!el || !target.matches(ITEM)) return;
    const move = rovingMove(event.key, { orientation: 'both', rtl: getComputedStyle(target).direction === 'rtl' });
    if (!move) return;
    const items = itemsOf(el);
    const enabled = (i: number) => focusable(items[i] as HTMLElement);
    const next = items[applyRovingMove(move, items.length, items.indexOf(target), enabled)];
    if (!next || next === target) return;
    event.preventDefault();
    next.focus();
    const item = next.dataset['value'];
    // Radio group: moving selects (APG Radio Group). A loading item ignores activation.
    if (!multiple && next.getAttribute('aria-disabled') !== 'true' && item !== undefined && !selected.includes(item)) toggle(item, 'keyboard');
  };

  return (
    <div
      role={multiple ? 'group' : 'radiogroup'}
      aria-orientation={multiple ? undefined : orientation}
      {...rest}
      ref={setRef}
      className={className ? `salmon-toggle-button-group ${className}` : 'salmon-toggle-button-group'}
      data-selection-mode={multiple ? 'multiple' : 'single'}
      data-orientation={orientation}
      data-attached={attached ? '' : undefined}
      data-shape={shape}
      data-full-width={fullWidth ? '' : undefined}
      onKeyDown={compose(onKeyDown, handleKeyDown)}
      onBlur={(event) => {
        onBlur?.(event);
        // Radio group: Tab comes back to the checked radio (APG), not to the last focused one.
        if (!multiple && !event.currentTarget.contains(event.relatedTarget)) setFocusValue(null);
      }}
    >
      <ButtonGroupContext value={{ variant, tone, size, shape, disabled }}>
        <ToggleGroupContext value={state}>{children ?? (options && renderOptions(options))}</ToggleGroupContext>
      </ButtonGroupContext>
      {name && !disabled ? selected.map((item) => <input key={item} type="hidden" name={name} value={item} />) : null}
    </div>
  );
}
