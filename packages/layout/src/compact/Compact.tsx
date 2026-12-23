// Compact: joins fields and buttons into one control (a unit Select beside a
// NumberField, a TextField with a Button). Plain elements with classes and no
// hooks, so it renders in React Server Components; the addon is the `Sized`
// client island. The join is one inherited custom property: Compact sets
// `--salmon-control-radius` on each child, and every Salmon UI control rounds
// its box with it (falling back to the medium radius outside a Compact).

import type { HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { ConfigProvider } from '@salmonui/core/config';
import { Sized } from '@salmonui/core/internal/sized';

export interface CompactProps extends HTMLAttributes<HTMLDivElement> {
  /** Controls to join, as direct children: fields without a visible label or message, `Button`, `ButtonGroup`, `Compact.Addon`. */
  readonly children?: ReactNode;
  /** `'horizontal'` (default) joins the children in a row, `'vertical'` in a column. */
  readonly orientation?: 'horizontal' | 'vertical' | undefined;
  /** Takes the whole inline size of the container; the fields share the space the buttons and addons leave. */
  readonly fullWidth?: boolean | undefined;
  /** Default `size` of the controls inside; a control's own `size` wins. Default: the nearest `ConfigProvider`'s. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** Joined controls (`.salmon-compact`, `role="group"`): inner corners are square and touching borders overlap. */
export function Compact(props: CompactProps): ReactElement {
  const { orientation = 'horizontal', fullWidth, size, className, children, ...rest } = props;
  return (
    <div role="group" {...rest} className={className ? `salmon-compact ${className}` : 'salmon-compact'} data-orientation={orientation} data-full-width={fullWidth ? '' : undefined}>
      {/* A client component that renders no element, so the children stay direct children. */}
      {size ? <ConfigProvider size={size}>{children}</ConfigProvider> : children}
    </div>
  );
}

export interface CompactAddonProps extends HTMLAttributes<HTMLDivElement> {
  /** Control size. Default: the Compact's, then the nearest `ConfigProvider`'s, else `'md'`. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/** A cell of a Compact for text or an icon (`.salmon-compact-addon`): a unit, a protocol, a currency. */
export function CompactAddon(props: CompactAddonProps): ReactElement {
  const { size, className, ...rest } = props;
  return <Sized as="div" {...rest} className={className ? `salmon-compact-addon ${className}` : 'salmon-compact-addon'} data-size={size} />;
}

Compact.Addon = CompactAddon;
