// The one place where fields meet the values of their `Form`. Every field
// component calls `useFormControl` on its props first: in a form that holds
// its values the component gets the form's value and a change handler that
// writes it back, as if a parent controlled it, so no component has form
// code of its own. The `size` and `disabled` of the form, then of `ConfigProvider`, are filled in here too
// (and the `variant` of `ConfigProvider` for a field with one), and the shared props that no native element may get (`tooltip`,
// `hasFeedback`, `normalize`, `preserve`) are taken off the props.

import { use, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { ConfigContext } from '../config.js';
import { FormContext, type FieldBinding } from './context.js';

/** Props `useFormControl` handles for every field. */
export interface FormControlProps {
  /** A hint shown from a button after the label, or after a Checkbox or Switch (styles: `@salmonui/inputs/form/styles.css`). */
  readonly tooltip?: ReactNode;
  /** Shows the validation state as an icon in the control, or beside one without an input box (styles: `@salmonui/inputs/form/styles.css`). */
  readonly hasFeedback?: boolean | undefined;
  /** Changes the value the user entered before a `Form` that holds its values stores it. */
  readonly normalize?: { bivarianceHack(value: unknown, previous: unknown, values: object): unknown }['bivarianceHack'] | undefined;
  /** Whether a `Form` that holds its values keeps this one after the field unmounts. Default: the form's `preserve`. */
  readonly preserve?: boolean | undefined;
}

/** `tooltip` and `hasFeedback` of a field. */
export interface FieldExtras {
  readonly tooltip: ReactNode;
  readonly hasFeedback: boolean;
}

/** Carries `FieldExtras` on the props: a symbol key survives a spread and never reaches a DOM element. */
const EXTRAS = Symbol('salmon.field');
/** Set on props that already went through `useFormControl` (a field part passing them on to the bare control). */
const DONE = Symbol('salmon.control');
const NO_EXTRAS: FieldExtras = Object.freeze({ tooltip: undefined, hasFeedback: false });

export const fieldExtrasOf = (props: object): FieldExtras => (props as { readonly [EXTRAS]?: FieldExtras })[EXTRAS] ?? NO_EXTRAS;

/** Names of a component's value props and the value it reports while empty. */
export interface ControlSpec {
  readonly value: string;
  readonly initial: string;
  readonly change: string;
  readonly empty: (props: Readonly<Record<string, unknown>>) => unknown;
}

/** `value` / `defaultValue` / `onValueChange` with the given empty value. */
export const controlSpec = (empty: ControlSpec['empty'], value = 'value', initial = 'defaultValue', change = 'onValueChange'): ControlSpec => Object.freeze({ value, initial, change, empty });

export const TEXT_CONTROL = controlSpec(() => '');
export const NULL_CONTROL = controlSpec(() => null);
const NO_VALUES: readonly never[] = Object.freeze([]);
export const LIST_CONTROL = controlSpec(() => NO_VALUES);
/** `null`, or an empty array with `multiple`. */
export const CHOICE_CONTROL = controlSpec((props) => (props['multiple'] === true ? NO_VALUES : null));

const noSubscribe = (): (() => void) => () => {};
const FROM_FORM = Object.freeze({ source: 'api', reason: 'reset' });

/** `props` with the form's value, and the size and disabled state of the form or `ConfigProvider` (see the file comment). `framed`: the field has a `variant`. */
export function useFormControl<P extends object>(props: P, spec: ControlSpec, framed = false): P {
  const form = use(FormContext);
  const config = use(ConfigContext);
  const own = props as Readonly<Record<string, unknown>>;
  const name = (own['name'] as string | undefined) || '';
  const done = (props as { readonly [DONE]?: true })[DONE];
  const store = name && !done ? form?.values : undefined;
  const given = own[spec.value];
  const controlled = given !== undefined;
  const change = own[spec.change] as ((value: unknown, ...rest: unknown[]) => void) | undefined;
  const [binding] = useState<FieldBinding>(() => ({ touched: false, initial: own[spec.initial], empty: undefined, propose: undefined }));
  const { tooltip, hasFeedback, normalize, preserve } = own as FormControlProps;
  const empty = store ? spec.empty(own) : undefined;
  const read = (): unknown => (store ? ((store.has(name) ? undefined : binding.initial) ?? store.get(name) ?? empty) : undefined);
  const stored = useSyncExternalStore(store?.subscribe ?? noSubscribe, read, read);
  useEffect(() => {
    binding.empty = empty;
    binding.preserve = preserve;
    binding.propose = controlled ? (value) => change?.(value, FROM_FORM) : undefined;
  });
  useEffect(() => store?.bind(name, binding), [store, name, binding]);
  // A `value` prop wins: the form takes it over, also after the parent refused a change.
  useEffect(() => {
    if (controlled && !Object.is(stored, given)) store?.mirror(name, given);
  }, [store, name, controlled, given, stored]);

  const extras = tooltip != null || hasFeedback === true;
  // The component's own prop, then the form, then `ConfigProvider`.
  const size = own['size'] ?? form?.size ?? config?.size;
  const disabled = own['disabled'] ?? form?.disabled ?? config?.disabled;
  const variant = own['variant'] ?? (framed ? config?.variant : undefined);
  if (done || (!store && !extras && normalize === undefined && preserve === undefined && hasFeedback === undefined && size === own['size'] && disabled === own['disabled'] && variant === own['variant'])) return props;

  const { tooltip: _tooltip, hasFeedback: _hasFeedback, normalize: _normalize, preserve: _preserve, ...out } = own as Record<string | symbol, unknown>;
  if (extras) out[EXTRAS] = { tooltip, hasFeedback: hasFeedback === true } satisfies FieldExtras;
  if (size !== undefined) out['size'] = size;
  if (disabled !== undefined) out['disabled'] = disabled;
  if (variant !== undefined) out['variant'] = variant;
  if (store) {
    out[DONE] = true;
    if (!controlled) out[spec.value] = stored;
    out[spec.change] = (value: unknown, ...rest: unknown[]) => {
      // The form resets its values itself.
      if (!controlled && (rest[0] as { readonly reason?: unknown } | undefined)?.reason === 'reset') return change?.(value, ...rest);
      const next = normalize ? normalize(value, store.get(name), store.all()) : value;
      store.change(name, next);
      change?.(next, ...rest);
    };
  }
  return out as P;
}
