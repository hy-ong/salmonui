'use client';

// The app-wide Spinner indicator: the only client code of
// `@salmonui/notifications/spinner`, a "use client" island so the spinner body
// stays server-renderable. A server component cannot read the context.
import type { ReactNode } from 'react';
import { use } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';

/** @internal */
export function SpinnerIndicator(): ReactNode {
  return use(ConfigContext)?.spinnerIndicator ?? <span className="salmon-spinner__ring" />;
}
