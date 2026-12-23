'use client';

import { use, useEffect, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useDisabled, useSize } from '@salmonui/core/internal/config';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';
import { LocaleContext } from '@salmonui/core/internal/locale';
import { usePressRepeat } from '@salmonui/core/internal/press';
import { ButtonGroupContext, compose, type ButtonRepeatEvent, type ButtonRepeatOptions, type ButtonShape, type ButtonSize, type ButtonTone, type ButtonVariant } from './context.js';

/** Where a `floating` button sits; logical, mirrored in RTL. `true` means `'bottomEnd'`. */
export type ButtonFloatingPosition = 'topStart' | 'topCenter' | 'topEnd' | 'middleStart' | 'middleCenter' | 'middleEnd' | 'bottomStart' | 'bottomCenter' | 'bottomEnd';

/**
 * Props `render` receives: class names,
 * `data-*` hooks, ARIA attributes, handlers, `ref` and `children`. Spread
 * all of them onto the returned element. `ref` is typed to spread onto any
 * element; it receives the rendered element.
 */
export type ButtonRenderProps = HTMLAttributes<HTMLElement> & {
  ref?: Ref<never> | undefined;
  [dataAttribute: `data-${string}`]: string | number | undefined;
};

/** An icon-only button needs an accessible name. */
export type ButtonAccessibleName = { 'aria-label': string } | { 'aria-labelledby': string };

/** Strings of every button: the `button` family of a `LocaleProvider`. The prop of the same name wins. */
export interface ButtonLocaleText {
  readonly loadingLabel?: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly button?: ButtonLocaleText | undefined;
  }
}

export interface ButtonBaseProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'color'> {
  children?: ReactNode;
  /** Visual weight. Default `'solid'` (or the group's). */
  variant?: ButtonVariant | undefined;
  /** Color role. Default `'neutral'`; `'primary'` for a `floating` button (or the group's). */
  tone?: ButtonTone | undefined;
  /** Metric set. Default `'md'` (or the group's). */
  size?: ButtonSize | undefined;
  /** Corner shape. Default `'rounded'`, `'circle'` for a `floating` button (or the group's). */
  shape?: ButtonShape | undefined;
  /** Decorative icon before the label (inline-start; follows `dir`). */
  iconStart?: ReactNode;
  /** Decorative icon after the label (inline-end; follows `dir`). */
  iconEnd?: ReactNode;
  /** Fills the inline size of its container (`data-full-width`). Default `false`. */
  fullWidth?: boolean | undefined;
  /** Square metrics for a button that shows only an icon; requires `aria-label` or `aria-labelledby`. */
  iconOnly?: boolean | undefined;
  /** Shows a spinner, sets `aria-busy` and `aria-disabled` (focus is kept) and ignores activation. */
  loading?: boolean | undefined;
  /** Waits this long, in ms, before `loading` takes effect, so quick work shows no spinner. The button stays active until then. Default 0. */
  loadingDelay?: number | undefined;
  /** Visually hidden text appended to the name while `loading`. Default the nearest `LocaleProvider`'s, else `"Loading"`. */
  loadingLabel?: string | undefined;
  /** Replaces the built-in spinner graphic. */
  spinner?: ReactNode;
  /** Progress fill from inline-start, 0 to 100. No spinner unless `loading`. */
  progress?: number | undefined;
  /** Visually hidden progress text appended to the name. Default `` `${value}%` ``. */
  progressLabel?: ((value: number) => string) | undefined;
  /** Count or short text on the top inline-end corner; `true` is a dot, an element (a `Badge`) is placed as it is. Part of the name of a button named by its content. */
  badge?: ReactNode;
  /** Floating action button: circular, elevated, positioned by CSS. */
  floating?: boolean | ButtonFloatingPosition | undefined;
  /** `'viewport'` (default, `position: fixed`) or `'parent'` (`position: absolute` in the nearest positioned ancestor). */
  floatingScope?: 'viewport' | 'parent' | undefined;
  /** Press-and-hold repeat. */
  repeat?: boolean | ButtonRepeatOptions | undefined;
  /** Each repeat while held; the first activation is the native `onClick`. */
  onRepeat?: ((event: ButtonRepeatEvent) => void) | undefined;
  /** Renders another element (a link, a router link) with the computed props. */
  render?: ((props: ButtonRenderProps) => ReactElement) | undefined;
  /** The `<button>` (or the element `render` returns). */
  ref?: Ref<HTMLButtonElement> | undefined;
}

