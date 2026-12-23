'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { cx, FieldHelp, FieldLabel, FieldStateContext, useField, useRequiredDescription, type FieldCommonProps, type FieldValidationText } from '../internal/field/field.js';
import { NULL_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { useFormReset } from '@salmonui/core/internal/form';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { formatValidationMessage as fill } from '@salmonui/core/validation';
import type { Placement } from '@salmonui/core/internal/position';
import { colorName, toColor, type Color, type ColorFormat } from './color.js';
import { ColorArea } from './ColorArea.js';
import { ColorField } from './ColorField.js';
import { ColorSlider } from './ColorSlider.js';
import { ColorSwatch } from './ColorSwatch.js';
import { cssGradient, formatGradient, parseGradient, type Gradient, type GradientStop } from './gradient.js';
import { GradientStops, type GradientStopReason } from './GradientStops.js';
import { ColorSwatchPicker, type ColorSwatchGroup, type ColorSwatchItem, type SwatchRenderContext } from './ColorSwatchPicker.js';
import { DEFAULT_COLOR, type ColorChangeSource, type ColorPartLocaleText } from './control.js';

/** `'area'` (saturation and brightness area, sliders, hex field) or `'swatches'` (palette). */
export type ColorPickerMode = 'area' | 'swatches';

/** Format of the panel's text field, picked in its format select. */
export type ColorPickerFormat = 'hex' | 'hsb' | 'rgb' | 'hsl';

/** Argument of `renderTrigger`. */
export interface ColorPickerTriggerContext {
  /** The shown color, or null for no color. */
  readonly color: Color | null;
  /** The value in `valueFormat`. */
  readonly value: string | null;
  readonly open: boolean;
}

/** Argument of `renderPanel`. */
export interface ColorPickerPanelContext {
  /** The default panel. */
  readonly panel: ReactNode;
  /** Closes the popover (discarding uncommitted picks in confirm mode); does nothing inline. */
  readonly close: () => void;
}

/** Second argument of `onValueChange` and `onValueCommit`. */
export interface ColorPickerChangeDetails {
  readonly source: ColorChangeSource;
  /** The part that changed the color; `'apply'` the Apply button (commit only), `'cancel'` a discarded pick, `'gradient'` a color stop or the solid / gradient switch, `'reset'` form reset. */
  readonly reason: 'gradient' | 'area' | 'hue' | 'alpha' | 'field' | 'swatch' | 'recent' | 'clear' | 'apply' | 'cancel' | 'reset';
  /** The picked color; of a gradient, the color of the edited stop. */
  readonly color: Color | null;
  /** The color stops when the value is a gradient. */
  readonly stops?: readonly GradientStop[] | undefined;
}

/** Second argument of `onOpenChange`. */
export interface ColorPickerOpenChangeDetails {
  readonly source: ColorChangeSource;
  readonly reason: 'trigger' | 'hover' | 'escape' | 'outside' | 'focus-outside' | 'apply' | 'cancel' | 'select';
}

/** A cancellable event: `preventDefault()` vetoes the change. */
export interface ColorPickerCancelableEvent {
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

/** Argument of `onBeforeOpenChange`. */
export interface ColorPickerBeforeOpenChangeEvent extends ColorPickerCancelableEvent, ColorPickerOpenChangeDetails {
  readonly open: boolean;
}

/** Argument of `onBeforeModeChange`. */
export interface ColorPickerBeforeModeChangeEvent extends ColorPickerCancelableEvent {
  readonly mode: ColorPickerMode;
}

/** User-visible strings of ColorPicker. */
export type ColorPickerLocaleText = FieldValidationText &
  ColorPartLocaleText & {
    readonly trigger?: string;
    readonly dialog?: string;
    readonly area?: string;
    readonly colors?: string;
    readonly recentColors?: string;
    readonly noColor?: string;
    readonly apply?: string;
    readonly cancel?: string;
    readonly current?: string;
    readonly previous?: string;
    readonly clear?: string;
    readonly hex?: string;
    readonly switchToSwatches?: string;
    readonly switchToArea?: string;
    readonly format?: string;
    readonly solid?: string;
    readonly gradient?: string;
    readonly stop?: string;
  };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly colorPicker?: ColorPickerLocaleText | undefined;
  }
}

