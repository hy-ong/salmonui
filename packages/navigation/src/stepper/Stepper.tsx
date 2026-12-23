'use client';

import { Children, createContext, isValidElement, use, useRef, useState, useSyncExternalStore, type CSSProperties, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type OlHTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
import { useSize } from '@salmonui/core/internal/config';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { DEV } from '@salmonui/core/internal/dev';
import { pressSource } from '@salmonui/core/internal/press';
import { applyRovingMove, rovingMove } from '@salmonui/core/internal/roving';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';

/** Progress of a step. */
export type StepStatus = 'notStarted' | 'inProgress' | 'completed';
/** `status` value of the Stepper and Step: a status, or `'error'` (the same as `invalid`). */
export type StepperStatus = StepStatus | 'error';
export type StepperSource = 'pointer' | 'keyboard' | 'touch';

/** Static texts of the Stepper. */
export interface StepperLocaleText {
  /** Shown under the label of an `optional` step. */
  readonly optional: string;
  /** Announced for an `invalid` step. */
  readonly invalid: string;
  /** Announced for a completed step. */
  readonly completed: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly stepper?: Partial<StepperLocaleText> | undefined;
  }
}

export const STEPPER_DEFAULT_LOCALE_TEXT: StepperLocaleText = Object.freeze({ optional: 'Optional', invalid: 'Error', completed: 'Completed' });

/** Second argument of `onValueChange` (frozen in development). */
export interface StepperChangeEvent {
  readonly source: StepperSource;
}

