'use client';

// ConfigProvider: one place for the component defaults that are neither
// theme (`ThemeProvider`) nor text (`LocaleProvider`). An inner provider's
// entries win over an outer one's, entry by entry; an `undefined` entry
// inherits. The value object changes only when an entry does, so a provider
// that re-renders with the same entries re-renders no consumer.

import { use, useMemo, type ReactNode } from 'react';
import { ConfigContext, type ConfigValue } from './config.js';

export interface ConfigProviderProps extends ConfigValue {
  readonly children?: ReactNode;
}

/**
 * Sets defaults for every Salmon UI component below it. Renders no element,
 * except with `direction`: a `display: contents` wrapper with that `dir`.
 */
export function ConfigProvider({ size, disabled, variant, renderEmpty, popupContainer, direction, spinnerIndicator, children }: ConfigProviderProps): ReactNode {
  const outer = use(ConfigContext);
  const value = useMemo<ConfigValue>(
    () => ({
      size: size ?? outer?.size,
      disabled: disabled ?? outer?.disabled,
      variant: variant ?? outer?.variant,
      renderEmpty: renderEmpty ?? outer?.renderEmpty,
      popupContainer: popupContainer ?? outer?.popupContainer,
      direction: direction ?? outer?.direction,
      spinnerIndicator: spinnerIndicator ?? outer?.spinnerIndicator,
    }),
    [outer, size, disabled, variant, renderEmpty, popupContainer, direction, spinnerIndicator],
  );
  return (
    <ConfigContext value={value}>
      {direction ? (
        <div dir={direction} style={{ display: 'contents' }}>
          {children}
        </div>
      ) : (
        children
      )}
    </ConfigContext>
  );
}

const NONE: ConfigValue = Object.freeze({});

/** The merged configuration of the nearest `ConfigProvider`; an empty object outside one. */
export function useConfig(): ConfigValue {
  return use(ConfigContext) ?? NONE;
}
