'use client';

// The Message close button: the only client code
// of `@salmonui/notifications/message`, a "use client" island so the message body
// stays server-renderable. A plain native button (not `Button`) keeps the
// subpath small; Enter and Space activate it natively.
// The island also reads the LocaleProvider (`message` family), which a
// server component cannot; it reads the context directly, like
// `useLocaleText`, because the hook wrapper costs bytes.
import type { MouseEvent, ReactElement, ReactNode } from 'react';
import { use } from 'react';
import { LocaleContext } from '@salmonui/core/internal/locale';
import type { MessageLocaleText } from './Message.js';

/** @internal */
export function MessageDismiss({ text, icon, onDismiss }: { text: Partial<MessageLocaleText> | undefined; icon: ReactNode; onDismiss: (event: MouseEvent<HTMLButtonElement>) => void }): ReactElement {
  return (
    <button type="button" className="salmon-message-dismiss" aria-label={(use(LocaleContext)?.('message', text) ?? text)?.dismiss ?? 'Dismiss'} onClick={onDismiss}>
      {icon ?? (
        <svg viewBox="0 0 16 16">
          <path d="M4 4l8 8m0-8-8 8" />
        </svg>
      )}
    </button>
  );
}
