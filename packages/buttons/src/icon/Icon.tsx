// Icon: a sizing, spin and rotation wrapper around an SVG; it ships no icons.
// No "use client", no hooks, no browser globals anywhere in this graph
// (server:boundary:check), so a React Server Component renders it as is.
import type { ComponentType, HTMLAttributes, ReactNode, Ref, SVGProps } from 'react';

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** One SVG element. Wins over `component`. */
  children?: ReactNode;
  /** An SVG component, rendered at `1em` in the current color. */
  component?: ComponentType<SVGProps<SVGSVGElement>> | undefined;
  /** Icon size; a number is in pixels. Default: the surrounding font size. */
  size?: number | string | undefined;
  /** Rotates the SVG continuously. */
  spin?: boolean | undefined;
  /** Static rotation in degrees. */
  rotate?: number | undefined;
  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  label?: string | undefined;
  /** The root `<span>`. */
  ref?: Ref<HTMLSpanElement> | undefined;
}

export function Icon({ children, component: Component, size, spin, rotate, label, className, style, ...rest }: IconProps) {
  return (
    <span
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
      className={className ? `salmon-icon ${className}` : 'salmon-icon'}
      // The span holds the static angle and the SVG the animation, so both apply together.
      style={{
        ...(size !== undefined && { fontSize: size }),
        ...(rotate !== undefined && { rotate: `${rotate}deg` }),
        ...style,
      }}
      data-spin={spin ? '' : undefined}
    >
      {children ?? (Component ? <Component width="1em" height="1em" fill="currentColor" aria-hidden focusable={false} /> : null)}
    </span>
  );
}
