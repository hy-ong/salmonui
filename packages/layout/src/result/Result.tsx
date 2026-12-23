// Result: the outcome of an operation, or a 404 / 403 / 500 page. Server
// friendly: no hooks and no 'use client'; the built-in title is the client
// island in `./Title.tsx`.

import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { RESULT_GRAPHICS } from './art.js';
import { ResultTitle } from './Title.js';
import type { ResultLocaleText } from './text.js';

export type ResultStatus = 'success' | 'error' | 'info' | 'warning' | '404' | '403' | '500' | 404 | 403 | 500;

export type ResultPart = 'icon' | 'title' | 'description' | 'action' | 'content';

export interface ResultProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Picks the graphic, its color and the built-in title. Default `'info'`. */
  readonly status?: ResultStatus | undefined;
  /** Heading line; omitted: the built-in title of the status; `null` or `false`: none. */
  readonly title?: ReactNode;
  /** Secondary text below the title. */
  readonly description?: ReactNode;
  /** Actions below the description, usually `Button`s. */
  readonly action?: ReactNode;
  /** Replaces the built-in graphic (decorative); `null` or `false` hides it. */
  readonly icon?: ReactNode;
  /** More detail below the actions, in a filled box. */
  children?: ReactNode;
  /** Overrides of the built-in titles. */
  readonly localeText?: Partial<ResultLocaleText> | undefined;
  /** Extra class per part. */
  readonly classNames?: Partial<Record<ResultPart, string>> | undefined;
  /** Inline style per part. */
  readonly styles?: Partial<Record<ResultPart, CSSProperties>> | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

const TITLE_KEYS = { success: 'success', error: 'error', info: 'info', warning: 'warning', '404': 'notFound', '403': 'forbidden', '500': 'serverError' } as const;

/**
 * Result (`.salmon-result`, `data-status`). Parts `.salmon-result-icon`,
 * `-title`, `-description`, `-action` and `-content`, each rendered only when
 * it has something to show.
 */
export function Result(props: ResultProps): ReactElement {
  const { status = 'info', title, description, action, icon, children, localeText, classNames, styles, className, ...rest } = props;
  const kind = `${status}` as const;
  const graphic = icon === undefined ? RESULT_GRAPHICS[kind] : icon;
  const part = (name: ResultPart, node: ReactNode): ReactElement | null =>
    node == null || typeof node === 'boolean' ? null : (
      <div className={`salmon-result-${name}${classNames?.[name] ? ` ${classNames[name]}` : ''}`} style={styles?.[name]} aria-hidden={name === 'icon' || undefined}>
        {node}
      </div>
    );
  return (
    <div {...rest} className={className ? `salmon-result ${className}` : 'salmon-result'} data-status={kind}>
      {part('icon', graphic)}
      {part('title', title === undefined ? <ResultTitle textKey={TITLE_KEYS[kind]} localeText={localeText} /> : title)}
      {part('description', description)}
      {part('action', action)}
      {part('content', children)}
    </div>
  );
}
