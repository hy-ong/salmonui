'use client';

import { use, type CSSProperties, type ReactNode } from 'react';
import { LocaleContext } from '@salmonui/core/internal/locale';
import { cx } from '../internal/field/field.js';
import { colorName, toColor, type Color, type ColorInput } from './color.js';

/** Strings of `ColorSwatch`: the `colorSwatch` family of a `LocaleProvider`. */
export interface ColorSwatchLocaleText {
  /** Name of the "no color" swatch. Default `'No color'`. */
  readonly noColor?: string;
  /** Replaces the English description. */
  readonly colorName?: (color: Color) => string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly colorSwatch?: ColorSwatchLocaleText | undefined;
  }
}

export interface ColorSwatchProps {
  /** The color; `null` draws the "no color" swatch. */
  readonly color: ColorInput | null;
  /** Accessible name; default the color's description (`'dark vibrant green'`) or `'No color'`. Pass `''` to make it decorative. */
  readonly 'aria-label'?: string | undefined;
  /** Replaces the description (the nearest `LocaleProvider`'s, else English) when no `aria-label` is given. */
  readonly colorName?: ((color: Color) => string) | undefined;
  readonly id?: string | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
}

/**
 * A color preview: `role="img"` named by the color, the
 * color over a checkerboard so alpha shows, or a struck-through box for no
 * color. Pure markup, server rendered; the locale context is read only for
 * a default name.
 */
export function ColorSwatch(props: ColorSwatchProps): ReactNode {
  const color = toColor(props.color);
  let label = props['aria-label'];
  if (label == null) {
    const t = use(LocaleContext)?.('colorSwatch', undefined as ColorSwatchLocaleText | undefined);
    label = color ? (props.colorName ?? t?.colorName ?? colorName)(color) : (t?.noColor ?? 'No color');
  }
  return (
    <span
      id={props.id}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cx('salmon-color-swatch', props.className)}
      data-empty={color ? undefined : ''}
      style={color ? ({ '--salmon-color-swatch-color': color.toString('rgb'), ...props.style } as CSSProperties) : props.style}
    />
  );
}