/** Link form of a button; `render` wins over it (router links). */
export interface ButtonLinkProps {
  /** Renders `<a href>` with the button's look. A disabled link has no `href`. */
  href?: string | undefined;
  target?: string | undefined;
  rel?: string | undefined;
  download?: string | boolean | undefined;
}

export type ButtonProps = ButtonBaseProps & ButtonLinkProps & ({ iconOnly?: false | undefined } | ({ iconOnly: true } & ButtonAccessibleName));

const prevent = (event: MouseEvent) => event.preventDefault();

/**
 * The element `render` returns with `own` spread. A link or a native button
 * keeps its own role; any other element becomes a focusable role="button"
 * that Enter and Space activate.
 */
export function renderElement(render: (props: ButtonRenderProps) => ReactElement, own: ButtonRenderProps): ReactElement {
  const element = render(own);
  if (typeof element.type !== 'string' || element.type === 'a' || element.type === 'button') return element;
  return render({
    role: 'button',
    tabIndex: 0,
    ...own,
    onKeyDown: compose(own.onKeyDown, (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.currentTarget.click();
      }
    }),
  });
}

/**
 * Button (APG Button, native `<button>`). `type` defaults to `"button"`.
 * Styling hooks: `.salmon-button` with `data-variant`, `data-tone`,
 * `data-size`, `data-shape`, `data-icon-only`, `data-full-width`, `data-loading`, `data-progress`,
 * `data-floating`.
 */