export interface ColorPickerProps extends FieldCommonProps {
  /** The color in `valueFormat`, or null for no color. */
  readonly value?: string | null | undefined;
  /** Default `'#008000ff'`. */
  readonly defaultValue?: string | null | undefined;
  /** Every pick, at most once per animation frame while dragging. */
  readonly onValueChange?: ((value: string | null, details: ColorPickerChangeDetails) => void) | undefined;
  /** A committed value: Apply with `commitBehavior: 'confirm'`, else a drag end, key step, field entry or swatch pick. */
  readonly onValueCommit?: ((value: string | null, details: ColorPickerChangeDetails) => void) | undefined;
  /** Default `'hexa'`. With `'hex'` the alpha slider is hidden. */
  readonly valueFormat?: ColorFormat | undefined;
  readonly mode?: ColorPickerMode | undefined;
  /** Default `'area'`. */
  readonly defaultMode?: ColorPickerMode | undefined;
  readonly onModeChange?: ((mode: ColorPickerMode) => void) | undefined;
  /** Cancellable. */
  readonly onBeforeModeChange?: ((event: ColorPickerBeforeModeChangeEvent) => void) | undefined;
  /** The button that switches between the area and the palette. Default true. */
  readonly showModeSwitch?: boolean | undefined;
  /** Renders the panel in place, without a trigger or popover. */
  readonly inline?: boolean | undefined;
  /** Gradients: `true` adds a solid / gradient switch, `'only'` edits gradients alone. The value of a gradient is a CSS `linear-gradient()`. Default `false`. */
  readonly gradient?: boolean | 'only' | undefined;
  /** The alpha slider and alpha in the hex field. Default true. */
  readonly alpha?: boolean | undefined;
  /** A "no color" swatch (and the field's clear button); value null. */
  readonly clearable?: boolean | undefined;
  /** `'immediate'` (default): every pick commits. `'confirm'`: Apply and Cancel buttons, Cancel or a dismissal discards the picks. */
  readonly commitBehavior?: 'confirm' | 'immediate' | undefined;
  /** Recently committed colors, newest first. Shown and tracked when this or `defaultRecentColors` is set; never stored. */
  readonly recentColors?: readonly string[] | undefined;
  readonly defaultRecentColors?: readonly string[] | undefined;
  readonly onRecentColorsChange?: ((colors: readonly string[]) => void) | undefined;
  /** Default 10. */
  readonly maxRecentColors?: number | undefined;
  /** Palette of the swatches mode; default the `ColorSwatchPicker` palette. */
  readonly colors?: readonly ColorSwatchItem[] | readonly ColorSwatchGroup[] | undefined;
  /** Palette columns. Default 10. */
  readonly columns?: number | undefined;
  /** Replaces each palette swatch. */
  readonly renderSwatch?: ((ctx: SwatchRenderContext) => ReactNode) | undefined;
  /** Format shown and typed in the panel's text field; `valueFormat` still sets the reported value. */
  readonly format?: ColorPickerFormat | undefined;
  /** Initial panel format. Default `'hex'`. */
  readonly defaultFormat?: ColorPickerFormat | undefined;
  /** Called when the panel format changes. */
  readonly onFormatChange?: ((format: ColorPickerFormat) => void) | undefined;
  /** The format select beside the panel's text field. Default true. */
  readonly showFormatSwitch?: boolean | undefined;
  /** Text in the trigger: the value, or what the function returns. Default false. */
  readonly showText?: boolean | ((color: Color | null) => ReactNode) | undefined;
  /** Replaces the content and input look of the trigger button. */
  readonly renderTrigger?: ((ctx: ColorPickerTriggerContext) => ReactNode) | undefined;
  /** `'hover'` also opens and closes the popover with the mouse. Default `'click'`. */
  readonly openOn?: 'click' | 'hover' | undefined;
  /** Wraps or rearranges the default panel. */
  readonly renderPanel?: ((ctx: ColorPickerPanelContext) => ReactNode) | undefined;
  /** Popover placement. Default `'bottom-start'`. */
  readonly placement?: Placement | undefined;
  /** An arrow pointing from the popover to the trigger. Default false. */
  readonly arrow?: boolean | undefined;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean, details: ColorPickerOpenChangeDetails) => void) | undefined;
  /** Cancellable. */
  readonly onBeforeOpenChange?: ((event: ColorPickerBeforeOpenChangeEvent) => void) | undefined;
  /** Name of a hidden input carrying the value (`''` for no color). */
  readonly name?: string | undefined;
  readonly form?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly required?: boolean | undefined;
  readonly id?: string | undefined;
  /** Accessible name of the trigger without a `label`. */
  readonly 'aria-label'?: string | undefined;
  readonly localeText?: ColorPickerLocaleText | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** The trigger button (the panel group when `inline`). */
  readonly ref?: Ref<HTMLElement> | undefined;
}

