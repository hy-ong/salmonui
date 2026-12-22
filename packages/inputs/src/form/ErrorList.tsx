'use client';

import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../internal/field/field.js';

export interface ErrorListProps {
  readonly errors?: readonly ReactNode[] | undefined;
  readonly warnings?: readonly ReactNode[] | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

/** Messages in the field error's look, for errors that belong to no single control (the ones of a `FormList`). Renders nothing without any. */
export function ErrorList({ errors = [], warnings = [], className, style }: ErrorListProps): ReactNode {
  if (!errors.length && !warnings.length) return null;
  return (
    <div className={cx('salmon-error-list', className)} style={style}>
      {errors.length ? (
        <div className="salmon-field-error" role="alert">
          {errors.map((error, i) => (
            <div key={i}>{error}</div>
          ))}
        </div>
      ) : null}
      {warnings.length ? (
        <div className="salmon-field-warning">
          {warnings.map((warning, i) => (
            <div key={i}>{warning}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
