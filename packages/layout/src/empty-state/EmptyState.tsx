// EmptyState: a centered placeholder for a view with nothing to show (no
// rows, no results, nothing created yet). The props follow Message: `title`,
// `icon`, `action`, and the children as the description. Without an icon or
// an image it draws a small illustration, and without a title or description
// it says "No data" (the client island in `./default-text.tsx`, which reads
// the LocaleProvider). No hooks or context here, so it renders in React Server
// Components.

import type { HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { EmptyStateDefaultText } from './default-text.js';

export interface EmptyStateLocaleText {
  /** Shown without a title and a description. Default `"No data"`. */
  readonly noData?: string | undefined;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly emptyState?: EmptyStateLocaleText | undefined;
  }
}

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The description below the title. */
  children?: ReactNode;
  /** Heading line. */
  readonly title?: ReactNode;
  /** An icon above the title (decorative), in place of the illustration. */
  readonly icon?: ReactNode;
  /**
   * The illustration above the title (decorative): a string is an image URL,
   * a node is used as is, and `false` or `null` leaves it out. Default a
   * built-in drawing in the theme's colors. `icon` wins.
   */
  readonly image?: ReactNode;
  /** Text size, illustration size and padding. Default `'md'`. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** Actions below the description, usually a `Button`. */
  readonly action?: ReactNode;
  readonly localeText?: EmptyStateLocaleText | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** An empty tray; the stylesheet colors it from the theme. */
const ILLUSTRATION = (
  <svg className="salmon-empty-state-illustration" viewBox="0 0 64 40" fill="none" strokeLinejoin="round" focusable="false">
    <ellipse className="salmon-empty-state-shadow" cx="32" cy="34" rx="30" ry="5" />
    <path d="M10 18 18.5 6.5A3 3 0 0 1 21 5h22a3 3 0 0 1 2.5 1.5L54 18v14a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3Z" />
    <path d="M10 18h13a2 2 0 0 1 2 2 4 4 0 0 0 4 4h6a4 4 0 0 0 4-4 2 2 0 0 1 2-2h13" />
  </svg>
);

/**
 * Empty state (`.salmon-empty-state`). Parts `.salmon-empty-state-icon` (the
 * icon, image or illustration), `-title`, `-description` and `-action`, each
 * rendered only when it has content.
 */
export function EmptyState(props: EmptyStateProps): ReactElement {
  const { children, title, icon, image = ILLUSTRATION, size, action, localeText, className, ...rest } = props;
  const picture = icon ?? (typeof image === 'string' ? image && <img src={image} alt="" /> : image);
  return (
    <div {...rest} className={className ? `salmon-empty-state ${className}` : 'salmon-empty-state'} data-size={size}>
      {picture == null || typeof picture === 'boolean' || picture === '' ? null : (
        <div className="salmon-empty-state-icon" aria-hidden="true">
          {picture}
        </div>
      )}
      {title == null ? null : <div className="salmon-empty-state-title">{title}</div>}
      {children != null ? (
        <div className="salmon-empty-state-description">{children}</div>
      ) : title == null ? (
        <div className="salmon-empty-state-description">
          <EmptyStateDefaultText localeText={localeText} />
        </div>
      ) : null}
      {action == null ? null : <div className="salmon-empty-state-action">{action}</div>}
    </div>
  );
}