export function Button(props: ButtonProps): ReactElement {
  const group = use(ButtonGroupContext);
  const {
    children,
    variant,
    tone,
    size,
    shape,
    iconStart,
    iconEnd,
    iconOnly,
    fullWidth,
    loading: loadingProp,
    loadingDelay,
    loadingLabel,
    spinner,
    progress,
    progressLabel,
    badge,
    floating,
    floatingScope,
    repeat,
    onRepeat,
    render,
    href,
    target,
    rel,
    download,
    className,
    style,
    disabled,
    type,
    onClick,
    ref,
    ...rest
  } = props;
  const [waited, setWaited] = useState(false);
  const delayed = Boolean(loadingProp && loadingDelay);
  useEffect(() => {
    if (!delayed) return;
    const timer = setTimeout(() => setWaited(true), loadingDelay);
    return () => {
      clearTimeout(timer);
      setWaited(false);
    };
  }, [delayed, loadingDelay]);
  const loading = loadingProp && (!delayed || waited);
  const sized = useSize(size ?? group?.size);
  const isDisabled = useDisabled(disabled ?? group?.disabled);
  const repeating = Boolean(repeat) && !loading && !isDisabled;
  const options = typeof repeat === 'object' ? repeat : {};
  const count = useRef(0);
  // internal/press.ts fires on press and on every repeat; the press itself
  // stays the native click, so only repeats reach onRepeat.
  const press = usePressRepeat<HTMLElement>({
    onPress: (source, repeated) => {
      count.current = repeated ? count.current + 1 : 0;
      if (repeated) onRepeat?.(Object.freeze({ count: count.current, source }));
    },
    delay: options.delay,
    interval: options.interval ?? 100,
    disabled: !repeating,
  });
  const named = rest['aria-label'] || rest['aria-labelledby'];
  useEffect(() => {
    if (DEV && iconOnly && !named) warnOnce('button-icon-only-name', 'Button: an iconOnly button needs aria-label or aria-labelledby.');
  }, [iconOnly, named]);
  const position = floating === true ? 'bottomEnd' : floating || undefined;
  const link = href !== undefined && !render;
  // NaN is a ratio whose total is not known yet (0 / 0): no progress to show.
  const value = progress === undefined || Number.isNaN(progress) ? undefined : Math.min(100, Math.max(0, progress));
  const inert = loading || ((link || render !== undefined) && isDisabled);
  const own: ButtonRenderProps & ButtonHTMLAttributes<HTMLButtonElement> = {
    ...rest,
    ref: ref as Ref<never> | undefined,
    className: className ? `salmon-button ${className}` : 'salmon-button',
    style: value === undefined ? style : ({ ...style, '--salmon-button-progress': `${value}%` } as CSSProperties),
    'data-variant': variant ?? group?.variant ?? 'solid',
    'data-tone': tone ?? group?.tone ?? (position ? 'primary' : 'neutral'),
    'data-size': sized ?? 'md',
    'data-shape': shape ?? group?.shape,
    'data-icon-only': iconOnly ? '' : undefined,
    'data-full-width': fullWidth ? '' : undefined,
    'data-loading': loading ? '' : undefined,
    'data-progress': value,
    'data-floating': position ?? (group?.floating && floating === undefined ? 'group' : undefined),
    'data-floating-scope': position ? (floatingScope ?? 'viewport') : undefined,
    'aria-busy': loading || undefined,
    'aria-disabled': inert || rest['aria-disabled'],
    onClick: inert ? prevent : onClick,
  };
  if (repeating) {
    const handlers: Record<string, unknown> = {
      ...press,
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        const activation = event.key === 'Enter' || event.key === ' ';
        // The repeat timer drives a held key; OS key repeats would click again.
        if (activation && event.repeat) return event.preventDefault();
        press.onKeyDown(event);
        // The primitive cancels the key's native click; the first activation stays a click.
        if (activation && event.defaultPrevented) event.currentTarget.click();
      },
    };
    for (const key of Object.keys(handlers)) {
      (own as Record<string, unknown>)[key] = compose(rest[key as keyof typeof rest] as never, handlers[key] as never);
    }
  }
  own.children = (
    <>
      {loading ? (
        <span className="salmon-button__spinner" aria-hidden="true">
          {spinner}
        </span>
      ) : iconStart != null && iconStart !== false ? (
        <span className="salmon-button__icon" aria-hidden="true">
          {iconStart}
        </span>
      ) : null}
      {children != null && children !== false ? <span className="salmon-button__label">{children}</span> : null}
      {iconEnd != null && iconEnd !== false ? (
        <span className="salmon-button__icon" aria-hidden="true">
          {iconEnd}
        </span>
      ) : null}
      {loading ? <span className="salmon-button__sr">{` ${loadingLabel ?? use(LocaleContext)?.('button', undefined as ButtonLocaleText | undefined)?.loadingLabel ?? 'Loading'}`}</span> : null}
      {value !== undefined ? <span className="salmon-button__sr">{` ${progressLabel ? progressLabel(value) : `${value}%`}`}</span> : null}
      {badge != null && badge !== false ? (
        <span className="salmon-button__badge" data-dot={badge === true ? '' : undefined} data-custom={typeof badge === 'object' ? '' : undefined}>
          {badge === true ? null : typeof badge === 'object' ? badge : ` ${badge}`}
        </span>
      ) : null}
    </>
  );
  if (render) return renderElement(render, own);
  if (link) {
    const anchor = own as unknown as AnchorHTMLAttributes<HTMLAnchorElement>;
    return <a {...anchor} role={isDisabled ? 'link' : anchor.role} href={isDisabled ? undefined : href} target={target} rel={rel} download={download} />;
  }
  return <button {...own} ref={ref} type={type ?? 'button'} disabled={isDisabled} />;
}
