'use client';

import { useId, type FieldsetHTMLAttributes, type ReactNode, type Ref } from 'react';
import { cx } from '../internal/field/field.js';

export interface FormSectionProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'title'> {
  /** Heading of the group, rendered as its `<legend>` (the group's accessible name). */
  readonly title?: ReactNode;
  /** Text below the title, referenced by `aria-describedby`. */
  readonly description?: ReactNode;
  /**
   * Marks the title with the required asterisk
   * (`data-required-mark="true"`), for a group that needs an answer as a
   * whole; validation stays the application's. Like any marking ancestor it
   * also marks the required fields inside. Default `false`.
   */
  readonly requiredMark?: boolean | undefined;
  /**
   * An error of the whole group ("Pick at least one slot"), shown below the
   * title and description in the field error's look, announced
   * (`role="alert"`) and referenced by `aria-describedby`. Nothing renders
   * while it is null or `false`.
   */
  readonly error?: ReactNode;
  readonly children?: ReactNode;
  /** The `<fieldset>`. */
  readonly ref?: Ref<HTMLFieldSetElement> | undefined;
}

/**
 * A titled group of fields in a form (`Form.Section`): a `<fieldset>` named
 * by its `<legend>` title, with an optional description. It does not space
 * itself from other sections or lay the fields out: put sections and fields
 * in a Stack or a Grid. Native fieldset attributes (`disabled`, `name`, `form`)
 * pass through.
 */
export function FormSection(props: FormSectionProps): ReactNode {
  const { title, description, requiredMark, error, children, className, ref, ...rest } = props;
  const base = useId();
  const descriptionId = `${base}d`;
  const errorId = `${base}e`;
  const hasDescription = description != null && description !== false;
  const hasError = error != null && error !== false;
  return (
    <fieldset
      data-required-mark={requiredMark ? 'true' : undefined}
      {...rest}
      aria-describedby={cx(hasDescription && descriptionId, hasError && errorId, rest['aria-describedby']) || undefined}
      ref={ref}
      className={cx('salmon-form-section', className)}
    >
      {title != null && title !== false ? <legend className="salmon-form-section-title">{title}</legend> : null}
      {hasDescription ? (
        <p className="salmon-form-section-description" id={descriptionId}>
          {description}
        </p>
      ) : null}
      {hasError ? (
        <div className="salmon-field-error salmon-form-section-error" id={errorId} role="alert">
          {error}
        </div>
      ) : null}
      {children}
    </fieldset>
  );
}
