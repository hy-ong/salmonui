// Section: a titled part of a page or a dialog that is not a form (a form
// groups its fields with Form.Section from @salmonui/inputs/form, a
// fieldset). A <section> with a heading title, an optional description and
// the children. A plain element: no hooks, no context, no 'use client', so it
// renders in React Server Components.

import type { HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Heading of the section, rendered as an `<h3>` (see `level`). */
  readonly title?: ReactNode;
  /** Text below the title, a `<p>`. */
  readonly description?: ReactNode;
  /** Heading level of the title. Default 3. */
  readonly level?: 1 | 2 | 3 | 4 | 5 | 6 | undefined;
  /** The `<section>`. */
  readonly ref?: Ref<HTMLElement> | undefined;
}

/**
 * A titled section (`.salmon-section`): a `<section>` with a heading title,
 * an optional description and its children. It looks like `Form.Section` but
 * is not a fieldset. It does not space itself from other sections or lay the
 * children out: put sections and children in a Stack or a Grid.
 *
 * The title names the section (a `region` landmark): with an `id` the heading
 * gets the id `<id>-title` and the section `aria-labelledby` it; without one a
 * string or number title becomes the `aria-label`. An `aria-label` or
 * `aria-labelledby` passed in wins. (No hook, so no generated id.)
 */
export function Section(props: SectionProps): ReactElement {
  const { title, description, level = 3, className, children, ...rest } = props;
  const Heading = `h${level}` as const;
  const hasTitle = title != null && title !== false;
  const named = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  const titleId = hasTitle && rest.id ? `${rest.id}-title` : undefined;
  const name = !hasTitle || named ? undefined : titleId ? { 'aria-labelledby': titleId } : typeof title === 'string' || typeof title === 'number' ? { 'aria-label': String(title) } : undefined;
  return (
    <section {...rest} {...name} className={className ? `salmon-section ${className}` : 'salmon-section'}>
      {hasTitle ? <Heading id={titleId} className="salmon-section-title">{title}</Heading> : null}
      {description != null && description !== false ? <p className="salmon-section-description">{description}</p> : null}
      {children}
    </section>
  );
}
