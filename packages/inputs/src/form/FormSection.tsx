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
  readonly children?: ReactNode;
  /** The `<fieldset>`. */
  readonly ref?: Ref<HTMLFieldSetElement> | undefined;
}

/**
 * A titled group of fields in a form (`Form.Section`): a `<fieldset>` named
 * by its `<legend>` title, with an optional description, spaced from the
 * sections around it. It does not lay the fields out: arrange the children
 * as the form needs. Native fieldset attributes (`disabled`, `name`, `form`)
 * pass through.
 */
export function FormSection(props: FormSectionProps): ReactNode {
  const { title, description, requiredMark, children, className, ref, ...rest } = props;
  const descriptionId = `${useId()}d`;
  const hasDescription = description != null && description !== false;
  return (
    <fieldset
      data-required-mark={requiredMark ? 'true' : undefined}
      {...rest}
      aria-describedby={hasDescription ? cx(descriptionId, rest['aria-describedby']) : rest['aria-describedby']}
      ref={ref}
      className={cx('salmon-form-section', className)}
    >
      {title != null && title !== false ? <legend className="salmon-form-section-title">{title}</legend> : null}
      {hasDescription ? (
        <p className="salmon-form-section-description" id={descriptionId}>
          {description}
        </p>
      ) : null}
      {children}
    </fieldset>
  );
}
