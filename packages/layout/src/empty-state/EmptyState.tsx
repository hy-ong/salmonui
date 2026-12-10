// EmptyState: a centered placeholder for a view with nothing to show (no
// rows, no results, nothing created yet). The props follow Message: `title`,
// `icon` (yours; Salmon UI ships no icons), `action`, and the children as the
// description. A plain element with a class: no hooks, no context, no
// 'use client', so it renders in React Server Components.

import type { HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The description below the title. */
  children?: ReactNode;
  /** Heading line. */
  readonly title?: ReactNode;
  /** An illustration or icon above the title (decorative). */
  readonly icon?: ReactNode;
  /** Actions below the description, usually a `Button`. */
  readonly action?: ReactNode;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * Empty state (`.salmon-empty-state`). Parts `.salmon-empty-state-icon`,
 * `-title`, `-description` and `-action`, each rendered only when given.
 */
export function EmptyState(props: EmptyStateProps): ReactElement {
  const { children, title, icon, action, className, ...rest } = props;
  return (
    <div {...rest} className={className ? `salmon-empty-state ${className}` : 'salmon-empty-state'}>
      {icon == null ? null : (
        <div className="salmon-empty-state-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      {title == null ? null : <div className="salmon-empty-state-title">{title}</div>}
      {children == null ? null : <div className="salmon-empty-state-description">{children}</div>}
      {action == null ? null : <div className="salmon-empty-state-action">{action}</div>}
    </div>
  );
}
