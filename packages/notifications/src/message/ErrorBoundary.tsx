'use client';

// MessageErrorBoundary: shows a danger Message in place of children that
// throw while rendering. A class, because React has no hook for it.
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Message, type MessageProps } from './Message.js';

type ErrorContent = ReactNode | ((error: unknown) => ReactNode);

export interface MessageErrorBoundaryProps extends Omit<MessageProps, 'onError' | 'title'> {
  /** Heading of the message, or a function of the error. Default: the error as text. */
  title?: ErrorContent;
  /** Text under the heading, or a function of the error. */
  description?: ErrorContent;
  /** Called with the error, for example to report it. */
  onError?: ((error: unknown, info: ErrorInfo) => void) | undefined;
  /** What the boundary guards. */
  children?: ReactNode;
}

interface State {
  readonly failed: boolean;
  readonly error?: unknown;
}

/**
 * Error boundary with a `Message` as its fallback. The other props go to that
 * message. Give it a new `key` to try the children again.
 */
export class MessageErrorBoundary extends Component<MessageErrorBoundaryProps, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(error: unknown): State {
    return { failed: true, error };
  }

  override componentDidCatch(error: unknown, info: ErrorInfo): void {
    this.props.onError?.(error, info);
  }

  override render(): ReactNode {
    const { title = String, description, onError: _onError, children, ...message } = this.props;
    const { failed, error } = this.state;
    if (!failed) return children;
    const content = (value: ErrorContent): ReactNode => (typeof value === 'function' ? value(error) : value);
    return (
      <Message tone="danger" live="assertive" {...message} title={content(title)}>
        {content(description)}
      </Message>
    );
  }
}
