'use client';

// Input group:
// the bordered box around a native input with start / end adornments and an
// optional clear button. Used by TextField, TextArea, MaskedField,
// NumberField and ColorField.
//
//   <InputGroup size start={startAdornment} end={endAdornment}
//     clear={clearable && value !== '' ? { label, onClear } : null}>
//     <input className="salmon-input" ... />
//   </InputGroup>
//
// `startAddon` / `endAddon` sit outside the border and share its edges: with
// either, `.salmon-input-addons` wraps the group.
//
// The clear button is not in the tab order (Escape clears from the input,
// `clearOnEscape`), and keeps focus in the input on pointer press. The
// password reveal button (`reveal`) also keeps focus in the input on pointer
// press, but stays in the tab order: no key in the input toggles it.

import type { KeyboardEvent, ReactNode } from 'react';
import type { FieldSize } from '../field/field.js';

/** Look of the control's box. */
export type FieldVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';

/** Appearance props shared by the boxed text fields. */
export interface FieldAppearanceProps {
  /** Look of the box. Default `'outlined'`. */
  readonly variant?: FieldVariant | undefined;
  /** Marks the control with the warning color; an error wins. */
  readonly warning?: boolean | undefined;
}

/** Boxes attached outside the control's border. */
export interface FieldAddonProps {
  /** Content attached before the box: text, a button or a select. */
  readonly startAddon?: ReactNode;
  /** Content attached after the box: text, a button or a select. */
  readonly endAddon?: ReactNode;
}

export interface InputGroupProps extends FieldAddonProps {
  readonly children: ReactNode;
  readonly size?: FieldSize | undefined;
  readonly start?: ReactNode;
  readonly end?: ReactNode;
  /** Shows the clear button when set. */
  readonly clear?: { readonly label: string; readonly onClear: () => void } | null | undefined;
  /** Shows the password reveal toggle when set; `controls` is the input id. */
  readonly reveal?: { readonly label: string; readonly pressed: boolean; readonly controls: string; readonly onToggle: () => void; readonly icon?: ReactNode } | null | undefined;
  readonly variant?: FieldVariant | undefined;
  readonly multiline?: boolean | undefined;
  readonly className?: string | undefined;
}

const present = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false;

export function InputGroup({ children, size, start, end, clear, reveal, multiline, variant, startAddon, endAddon, className }: InputGroupProps): ReactNode {
  const group = (
    <div className={className ? `salmon-input-group ${className}` : 'salmon-input-group'} data-size={size ?? 'md'} data-variant={variant === 'outlined' ? undefined : variant} data-multiline={multiline ? '' : undefined} data-salmon-control="">
      {present(start) ? <span className="salmon-input-group-adornment" data-position="start">{start}</span> : null}
      {children}
      {clear ? (
        <button
          type="button"
          className="salmon-input-group-clear"
          tabIndex={-1}
          aria-label={clear.label}
          onPointerDown={(event) => event.preventDefault()}
          onClick={clear.onClear}
        >
          <span className="salmon-input-group-clear-icon" aria-hidden="true" />
        </button>
      ) : null}
      {reveal ? (
        <button
          type="button"
          className="salmon-input-group-reveal"
          aria-label={reveal.label}
          aria-pressed={reveal.pressed}
          aria-controls={reveal.controls}
          onPointerDown={(event) => event.preventDefault()}
          onClick={reveal.onToggle}
        >
          {reveal.icon === undefined ? <span className="salmon-input-group-reveal-icon" aria-hidden="true" /> : <span aria-hidden="true">{reveal.icon}</span>}
        </button>
      ) : null}
      {present(end) ? <span className="salmon-input-group-adornment" data-position="end">{end}</span> : null}
    </div>
  );
  if (!present(startAddon) && !present(endAddon)) return group;
  return (
    <div className="salmon-input-addons" data-size={size ?? 'md'} data-variant={variant === 'outlined' ? undefined : variant}>
      {present(startAddon) ? <span className="salmon-input-addon" data-position="start">{startAddon}</span> : null}
      {group}
      {present(endAddon) ? <span className="salmon-input-addon" data-position="end">{endAddon}</span> : null}
    </div>
  );
}

/** Escape clears a clearable field with a value (not the Escape that cancels an IME composition); returns true when it did. */
export function clearOnEscape(event: KeyboardEvent, enabled: boolean, onClear: () => void): boolean {
  if (!enabled || event.key !== 'Escape' || event.defaultPrevented || event.nativeEvent.isComposing) return false;
  event.preventDefault();
  onClear();
  return true;
}

/** Calls `handler` on Enter, but not on the Enter that confirms an IME composition (keyCode 229 in Safari). */
export function onEnter<E>(event: KeyboardEvent<E>, handler: ((event: KeyboardEvent<E>) => void) | undefined): void {
  if (handler && event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) handler(event);
}
