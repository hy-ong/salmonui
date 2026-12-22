// Component configuration scope: the context a `ConfigProvider`
// (`@salmonui/core/config`) fills. It carries the defaults that are neither
// theme nor text: control size, disabled, field variant, empty state, popup
// container, direction and the loading indicator. Fields read `size` and
// `disabled` in `useFormControl`; without a provider they keep their own props, so an
// application that never renders a provider pays only this module. The merging of nested providers
// lives in the provider module.

import { createContext, type ReactNode } from 'react';

/** Control size shared by every field and button. */
export type ConfigSize = 'sm' | 'md' | 'lg';
/** Frame of the data entry fields. */
export type ConfigVariant = 'outline' | 'filled' | 'borderless' | 'underlined';

/** What the nearest `ConfigProvider` sets; an unset entry leaves the component's own default. */
export interface ConfigValue {
  /** Default `size` of every component with a `'sm' | 'md' | 'lg'` size. */
  readonly size?: ConfigSize | undefined;
  /** Default `disabled` of every control; `disabled={false}` on a control wins. */
  readonly disabled?: boolean | undefined;
  /** Default `variant` of the data entry fields. */
  readonly variant?: ConfigVariant | undefined;
  /** Renders the empty state of data components; receives the component name (`'Select'`, `'DataGrid'`). */
  readonly renderEmpty?: ((component: string) => ReactNode) | undefined;
  /** The element popups render into; receives the trigger. `null` keeps the component's own place. */
  readonly popupContainer?: ((trigger: Element | null) => Element | null) | undefined;
  /** Text direction of the subtree. */
  readonly direction?: 'ltr' | 'rtl' | undefined;
  /** Replaces the built-in ring of every `Spinner` without an `indicator`. */
  readonly spinnerIndicator?: ReactNode;
}

/** @internal */
export const ConfigContext = createContext<ConfigValue | null>(null);