function cancellable<T extends object>(fields: T): T & ColorPickerCancelableEvent {
  const event = {
    ...fields,
    defaultPrevented: false,
    preventDefault() {
      event.defaultPrevented = true;
    },
  };
  return event;
}

/** The gradient a single color starts as. */
const evenGradient = (color: string): Gradient => ({ angle: 90, stops: [{ color, percent: 0 }, { color, percent: 100 }] });

/** Equal for values that show the same color. */
const recentKey = (value: string): string => toColor(value)?.toString('hexa') ?? value;

const EMPTY: readonly string[] = Object.freeze([]);
const FORMATS: readonly ColorPickerFormat[] = ['hex', 'hsb', 'rgb', 'hsl'];
/** Delay of `openOn: 'hover'`, both ways, so the pointer can cross to the popover. */
const HOVER_DELAY = 100;

type PopoverModule = typeof import('./popover.js');
const loadPopover = (): Promise<PopoverModule> => import('./popover.js');

/**
 * Color picker: a trigger button with
 * a swatch preview that opens a popover, or an inline panel. The panel
 * composes the parts: `ColorArea`, hue and alpha `ColorSlider`s and a
 * `ColorField` (mode `'area'`), or a `ColorSwatchPicker` (mode
 * `'swatches'`), recent colors and Apply / Cancel. The popover is a
 * `role="dialog"` that takes focus on open and returns it to the trigger
 * on close. A hidden input with `name` submits the value.
 */