/** `onBeforeValueChange` event; `preventDefault()` cancels the change. */
export interface StepperBeforeChangeEvent {
  readonly value: number;
  readonly previousValue: number;
  readonly source: StepperSource;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** `onStepClick` event. */
export interface StepClickEvent {
  readonly index: number;
  readonly source: StepperSource;
}

/** Context of `renderStep`. */
export interface StepRenderContext {
  readonly index: number;
  readonly status: StepStatus;
  readonly active: boolean;
  readonly label: ReactNode;
  readonly subLabel: ReactNode;
  readonly description: ReactNode;
  readonly icon: ReactNode;
  readonly optional: boolean;
  readonly invalid: boolean;
  readonly disabled: boolean;
}

export interface StepperProps extends Omit<OlHTMLAttributes<HTMLOListElement>, 'defaultValue' | 'onChange' | 'type'> {
  /** `Step` children (direct children or arrays of them). */
  children?: ReactNode;
  /** The steps as data; wins over `children`. */
  items?: readonly StepData[] | undefined;
  /** Index of the first step (default `0`); `value` and event indexes count from it, the number shown is index + 1. */
  startIndex?: number | undefined;
  /** Active step, counted from `startIndex`. */
  value?: number | undefined;
  defaultValue?: number | undefined;
  onValueChange?: ((value: number, event: StepperChangeEvent) => void) | undefined;
  /** Runs before a change; `event.preventDefault()` cancels it. */
  onBeforeValueChange?: ((event: StepperBeforeChangeEvent) => void) | undefined;
  /** A selectable step was clicked or activated with Enter / Space. */
  onStepClick?: ((event: StepClickEvent) => void) | undefined;
  /** Only earlier steps and the next one are selectable. */
  linear?: boolean | undefined;
  /** Steps are an indicator only: no buttons, no selection. */
  readOnly?: boolean | undefined;
  /** Default `'horizontal'`; `'inline'` is always horizontal. */
  orientation?: 'horizontal' | 'vertical' | undefined;
  /**
   * Turns a horizontal Stepper vertical on viewports narrower than 40rem
   * (default `true`; not `'inline'`). The server renders horizontal.
   */
  responsive?: boolean | undefined;
  /**
   * Label side relative to the indicator; logical. Default `'bottom'` horizontally,
   * `'end'` vertically and for `'navigation'` / `'panel'`; `'inline'` is always `'bottom'`.
   */
  labelPlacement?: 'top' | 'bottom' | 'start' | 'end' | undefined;
  /** Default `'default'`. */
  variant?: 'default' | 'dot' | 'inline' | 'navigation' | 'panel' | undefined;
  /** Default `'md'`. */
  size?: 'sm' | 'md' | undefined;
  /** Progress (0 to 100) of the step in progress: a ring around its indicator (`default` and `navigation`). */
  percent?: number | undefined;
  /** Status of the active step; a `Step`'s own `status` / `invalid` wins. */
  status?: StepperStatus | undefined;
  /** Replaces the default content of every step. */
  renderStep?: ((context: StepRenderContext) => ReactNode) | undefined;
  /** Replaces the indicator of every step; `defaultIndicator` is the element it replaces. */
  renderIndicator?: ((context: StepRenderContext, defaultIndicator: ReactElement) => ReactNode) | undefined;
  localeText?: Partial<StepperLocaleText> | undefined;
  ref?: Ref<HTMLOListElement> | undefined;
}

export interface StepProps extends Omit<HTMLAttributes<HTMLLIElement>, 'children'> {
  label?: ReactNode;
  /** Secondary text beside the label. */
  subLabel?: ReactNode;
  /** `'inline'` shows a string as the trigger's `title` instead. */
  description?: ReactNode;
  /** Replaces the step number in the indicator. */
  icon?: ReactNode;
  /** Shows the "Optional" text. */
  optional?: boolean | undefined;
  /** Not selectable (`aria-disabled`). */
  disabled?: boolean | undefined;
  /** Marks the step as failing validation (`data-invalid`, announced). */
  invalid?: boolean | undefined;
  /** Overrides the status derived from the Stepper `value`; `'error'` is the same as `invalid`. */
  status?: StepperStatus | undefined;
  /** Replaces the step's content; wins over `renderStep`. */
  children?: ReactNode;
  /**
   * Renders the step's trigger element (a `<button>`, or a `<span>` when the
   * Stepper is read-only) with the computed props; spread them. Composes a
   * `Tooltip` around the step without the Stepper importing it.
   */
  render?: ((props: StepTriggerProps) => ReactElement) | undefined;
  ref?: Ref<HTMLLIElement> | undefined;
}

/** One entry of `items`: `Step` props, with `content` for its `children`. */
export type StepData = Omit<StepProps, 'children' | 'ref' | 'content'> & {
  readonly key?: string | number;
  readonly content?: ReactNode;
};

/** Props `Step` computes for its trigger (`render`); none of them is a focus or pointer handler. */
export interface StepTriggerProps {
  readonly className: string;
  readonly children: ReactNode;
  readonly type?: 'button';
  readonly tabIndex?: number;
  readonly title?: string;
  readonly 'aria-disabled'?: true;
  readonly onClick?: (event: MouseEvent<HTMLElement>) => void;
}

interface StepperState {
  readonly value: number;
  readonly linear: boolean;
  readonly readOnly: boolean;
  readonly tabStop: number;
  readonly text: StepperLocaleText;
  readonly variant: NonNullable<StepperProps['variant']>;
  readonly percent: number | undefined;
  readonly status: StepperStatus | undefined;
  readonly renderStep: StepperProps['renderStep'];
  readonly renderIndicator: StepperProps['renderIndicator'];
  select(index: number, source: StepperSource): void;
  focused(index: number): void;
}

const StepperContext = createContext<StepperState | null>(null);
const StepIndexContext = createContext(0);
const STEP = '.salmon-stepper-step-button';

const freeze = <T extends object>(object: T): T => (DEV ? Object.freeze(object) : object);
const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

// The server and the hydration render are wide; `matchMedia` is missing in some test DOMs.
const NARROW = '(width < 40rem)';
const subscribeNarrow = (notify: () => void): (() => void) => {
  const query = window.matchMedia?.(NARROW);
  query?.addEventListener('change', notify);
  return () => query?.removeEventListener('change', notify);
};
const subscribeNothing = (): (() => void) => () => {};
const isNarrow = (): boolean => !!window.matchMedia?.(NARROW).matches;
const isWide = (): boolean => false;

/** Status of step `index` when `status` is unset: before, at or after the active step. */
export function stepStatus(index: number, value: number): StepStatus {
  return index < value ? 'completed' : index === value ? 'inProgress' : 'notStarted';
}

/** Whether `linear` allows selecting `index` from `value`. */
export function linearAllows(index: number, value: number): boolean {
  return index <= value + 1;
}

/**
 * A step indicator: an `<ol>` of `Step`s; the active step has
 * `aria-current="step"`. Selectable steps are buttons with one tab stop
 * (arrows by orientation, mirrored in RTL, Home / End). `.salmon-stepper`
 * with `data-orientation`, `data-label-placement`, `data-variant`,
 * `data-size`; vertical on narrow viewports unless `responsive={false}`.
 * `ref` is the `<ol>`.
 */
export function Stepper(props: StepperProps): ReactElement {
  const {
    children,
    items,
    startIndex = 0,
    value,
    defaultValue,
    onValueChange,
    onBeforeValueChange,
    onStepClick,
    linear = false,
    readOnly = false,
    orientation: ownOrientation = 'horizontal',
    labelPlacement: ownLabelPlacement,
    variant = 'default',
    size: ownSize,
    responsive = true,
    percent,
    status,
    renderStep,
    renderIndicator,
    localeText,
    className,
    onKeyDown,
    ref,
    ...rest
  } = props;
  const size = useSize(ownSize);
  const stacks = responsive && variant !== 'inline' && ownOrientation === 'horizontal';
  const narrow = useSyncExternalStore(stacks ? subscribeNarrow : subscribeNothing, stacks ? isNarrow : isWide, isWide);
  const orientation = variant === 'inline' ? 'horizontal' : narrow ? 'vertical' : ownOrientation;
  const labelPlacement = variant === 'inline' ? 'bottom' : (ownLabelPlacement ?? (orientation === 'vertical' || variant === 'navigation' || variant === 'panel' ? 'end' : 'bottom'));
  const [current, propose] = useControllableState<number, [StepperChangeEvent]>(value, defaultValue ?? startIndex, onValueChange, 'Stepper value');
  const [focus, setFocus] = useState<number | null>(null);
  const root = useRef<HTMLOListElement | null>(null);
  const text = { ...STEPPER_DEFAULT_LOCALE_TEXT, ...useLocaleText('stepper', localeText) };

  const select = (index: number, source: StepperSource): void => {
    onStepClick?.(freeze({ index, source }));
    if (index === current) return;
    if (onBeforeValueChange) {
      let prevented = false;
      onBeforeValueChange(
        freeze({
          value: index,
          previousValue: current,
          source,
          get defaultPrevented() {
            return prevented;
          },
          preventDefault() {
            prevented = true;
          },
        }),
      );
      if (prevented) return;
    }
    propose(index, onValueChange ? freeze({ source }) : (undefined as never));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLOListElement>): void => {
    onKeyDown?.(event);
    const el = root.current;
    const target = event.target as HTMLElement;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !el || !target.matches(STEP)) return;
    const move = rovingMove(event.key, { orientation, rtl: getComputedStyle(target).direction === 'rtl' });
    if (!move) return;
    const steps = [...el.querySelectorAll<HTMLElement>(STEP)];
    const next = steps[applyRovingMove(move, steps.length, steps.indexOf(target), (i) => steps[i]?.getAttribute('aria-disabled') !== 'true', false)];
    event.preventDefault();
    next?.focus();
  };

