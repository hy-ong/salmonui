// Message: page content, optionally inside a
// live region. Render-safe: this module is not "use client" and calls no
// hooks; the close button is the client island in ./Dismiss.tsx and the
// self-hiding root (`dismissible`) the one in ./Dismissible.tsx.
import type { HTMLAttributes, MouseEvent, ReactElement, ReactNode, Ref } from 'react';
import { MessageDismiss } from './Dismiss.js';
import { DismissibleMessage } from './Dismissible.js';

/** Color role: the neutral scale plus the five theme seeds. */
export type MessageTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
/** Visual weight. */
export type MessageVariant = 'soft' | 'outline' | 'solid';

/** Strings of `Message`. */
export interface MessageLocaleText {
  /** Accessible name of the close button. Default `"Dismiss"`. */
  dismiss: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly message?: Partial<MessageLocaleText> | undefined;
  }
}

export interface MessageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The message content. */
  children?: ReactNode;
  /** Color role. Default `'neutral'`, or `'warning'` with `banner`. */
  tone?: MessageTone | undefined;
  /** Visual weight. Default `'soft'`. */
  variant?: MessageVariant | undefined;
  /** Heading line above the content. */
  title?: ReactNode;
  /** Replaces the built-in tone icon; `false` hides it. Always decorative. */
  icon?: ReactNode | false;
  /** Actions after the content, usually a `Button`. */
  action?: ReactNode;
  /** A full-width strip without side borders or rounded corners, for the top of a page. */
  banner?: boolean | undefined;
  /**
   * Shows the close button and hides the message by itself when it is
   * pressed. `onDismiss` then only reports the press;
   * `event.preventDefault()` in it keeps the message.
   */
  dismissible?: boolean | undefined;
  /** Replaces the cross of the close button. */
  dismissIcon?: ReactNode;
  /** Called after the closing transition of a `dismissible` message. */
  onAfterClose?: (() => void) | undefined;
  /** Shows the close button; without `dismissible` the application then hides or unmounts the message. */
  onDismiss?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  /** Hides the message; with `live` the live region stays mounted. */
  hidden?: boolean | undefined;
  /** Inline alignment of the content. Default `'start'`. */
  align?: 'start' | 'center' | 'end' | undefined;
  /**
   * Announce the message: `'polite'` renders it in a `role="status"`
   * region, `'assertive'` in `role="alert"`. Default `false`: static page
   * content, not announced on load.
   */
  live?: 'polite' | 'assertive' | false | undefined;
  /** Overrides of the built-in strings. */
  localeText?: Partial<MessageLocaleText> | undefined;
  /** The message element. */
  ref?: Ref<HTMLDivElement> | undefined;
}

// 16x16 stroke glyphs drawn inside a circle; info for neutral, primary, info.
const GLYPH: Partial<Record<MessageTone, string>> = { success: 'M5 8l2 2 4-4', warning: 'M8 4.5v4m0 2.5v.5', danger: 'M6 6l4 4m0-4-4 4' };

/**
 * Message, also exported as `Alert`. Styling hooks: `.salmon-message` with `data-tone`,
 * `data-variant`, `data-align`, `data-banner`, `data-closing`; parts `.salmon-message-icon`, `-body` (the
 * title and the children), `-title`, `-action`, `-dismiss`; `.salmon-message-live` is the
 * live region wrapper. To keep the subpath small a `data-*` hook is written
 * only when its prop is set; the stylesheet applies the defaults.
 */
export function Message(props: MessageProps): ReactElement {
  const { children, banner, tone = banner ? 'warning' : undefined, variant, title, icon, action, dismissible, dismissIcon, onDismiss, onAfterClose, hidden, align, live, localeText, className, ...rest } = props;
  const root = {
    ...rest,
    className: className ? `salmon-message ${className}` : 'salmon-message',
    'data-tone': tone,
    'data-variant': variant,
    'data-align': align,
    'data-banner': banner ? '' : undefined,
    hidden,
  };
  const content = (
    <>
      {icon === false ? null : (
        <span className="salmon-message-icon" aria-hidden="true">
          {icon ?? (
            <svg viewBox="0 0 16 16">
              <path d={`M1.5 8a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0${(tone && GLYPH[tone]) || 'M8 7.5v4m0-6.5v.5'}`} />
            </svg>
          )}
        </span>
      )}
      <div className="salmon-message-body">
        {title ? <div className="salmon-message-title">{title}</div> : null}
        {children}
      </div>
      {action ? <div className="salmon-message-action">{action}</div> : null}
    </>
  );
  const message = dismissible ? (
    <DismissibleMessage root={root} absent={live ? hidden : false} text={localeText} icon={dismissIcon} onDismiss={onDismiss} onAfterClose={onAfterClose}>
      {content}
    </DismissibleMessage>
  ) : (
    <div {...root}>
      {content}
      {onDismiss ? <MessageDismiss text={localeText} icon={dismissIcon} onDismiss={onDismiss} /> : null}
    </div>
  );
  // The region exists before (and after) the message, so inserting or
  // un-hiding the message is announced (live-region.ts; its
  // `liveRegionProps`, written inline to fit the budget).
  return live ? (
    <div className="salmon-message-live" role={live === 'assertive' ? 'alert' : 'status'} aria-live={live} aria-atomic="true">
      {/* A dismissible message stays in the tree: it holds the closed state. */}
      {hidden && !dismissible ? null : message}
    </div>
  ) : (
    message
  );
}