export function ColorPicker(ownProps: ColorPickerProps): ReactNode {
  const props = useFormControl(ownProps, NULL_CONTROL);
  const t = useLocaleText('colorPicker', props.localeText);
  const format = props.valueFormat ?? 'hexa';
  const confirm = props.commitBehavior === 'confirm';
  const inline = props.inline === true;
  const showAlpha = props.alpha !== false && format !== 'hex';
  const [initial] = useState<string | null>(() => (props.defaultValue === undefined ? DEFAULT_COLOR.toString(format) : props.defaultValue));
  const [value, setValue] = useControllableState<string | null, [ColorPickerChangeDetails]>(props.value, initial, props.onValueChange, 'ColorPicker value');
  const [working, setWorking] = useState<Color>(() => toColor(props.value === undefined ? initial : props.value) ?? DEFAULT_COLOR);
  // A gradient value; the parts edit the color of its active stop.
  const parsedGradient = props.gradient ? parseGradient(value) : null;
  const gradient: Gradient | null = parsedGradient ?? (props.gradient === 'only' ? evenGradient((toColor(value) ?? DEFAULT_COLOR).toString(format)) : null);
  const [activeStop, setActiveStop] = useState(0);
  const active = gradient ? Math.min(activeStop, gradient.stops.length - 1) : 0;
  const solid = gradient ? gradient.stops[active]!.color : value;
  const parsed = toColor(solid);
  // A value that serializes like the working color keeps the working color (hue of grays, precision).
  const color = parsed && !parsed.equals(working, format) ? parsed : working;
  // The value Cancel returns to: the value at open (popover) or at the last Apply (inline).
  const [base, setBase] = useState<string | null>(value);
  const [mode, setMode] = useControllableState<ColorPickerMode>(props.mode, props.defaultMode ?? 'area', props.onModeChange, 'ColorPicker mode');
  const [open, setOpen] = useControllableState<boolean, [ColorPickerOpenChangeDetails]>(props.open, props.defaultOpen ?? false, props.onOpenChange, 'ColorPicker open');
  const [panelFormat, setPanelFormat] = useControllableState<ColorPickerFormat>(props.format, props.defaultFormat ?? 'hex', props.onFormatChange, 'ColorPicker format');
  // Opened by the mouse: the popover takes no focus and closes when the pointer leaves.
  const [hoverOpen, setHoverOpen] = useState(false);
  const tracked = props.recentColors !== undefined || props.defaultRecentColors !== undefined;
  const [recent, setRecent] = useControllableState<readonly string[]>(props.recentColors, props.defaultRecentColors ?? EMPTY, props.onRecentColorsChange, 'ColorPicker recentColors');
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const setTriggerRef = useMergedRef(props.ref as Ref<HTMLButtonElement> | undefined, triggerRef);
  const hiddenRef = useRef<HTMLInputElement | null>(null);
  const field = useField({ ...props, localeText: t, validation: props.required ? { required: true, ...props.validation } : props.validation, value, inputRef: hiddenRef, focusRef: triggerRef, revealOnChange: true });
  // A button takes no aria-required: the requirement goes into its description.
  const required = useRequiredDescription(field, field.inputProps['aria-required'] === true, t);
  const id = useId();
  const swatchId = `${id}s`;
  const popupId = `${id}p`;
  const recentId = `${id}r`;
  // The popover chunk loads on first open, or earlier when the trigger is hovered or focused.
  const [popover, setPopover] = useState<PopoverModule | null>(null);
  const [wanted, setWanted] = useState(false);
  const want = open || wanted;
  useEffect(() => {
    if (!want || popover || inline) return;
    let live = true;
    void loadPopover().then((m) => live && setPopover(() => m));
    return () => {
      live = false;
    };
  }, [want, popover, inline]);
  const Overlay = popover?.Overlay;

  const details = (source: ColorChangeSource, reason: ColorPickerChangeDetails['reason'], c: Color | null, v?: string | null): ColorPickerChangeDetails => {
    const stops = props.gradient ? parseGradient(v)?.stops : undefined;
    return Object.freeze(stops ? { source, reason, color: c, stops } : { source, reason, color: c });
  };
  const change = (next: Color | null, source: ColorChangeSource, reason: ColorPickerChangeDetails['reason']): string | null => {
    if (next) setWorking(next);
    const text = next?.toString(format) ?? null;
    const v = gradient && text !== null ? formatGradient({ ...gradient, stops: gradient.stops.map((s, i) => (i === active ? { ...s, color: text } : s)) }) : text;
    setValue(v, details(source, reason, next, v));
    return v;
  };
  const commit = (v: string | null, source: ColorChangeSource, reason: ColorPickerChangeDetails['reason'], picked: Color | null = color): void => {
    const c = toColor(v);
    props.onValueCommit?.(v, details(source, reason, c ?? (v === null ? null : picked), v));
    if (!tracked || v === null) return;
    const key = recentKey(v);
    setRecent([v, ...recent.filter((r) => recentKey(r) !== key)].slice(0, Math.max(1, props.maxRecentColors ?? 10)));
  };
  /** A part's pick; commits now with `commitBehavior: 'immediate'` when `final`. */
  const pick = (next: Color | null, source: ColorChangeSource, reason: ColorPickerChangeDetails['reason'], final: boolean): void => {
    if (next === null && !props.clearable) return;
    const v = change(next, source, reason);
    if (final && !confirm) commit(v, source, reason, next);
  };

  // `onCommit` of the stops runs before the render of their last change.
  const lastStops = useRef<{ readonly value: string; readonly color: Color | null; readonly source: ColorChangeSource } | null>(null);
  const changeStops = (next: readonly GradientStop[], index: number, reason: GradientStopReason, source: ColorChangeSource): void => {
    // An added stop comes as hexa.
    const stops = reason === 'add' ? next.map((s, i) => (i === index ? { ...s, color: toColor(s.color)?.toString(format) ?? s.color } : s)) : next;
    const v = formatGradient(gradient ? { ...gradient, stops } : { angle: 90, stops });
    const c = toColor(next[index]?.color);
    lastStops.current = { value: v, color: c, source };
    setActiveStop(index);
    setValue(v, details(source, 'gradient', c, v));
  };
  const commitStops = (): void => {
    const last = lastStops.current;
    if (!confirm && last) commit(last.value, last.source, 'gradient', last.color);
  };
  const switchKind = (toGradient: boolean, source: ColorChangeSource): void => {
    if (toGradient === (gradient !== null)) return;
    const v = toGradient ? formatGradient(evenGradient(color.toString(format))) : color.toString(format);
    setActiveStop(0);
    setWorking(color);
    setValue(v, details(source, 'gradient', color, v));
    if (!confirm) commit(v, source, 'gradient');
  };

  const requestOpen = (next: boolean, source: ColorChangeSource, reason: ColorPickerOpenChangeDetails['reason']): void => {
    if (next === open || (next && props.disabled) || inline) return;
    const event = cancellable({ open: next, source, reason });
    props.onBeforeOpenChange?.(event);
    if (event.defaultPrevented) return;
    setHoverOpen(next && reason === 'hover');
    if (next) setBase(value);
    else if (confirm && reason !== 'apply') revert(source);
    setOpen(next, Object.freeze({ source, reason }));
  };
  const revert = (source: ColorChangeSource): void => {
    if (value === base) return;
    const c = toColor(base);
    if (c) setWorking(c);
    setValue(base, details(source, 'cancel', c, base));
  };
  const apply = (source: ColorChangeSource): void => {
    setBase(value);
    commit(value, source, 'apply');
    requestOpen(false, source, 'apply');
  };
  const cancel = (source: ColorChangeSource): void => {
    if (inline) revert(source);
    else requestOpen(false, source, 'cancel');
  };
  const switchMode = (): void => {
    const next: ColorPickerMode = mode === 'area' ? 'swatches' : 'area';
    const event = cancellable({ mode: next });
    props.onBeforeModeChange?.(event);
    if (!event.defaultPrevented) setMode(next);
  };

  const hover = props.openOn === 'hover';
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef(requestOpen);
  useLayoutEffect(() => {
    request.current = requestOpen;
  });
  useEffect(() => () => clearTimeout(timer.current), []);
  const hoverTo = (next: boolean, pointerType: string): void => {
    if (!hover || pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    if (next ? open : !hoverOpen) return;
    timer.current = setTimeout(() => {
      // Focus inside the popover keeps it open.
      if (!next && document.getElementById(popupId)?.contains(document.activeElement)) return;
      request.current(next, 'pointer', 'hover');
    }, HOVER_DELAY);
  };

  // The hidden input knows its form also when it is outside of it (`form`).
  useFormReset(props.name ? hiddenRef : rootRef, () => {
    if (props.value !== undefined) return;
    const c = toColor(initial);
    if (c) setWorking(c);
    setBase(initial);
    setValue(initial, details('api', 'reset', c, initial));
  });

  const src = (e: { readonly detail: number }): ColorChangeSource => (e.detail === 0 ? 'keyboard' : 'pointer');
  const disabled = props.disabled;
  const noColor = value === null;
  const gradientLabel = t?.gradient ?? 'Gradient';
  /** A swatch of a value: a color, a gradient or none. */
  const preview = (v: string | null, c: Color | null, label: string | undefined, swatch?: string): ReactNode => {
    const g = props.gradient ? parseGradient(v) : null;
    return <ColorSwatch id={swatch} color={g ? DEFAULT_COLOR : c} aria-label={label ?? (g ? gradientLabel : undefined)} colorName={t?.colorName} style={g ? { background: cssGradient(g) } : undefined} />;
  };
  /** A recent gradient is named by its colors. */
  const recentItem = (v: string): ColorSwatchItem => {
    const g = props.gradient ? parseGradient(v) : null;
    return g ? { value: v, label: `${gradientLabel}: ${g.stops.map((s) => (t?.colorName ?? colorName)(toColor(s.color)!)).join(', ')}` } : v;
  };
  const pickRecent = (v: string | null, c: Color | null, source: ColorChangeSource): void => {
    const g = props.gradient ? parseGradient(v) : null;
    if (!g) return pick(c, source, 'recent', true);
    const first = toColor(g.stops[0]!.color);
    setActiveStop(0);
    setValue(v, details(source, 'recent', first, v));
    if (!confirm) commit(v, source, 'recent', first);
  };
  const panel = (
    <div className="salmon-color-picker-panel" data-mode={mode}>
      {props.gradient === true ? (
        <div className="salmon-color-picker-kind">
          <button type="button" className="salmon-color-picker-kind-button" aria-pressed={gradient === null} disabled={disabled} onClick={(e) => switchKind(false, src(e))}>
            {t?.solid ?? 'Solid'}
          </button>
          <button type="button" className="salmon-color-picker-kind-button" aria-pressed={gradient !== null} disabled={disabled} onClick={(e) => switchKind(true, src(e))}>
            {gradientLabel}
          </button>
        </div>
      ) : null}
      {gradient ? (
        <GradientStops
          stops={gradient.stops}
          active={active}
          onActiveChange={setActiveStop}
          onChange={changeStops}
          onCommit={commitStops}
          disabled={disabled}
          label={gradientLabel}
          stopLabel={(index) => fill(t?.stop ?? 'Color stop {0}', index + 1)}
        />
      ) : null}
      {mode === 'area' ? (
        <>
          <ColorArea value={color} disabled={disabled} localeText={t} aria-label={t?.area ?? 'Saturation and brightness'} onValueChange={(c, d) => pick(c, d.source, 'area', false)} onValueCommit={(c, d) => pick(c, d.source, 'area', true)} />
          <div className="salmon-color-picker-controls">
            <div className="salmon-color-picker-sliders">
              <ColorSlider channel="hue" value={color} disabled={disabled} localeText={t} onValueChange={(c, d) => pick(c, d.source, 'hue', false)} onValueCommit={(c, d) => pick(c, d.source, 'hue', true)} />
              {showAlpha ? <ColorSlider channel="alpha" value={color} disabled={disabled} localeText={t} onValueChange={(c, d) => pick(c, d.source, 'alpha', false)} onValueCommit={(c, d) => pick(c, d.source, 'alpha', true)} /> : null}
            </div>
            <span className="salmon-color-picker-preview">
              {confirm ? preview(base, toColor(base), t?.previous ?? 'Previous') : null}
              {preview(value, noColor ? null : color, t?.current ?? 'Current')}
            </span>
          </div>
          <div className="salmon-color-picker-value">
            <ColorField
              aria-label={panelFormat === 'hex' ? (t?.hex ?? 'Hex') : panelFormat.toUpperCase()}
              size="sm"
              showSwatch={false}
              value={noColor ? null : showAlpha ? color : color.with({ alpha: 1 })}
              valueFormat={panelFormat === 'hex' && showAlpha ? 'hexa' : panelFormat}
              clearable={props.clearable}
              disabled={disabled}
              localeText={t}
              onValueChange={(_, d) => pick(d.color, d.source, d.color ? 'field' : 'clear', true)}
            />
            {props.showFormatSwitch !== false ? (
              <select className="salmon-color-picker-format" form={`${id}n`} aria-label={t?.format ?? 'Color format'} value={panelFormat} disabled={disabled} onChange={(e) => setPanelFormat(e.currentTarget.value as ColorPickerFormat)}>
                {FORMATS.map((f) => (
                  <option key={f} value={f}>
                    {f.toUpperCase()}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        </>
      ) : (
        <ColorSwatchPicker
          aria-label={t?.colors ?? 'Colors'}
          colors={props.colors}
          columns={props.columns}
          clearable={props.clearable}
          renderSwatch={props.renderSwatch}
          disabled={disabled}
          localeText={t}
          value={noColor ? null : solid}
          onValueChange={(_, d) => {
            pick(d.color, d.source, d.color ? 'swatch' : 'clear', true);
            if (!confirm && !gradient) requestOpen(false, d.source, 'select');
          }}
        />
      )}
      {tracked && recent.length > 0 ? (
        <div className="salmon-color-picker-recent">
          <div id={recentId}>
            {t?.recentColors ?? 'Recent colors'}
          </div>
          <ColorSwatchPicker
            aria-labelledby={recentId}
            colors={recent.map(recentItem)}
            columns={props.columns}
            renderSwatch={(s) => preview(s.value, s.color, '')}
            disabled={disabled}
            localeText={t}
            value={noColor ? null : gradient && recent.includes(value) ? value : solid}
            onValueChange={(v, d) => pickRecent(v, d.color, d.source)}
          />
        </div>
      ) : null}
      {props.showModeSwitch !== false || confirm ? (
        <div className="salmon-color-picker-footer">
          {props.showModeSwitch !== false ? (
            <button type="button" className="salmon-color-picker-button salmon-color-picker-mode" data-mode={mode} disabled={disabled} aria-label={mode === 'area' ? (t?.switchToSwatches ?? 'Show swatches') : (t?.switchToArea ?? 'Show color area')} title={mode === 'area' ? (t?.switchToSwatches ?? 'Show swatches') : (t?.switchToArea ?? 'Show color area')} onClick={switchMode}>
              <span className="salmon-color-picker-mode-icon" aria-hidden="true" />
            </button>
          ) : null}
          {confirm ? (
            <>
              <button type="button" className="salmon-color-picker-button" disabled={disabled} onClick={(e) => cancel(src(e))}>
                {t?.cancel ?? 'Cancel'}
              </button>
              <button type="button" className="salmon-color-picker-button" data-primary="" disabled={disabled} onClick={(e) => apply(src(e))}>
                {t?.apply ?? 'Apply'}
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );

  const labelled = props.label != null && props.label !== false;
  const content = props.renderPanel ? props.renderPanel({ panel, close: () => requestOpen(false, 'api', confirm ? 'cancel' : 'select') }) : panel;
  const textId = `${id}t`;
  const custom = props.renderTrigger;
  const text = !custom && props.showText ? (typeof props.showText === 'function' ? props.showText(noColor ? null : color) : (value ?? t?.noColor ?? 'No color')) : null;
  return (
    <FieldStateContext value={field}>
      <div ref={rootRef} className={cx('salmon-field salmon-color-picker', props.className)} style={props.style} data-size={props.size ?? 'md'} data-inline={inline ? '' : undefined} data-required={field.inputProps['aria-required'] ? '' : undefined} {...field.rootProps}>
        {inline ? (
          labelled ? (
            <FieldLabel as="div" field={field}>
              {props.label}
            </FieldLabel>
          ) : null
        ) : (
          <FieldLabel field={field}>{props.label}</FieldLabel>
        )}
        {inline ? (
          <div
            ref={props.ref as Ref<HTMLDivElement> | undefined}
            role="group"
            id={field.inputId}
            aria-labelledby={labelled ? field.labelId : undefined}
            aria-label={labelled ? undefined : (props['aria-label'] ?? t?.dialog ?? 'Color picker')}
            aria-describedby={required.describedBy}
            className="salmon-color-picker-inline"
          >
            {content}
          </div>
        ) : (
          <button
            ref={setTriggerRef}
            type="button"
            className={custom ? 'salmon-color-picker-trigger salmon-color-picker-custom-trigger' : 'salmon-input-group salmon-color-picker-trigger'}
            data-size={props.size ?? 'md'}
            {...field.inputProps}
            aria-required={undefined}
            aria-describedby={required.describedBy}
            aria-label={custom && !labelled ? props['aria-label'] : undefined}
            aria-labelledby={labelled ? `${field.labelId} ${custom ? textId : swatchId}${text != null ? ` ${textId}` : ''}` : undefined}
            aria-haspopup="dialog"
            aria-expanded={open}
            disabled={disabled}
            onClick={(e) => {
              clearTimeout(timer.current);
              // A click on a hover-opened popover keeps it open.
              if (open && hoverOpen) setHoverOpen(false);
              else requestOpen(!open, src(e), 'trigger');
            }}
            onPointerEnter={(e) => {
              setWanted(true);
              hoverTo(true, e.pointerType);
            }}
            onPointerLeave={(e) => hoverTo(false, e.pointerType)}
            onFocus={() => setWanted(true)}
            onKeyDown={(e) => {
              if (e.altKey && e.key === 'ArrowDown') {
                e.preventDefault();
                requestOpen(true, 'keyboard', 'trigger');
              }
            }}
          >
            {custom ? (
              <span id={textId}>{custom({ color: noColor ? null : color, value, open })}</span>
            ) : (
              <>
                {labelled ? null : <span className="salmon-visually-hidden">{props['aria-label'] ?? t?.trigger ?? 'Color'}</span>}
                {preview(value, noColor ? null : color, noColor ? (t?.noColor ?? 'No color') : undefined, swatchId)}
                {text != null ? (
                  <span id={textId} className="salmon-color-picker-text">
                    {text}
                  </span>
                ) : null}
                <span className="salmon-color-picker-chevron" aria-hidden="true" />
              </>
            )}
          </button>
        )}
        {open && !inline && Overlay ? (
          <Overlay
            anchor={triggerRef}
            id={popupId}
            role="dialog"
            aria-labelledby={labelled ? field.labelId : undefined}
            aria-label={labelled ? undefined : (t?.dialog ?? 'Color picker')}
            className="salmon-color-picker-popup"
            placement={props.placement ?? 'bottom-start'}
            offset={props.arrow ? 8 : 4}
            data-arrow={props.arrow ? '' : undefined}
            onPointerEnter={(e) => hoverTo(true, e.pointerType)}
            onPointerLeave={(e) => hoverTo(false, e.pointerType)}
            margin={4}
            insideRefs={[triggerRef]}
            dismissOnFocusOutside
            focus={hoverOpen ? false : { restoreFocus: triggerRef }}
            onDismiss={(reason, event) => {
              // A hover-opened popover has no focus scope to return the focus.
              if (hoverOpen && reason === 'escape' && document.getElementById(popupId)?.contains(document.activeElement)) triggerRef.current?.focus();
              requestOpen(false, event.type === 'keydown' ? 'keyboard' : 'pointer', reason === 'outside' ? 'outside' : reason === 'escape' ? 'escape' : 'focus-outside');
            }}
          >
            {props.arrow ? <span className="salmon-color-picker-arrow" aria-hidden="true" /> : null}
            {content}
          </Overlay>
        ) : null}
        {props.name ? <input ref={hiddenRef} type="hidden" name={props.name} form={props.form} value={value ?? ''} disabled={disabled} /> : null}
        {required.part}
        <FieldHelp field={field} description={props.description} />
      </div>
    </FieldStateContext>
  );
}