  const setRef = useMergedRef(ref, root);

  // Conditional children (`cond && <Step />`) that render nothing take no index.
  const steps = items
    ? items.map(({ key, content, ...step }, i) => (
        <Step key={key ?? i} {...step}>
          {content}
        </Step>
      ))
    : Children.toArray(children);
  // `value` may be past the last step (every step completed): the nearest step is the tab stop.
  const tabStop = Math.max(startIndex, Math.min(focus ?? current, startIndex + steps.length - 1));
  const state: StepperState = { value: current, linear, readOnly, tabStop, text, variant, percent, status, renderStep, renderIndicator, select, focused: setFocus };
  return (
    <ol {...rest} ref={setRef} className={cx('salmon-stepper', className)} data-orientation={orientation} data-label-placement={labelPlacement} data-variant={variant === 'default' ? undefined : variant} data-size={size === 'sm' ? 'sm' : undefined} data-readonly={readOnly ? '' : undefined} onKeyDown={handleKeyDown}>
      <StepperContext value={state}>
        {steps.map((child, i) => (
          <StepIndexContext key={isValidElement(child) ? child.key : i} value={startIndex + i}>
            {child}
          </StepIndexContext>
        ))}
      </StepperContext>
    </ol>
  );
}

const check = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

/**
 * One step: `<li class="salmon-stepper-step">` with `data-status`,
 * `data-active`, `data-invalid`, `data-optional`, `data-disabled`; parts
 * `.salmon-stepper-step-button` (a `<span>` when read-only),
 * `.salmon-stepper-indicator`, `.salmon-stepper-label`,
 * `.salmon-stepper-sub-label`, `.salmon-stepper-description`. The connector to the next step is CSS.
 */
