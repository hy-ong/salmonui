'use client';

import type { ReactNode } from 'react';
import { ToggleField, type ToggleFieldProps } from '../internal/toggle-field.js';

export type { CheckedChangeDetails } from '../internal/toggle-field.js';
export type { LabelPlacement } from '../internal/toggle-input.js';

export interface SwitchProps extends ToggleFieldProps {
  /** Icon drawn inside the thumb; decorative. */
  readonly thumbIcon?: ReactNode;
  /** Shows a spinner in the thumb (instead of `thumbIcon`) and sets `aria-busy`. The switch cannot be toggled; it keeps the focus and its form value. */
  readonly loading?: boolean | undefined;
  /** Content inside the track while on; decorative. */
  readonly checkedContent?: ReactNode;
  /** Content inside the track while off; decorative. */
  readonly uncheckedContent?: ReactNode;
}

const given = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false;

/**
 * Switch: a native
 * `<input type="checkbox" role="switch">` drawn as a track and thumb,
 * labelled by its children. Space toggles; the checked state is the
 * native one. `ref` is the input; unknown props go to the input,
 * `className` / `style` to the root.
 */
export function Switch(props: SwitchProps): ReactNode {
  const { loading, thumbIcon, checkedContent, uncheckedContent } = props;
  // A Switch given `loading` keeps the thumb overlay while it is false, so the input is not remounted.
  const extra = loading ? (
    <span className="salmon-switch-spinner" />
  ) : given(thumbIcon) ? (
    <span className="salmon-switch-thumb-icon">{thumbIcon}</span>
  ) : loading === undefined ? undefined : (
    <></>
  );
  const trackContent =
    given(checkedContent) || given(uncheckedContent) ? (
      <span className="salmon-switch-content" aria-hidden="true">
        <span className="salmon-switch-content-checked">{checkedContent}</span>
        <span className="salmon-switch-content-unchecked">{uncheckedContent}</span>
      </span>
    ) : undefined;
  return <ToggleField {...props} busy={loading} kind="switch" extra={extra} trackContent={trackContent} />;
}
