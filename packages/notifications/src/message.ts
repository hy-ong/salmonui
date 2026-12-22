import { expectStylesheet } from '@salmonui/core/internal/dev';
// @salmonui/notifications/message. Render-safe, not
// "use client": the client code is the dismiss islands and the error boundary.
// `Alert` is the same component under the name other libraries use for it.
export { Message, Message as Alert } from './message/Message.js';
export type { MessageLocaleText, MessageProps, MessageProps as AlertProps, MessageTone, MessageVariant } from './message/Message.js';
export { MessageErrorBoundary, MessageErrorBoundary as AlertErrorBoundary } from './message/ErrorBoundary.js';
export type { MessageErrorBoundaryProps, MessageErrorBoundaryProps as AlertErrorBoundaryProps } from './message/ErrorBoundary.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/notifications/message', 'salmon-message');