export function Step(props: StepProps): ReactElement {
  const { label, subLabel, description, icon, optional = false, disabled: ownDisabled = false, invalid: ownInvalid, status: ownStatus, children, render, className, onFocus, ref, ...rest } = props;
  const ctx = use(StepperContext);
  const index = use(StepIndexContext);
  const value = ctx?.value ?? 0;
  const variant = ctx?.variant ?? 'default';
  const active = index === value;
  const given = ownStatus ?? (active ? ctx?.status : undefined);
  const invalid = ownStatus === 'error' || (ownInvalid ?? given === 'error');
  const status = given === undefined || given === 'error' ? stepStatus(index, value) : given;
  const text = ctx?.text ?? STEPPER_DEFAULT_LOCALE_TEXT;
  const disabled = ownDisabled || (!!ctx?.linear && !linearAllows(index, value));
  const context: StepRenderContext = { index, status, active, label, subLabel, description, icon, optional, invalid, disabled };
  let content = children ?? ctx?.renderStep?.(context);
  let progressText: string | null = null;
  if (content == null) {
    const dot = variant === 'dot' || variant === 'inline';
    const ring = active && status === 'inProgress' && !invalid && (variant === 'default' || variant === 'navigation');
    const progress = ring && ctx?.percent !== undefined ? Math.min(100, Math.max(0, ctx.percent)) : undefined;
    if (progress !== undefined) progressText = `${Math.round(progress)}%`;
    const indicator = (
      <span
        className="salmon-stepper-indicator"
        aria-hidden="true"
        data-progress={progress === undefined ? undefined : ''}
        style={progress === undefined ? undefined : ({ '--salmon-stepper-percent': `${progress}%` } as CSSProperties)}
      >
        {dot ? null : (icon ?? (invalid ? '!' : status === 'completed' ? check : index + 1))}
      </span>
    );
    const shown = variant === 'inline' ? null : description;
    const title = label != null ? <span className="salmon-stepper-label">{label}</span> : null;
    content = (
      <>
        {ctx?.renderIndicator ? ctx.renderIndicator(context, indicator) : indicator}
        {label != null || subLabel != null || optional || shown != null ? (
          <span className="salmon-stepper-text">
            {subLabel != null ? (
              <span className="salmon-stepper-title">
                {title}
                <span className="salmon-stepper-sub-label">{subLabel}</span>
              </span>
            ) : (
              title
            )}
            {shown != null ? <span className="salmon-stepper-description">{shown}</span> : null}
            {optional ? <span className="salmon-stepper-optional">{text.optional}</span> : null}
          </span>
        ) : null}
      </>
    );
  }
  const announce = invalid ? text.invalid : status === 'completed' ? text.completed : null;
  const inner = (
    <>
      {content}
      {progressText ? <span className="salmon-stepper-status">{progressText}</span> : null}
      {announce ? <span className="salmon-stepper-status">{announce}</span> : null}
    </>
  );
  const handleClick = (event: MouseEvent<HTMLElement>): void => {
    if (!disabled) ctx?.select(index, pressSource(event));
  };
  // Focus is tracked on the <li> (focus events bubble), so the trigger props carry no focus handler to merge.
  const handleFocus = (event: FocusEvent<HTMLLIElement>): void => {
    onFocus?.(event);
    if (!ctx?.readOnly) ctx?.focused(index);
  };
  const hint = variant === 'inline' && typeof description === 'string' ? { title: description } : undefined;
  const trigger: StepTriggerProps = ctx?.readOnly
    ? { className: 'salmon-stepper-step-button', ...hint, children: inner }
    : { type: 'button', className: 'salmon-stepper-step-button', tabIndex: index === ctx?.tabStop ? 0 : -1, 'aria-disabled': disabled ? true : undefined, onClick: handleClick, ...hint, children: inner } as StepTriggerProps;
  return (
    <li
      {...rest}
      ref={ref}
      className={cx('salmon-stepper-step', className)}
      aria-current={active ? 'step' : undefined}
      data-status={status}
      data-active={active ? '' : undefined}
      data-invalid={invalid ? '' : undefined}
      data-optional={optional ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      onFocus={handleFocus}
    >
      {render ? render(trigger) : ctx?.readOnly ? <span {...trigger} /> : <button {...trigger} />}
    </li>
  );
}
