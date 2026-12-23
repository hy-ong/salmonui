'use client';

// Copy and truncation behind `copyable` and `truncate`. The cut is CSS, so the
// server render is already clamped; effects only detect whether text is hidden
// and, with a `suffix`, shorten the string so that the suffix stays visible.
// Several lines with an expand button are the exception: after hydration the
// text and its buttons flow as one (`data-inline`), and the text is cut so that
// the buttons end the last line.

import { Children, isValidElement, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { announce, liveRegionProps } from '@salmonui/core/internal/live-region';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import { copyText } from './clipboard.js';
import { decorate, frame, type TypographyKind, type TypographyMark } from './frame.js';
import { fitInline, fitSuffix, overflows, type InlineCut } from './measure.js';
import type { CopyableOptions, CopyButtonProps, TruncateOptions, TypographyLocaleText, TypographyPart, TypographyRenderProps } from './Typography.js';

/** @internal English `localeText` (read by the locale coverage test; not part of the entry). */
export const TYPOGRAPHY_DEFAULT_LOCALE_TEXT = {
  copy: 'Copy',
  copied: 'Copied',
  expand: 'Expand',
  collapse: 'Collapse',
};

/** How long the check mark stays. */
const COPIED_MS = 3000;

const COPY_ICON = (
  <svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" focusable="false">
    <path d="M5.5 5.5h8v8h-8zM3 10.5h-.5v-8h8V3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);
const CHECK_ICON = (
  <svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" focusable="false">
    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export interface TypographyInteractiveProps {
  readonly tag: string;
  readonly kind: TypographyKind;
  readonly rootProps: TypographyRenderProps;
  readonly marks: readonly TypographyMark[];
  readonly children?: ReactNode;
  readonly copyable: boolean | CopyableOptions | undefined;
  readonly truncate: boolean | TruncateOptions | undefined;
  readonly actions?: ReactNode;
  readonly actionsPlacement: 'start' | 'end';
  readonly disabled: boolean | undefined;
  readonly localeText: TypographyLocaleText | undefined;
  readonly render: ((props: TypographyRenderProps) => ReactElement) | undefined;
  readonly classNames: Partial<Record<TypographyPart, string>> | undefined;
  readonly styles: Partial<Record<TypographyPart, CSSProperties>> | undefined;
}

export function TypographyInteractive(props: TypographyInteractiveProps): ReactElement {
  const { tag, kind, rootProps, marks, children, copyable, truncate, actions, actionsPlacement, disabled, render, classNames, styles } = props;
  const cx = (name: TypographyPart): string => `salmon-typography-${name}${classNames?.[name] ? ` ${classNames[name]}` : ''}`;
  const localeText = useLocaleText('typography', props.localeText);
  const copy: CopyableOptions | undefined = copyable === true ? {} : copyable || undefined;
  const cut: TruncateOptions | undefined = truncate === true ? {} : truncate || undefined;
  const lines = Math.max(1, Math.floor(cut?.lines ?? 1));
  const expandable = cut?.expandable ?? false;
  const [expanded, setExpanded] = useControllableState(cut?.expanded, cut?.defaultExpanded ?? false, cut?.onExpandedChange, 'Typography expanded');
  const plain = typeof children === 'string' || typeof children === 'number' ? String(children) : undefined;
  const suffix = plain === undefined ? undefined : cut?.suffix;
  const full = suffix === undefined ? undefined : `${plain}${suffix}`;
  const clamped = cut !== undefined && !expanded;
  const detect = Boolean(expandable || cut?.tooltip || cut?.renderTooltip || cut?.onTruncatedChange);
  // The buttons end the last line: the text is cut by measuring, not by CSS.
  const inline = lines > 1 && expandable !== false;
  const pieces = inline && plain === undefined ? Children.toArray(children) : undefined;
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => setReady(inline), [inline]);
  const measures = clamped && (suffix !== undefined || detect);

  const root = useRef<HTMLElement | null>(null);
  const setRef = useMergedRef(rootProps.ref, root);
  const content = useRef<HTMLSpanElement | null>(null);
  const expand = useRef<HTMLButtonElement | null>(null);
  const [state, setState] = useState<{ truncated: boolean; text: string; short: string | null; cut: InlineCut | null; fills: boolean }>({ truncated: false, text: full ?? plain ?? '', short: null, cut: null, fills: false });
  const reported = useRef(false);
  const onTruncatedChange = useRef(cut?.onTruncatedChange);
  useLayoutEffect(() => {
    onTruncatedChange.current = cut?.onTruncatedChange;
  });

  // Expanded text keeps the last result: the collapse button depends on it.
  useLayoutEffect(() => {
    const el = content.current;
    const win = el?.ownerDocument.defaultView;
    if (!measures || !el || !win || (inline && !ready)) return;
    const host = kind === 'title' || kind === 'link' ? root.current?.parentElement : root.current;
    const measure = (): void => {
      let short: string | null = null;
      let cut: InlineCut | null = null;
      let truncated: boolean;
      let text: string;
      let fills = false;
      if (inline) {
        if (!host || !expand.current) return;
        const fit = fitInline({ host, content: el, expand: expand.current, depth: marks.length, pieces, text: plain, suffix: suffix ?? '', lines });
        if (!fit) return;
        ({ truncated, text, fills } = fit);
        if (pieces) cut = fit.cut;
        else if (fit.cut) short = `${fit.cut.text ?? ''}…${suffix ?? ''}`;
      } else {
        short = suffix === undefined ? null : fitSuffix(el, plain as string, suffix, lines);
        truncated = suffix === undefined ? overflows(el, lines) : short !== null;
        text = full ?? el.textContent ?? '';
      }
      setState((s) => (s.truncated === truncated && s.text === text && s.short === short && s.fills === fills && s.cut?.index === cut?.index && s.cut?.text === cut?.text && s.cut?.rest === cut?.rest ? s : { truncated, text, short, cut, fills }));
      if (reported.current !== truncated) {
        reported.current = truncated;
        onTruncatedChange.current?.(truncated);
      }
    };
    measure();
    if (!win.ResizeObserver) return;
    const observer = new win.ResizeObserver(measure);
    // Inline text has no box of its own to observe.
    observer.observe(inline && host ? host : el);
    return () => observer.disconnect();
    // A suffix needs string children, so `full` covers them; other children re-measure when they change.
  }, [measures, lines, suffix, full, suffix === undefined ? children : null, inline, ready]);

  const cutNow = clamped ? state.cut : null;
  // An element too long to keep, first in the text, leaves nothing to show: CSS clamps it, with the button below.
  const flow = inline && (expanded || (ready && !(state.truncated && !state.cut && state.short === null)));

  const [copied, setCopied] = useState(false);
  const live = useRef<HTMLSpanElement | null>(null);
  const copying = useRef(false);
  const mounted = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  const copyLabel = (copy && copy.tooltip ? copy.tooltip.copy : undefined) ?? localeText?.copy ?? TYPOGRAPHY_DEFAULT_LOCALE_TEXT.copy;
  const copiedLabel = (copy && copy.tooltip ? copy.tooltip.copied : undefined) ?? localeText?.copied ?? TYPOGRAPHY_DEFAULT_LOCALE_TEXT.copied;

  const onCopyClick = async (button: HTMLButtonElement): Promise<void> => {
    if (!copy || copying.current) return;
    copying.current = true;
    try {
      const source = typeof copy.text === 'function' ? copy.text() : (copy.text ?? full ?? plain ?? (cutNow ? state.text : content.current?.textContent) ?? '');
      // A string is written within the click: browsers require the user gesture.
      const text = typeof source === 'string' ? source : await source;
      await copyText(button.ownerDocument, text, copy.format, button.parentElement ?? undefined);
      if (!mounted.current) return;
      setCopied(true);
      announce(live.current, copiedLabel);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), COPIED_MS);
      copy.onCopy?.(text);
    } catch (error) {
      copy.onCopyError?.(error);
    } finally {
      copying.current = false;
    }
  };

  // A button that disappears after expanding hands its focus to the element.
  const refocus = useRef(false);
  useLayoutEffect(() => {
    const el = root.current;
    if (!expanded || !refocus.current || !el) return;
    refocus.current = false;
    if (!el.hasAttribute('href') && !el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }, [expanded]);

  let copyButton: ReactElement | null = null;
  if (copy) {
    const buttonProps: CopyButtonProps & { readonly 'data-copied': string | undefined } = {
      type: 'button',
      className: cx('copy'),
      style: styles?.copy,
      tabIndex: copy.tabIndex,
      'aria-label': copied ? copiedLabel : copyLabel,
      title: copy.tooltip === false ? undefined : copied ? copiedLabel : copyLabel,
      disabled,
      'data-copied': copied ? '' : undefined,
      onClick: (event) => void onCopyClick(event.currentTarget),
      children: copied ? (copy.copiedIcon ?? CHECK_ICON) : (copy.icon ?? COPY_ICON),
    };
    copyButton = copy.renderButton ? copy.renderButton(buttonProps, { copied }) : <button {...buttonProps} />;
  }

  const showExpand = expandable !== false && (expanded ? expandable === 'collapsible' : state.truncated);
  // Mounted hidden while everything fits: measuring needs its width.
  const expandButton = showExpand || (inline && ready && !expanded) ? (
    <button
      ref={expand}
      hidden={!showExpand}
      type="button"
      className={cx('expand')}
      style={styles?.expand}
      aria-expanded={expanded}
      disabled={disabled}
      onClick={(event) => {
        const button = event.currentTarget;
        refocus.current = !expanded && expandable !== 'collapsible' && button.ownerDocument.activeElement === button;
        setExpanded(!expanded);
      }}
    >
      {cut?.renderSymbol?.(expanded) ?? (expanded ? (localeText?.collapse ?? TYPOGRAPHY_DEFAULT_LOCALE_TEXT.collapse) : (localeText?.expand ?? TYPOGRAPHY_DEFAULT_LOCALE_TEXT.expand))}
    </button>
  ) : null;

  const hasActions = actions !== undefined && actions !== null && actions !== false;
  const own =
    copy || hasActions ? (
      <>
        {copyButton}
        {hasActions ? actions : null}
      </>
    ) : null;
  const lead = actionsPlacement === 'start' && own ? <span className={cx('controls')} style={styles?.controls}>{own}</span> : null;
  const tail = actionsPlacement === 'end' ? own : null;
  const trail =
    tail || expandButton ? (
      <span className={cx('controls')} style={styles?.controls} hidden={!tail && !showExpand}>
        {tail}
        {expandButton}
      </span>
    ) : null;

  const short = clamped ? state.short : null;
  const clamp = cut === undefined ? undefined : lines > 1 ? 'multi' : 'single';
  let text: ReactElement = (
    <span ref={content} className={cx('content')} style={styles?.content} data-clamp={clamped && !flow ? clamp : undefined} data-suffix={suffix === undefined ? undefined : ''}>
      {short === null ? (
        decorate(
          pieces ? (
            <>
              {pieces.map((piece, index) => (
                <span
                  key={isValidElement(piece) ? piece.key : index}
                  className="salmon-typography-piece"
                  aria-hidden={cutNow?.index === index && cutNow.text !== null ? true : undefined}
                  hidden={cutNow !== null && (index > cutNow.index || (index === cutNow.index && cutNow.text === null))}
                >
                  {cutNow?.index === index ? (cutNow.text ?? piece) : piece}
                </span>
              ))}
              {cutNow ? (
                <>
                  <span aria-hidden="true">…</span>
                  <span className="salmon-visually-hidden">{cutNow.rest}</span>
                </>
              ) : null}
            </>
          ) : (
            (full ?? children)
          ),
          marks,
        )
      ) : (
        <>
          <span aria-hidden="true">{decorate(short, marks)}</span>
          <span className="salmon-visually-hidden">{full ?? plain}</span>
        </>
      )}
    </span>
  );
  if (cut?.renderTooltip) text = cut.renderTooltip(text, { truncated: clamped && state.truncated, text: state.text });

  // A Text or Link is an inline block while clamped, on the server too, and inline once expanded.
  const layout: Record<`data-${string}`, string | undefined> = flow
    ? { 'data-inline': expanded ? '' : state.truncated && state.fills ? 'cut' : 'clamp' }
    : { 'data-lines': clamp, 'data-suffix': suffix === undefined || inline ? undefined : '' };
  const tooltip = cut?.tooltip;
  const elementProps: TypographyRenderProps = {
    ...rootProps,
    ...layout,
    ref: setRef,
    style: lines > 1 ? ({ '--salmon-typography-own-lines': lines, ...rootProps.style } as CSSProperties) : rootProps.style,
    title: tooltip && clamped && state.truncated ? (typeof tooltip === 'string' ? tooltip : state.text) : rootProps.title,
  };

  return frame({
    tag,
    kind,
    rootProps: elementProps,
    render,
    row: copy !== undefined || hasActions || expandable !== false,
    rowClassName: classNames?.row,
    rowStyle: styles?.row,
    rowData: layout,
    content: text,
    start: lead,
    end:
      trail || copy ? (
        <>
          {trail}
          {copy ? <span ref={live} className="salmon-visually-hidden" {...liveRegionProps('polite')} /> : null}
        </>
      ) : null,
  });
}
