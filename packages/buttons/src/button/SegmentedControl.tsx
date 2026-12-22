'use client';

import { useRef, type ReactElement } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useFormReset } from './form.js';
import type { ToggleChangeEvent } from './ToggleButton.js';
import { ToggleButtonGroup, type ToggleButtonGroupBaseProps, type ToggleButtonOption } from './ToggleButtonGroup.js';

// `NoInfer`: a `label` (a ReactNode takes numbers and strings too) must not steer `V`, or plain values beside an object are refused.
type SegmentedOption<V extends string | number> = { readonly value: V } & NoInfer<Omit<ToggleButtonOption, 'value'>>;

export interface SegmentedControlProps<V extends string | number = string> extends Omit<ToggleButtonGroupBaseProps, 'children' | 'options' | 'attached' | 'variant' | 'disallowEmpty'> {
  /** The segments: plain values, or objects with a `label`, an `icon` and more. */
  options: readonly (V | SegmentedOption<V>)[];
  /** The selected value. */
  value?: V | undefined;
  /** Initial value when uncontrolled; restored on form reset. Default the first enabled option. */
  defaultValue?: V | undefined;
  onValueChange?: ((value: V, event: ToggleChangeEvent) => void) | undefined;
}

/**
 * A segmented control: one option is always selected, the first enabled one
 * until the user or the application chooses. An attached single
 * `ToggleButtonGroup` (APG Radio Group) whose values may be numbers.
 */
export function SegmentedControl<V extends string | number = string>(props: SegmentedControlProps<V>): ReactElement {
  const { options, value, defaultValue, onValueChange, ref, ...rest } = props;
  const items = options.map((option) => (typeof option === 'object' ? option : { value: option }) as ToggleButtonOption<V>);
  const [chosen, propose] = useControllableState<V | undefined, [ToggleChangeEvent]>(value, defaultValue, onValueChange as ((value: V | undefined, event: ToggleChangeEvent) => void) | undefined, 'SegmentedControl value');
  const initial = defaultValue ?? (items.find((item) => !item.disabled) ?? items[0])?.value;
  const current = chosen ?? initial;
  const root = useRef<HTMLDivElement | null>(null);
  const setRef = useMergedRef(ref, root);
  useFormReset(root, () => value === undefined && current !== initial && propose(initial, Object.freeze({ source: 'api', reason: 'reset' })));
  return (
    <ToggleButtonGroup
      {...rest}
      ref={setRef}
      disallowEmpty
      // The group works on strings: numbers are mapped back through the options.
      options={items.map((item) => ({ ...item, value: String(item.value) }))}
      value={current === undefined ? null : String(current)}
      onValueChange={(key, event) => {
        const item = items.find((option) => String(option.value) === key);
        if (item) propose(item.value, event);
      }}
    />
  );
}
