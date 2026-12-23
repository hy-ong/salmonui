'use client';

// TagGroup: input chips as an APG
// Grid of one-cell rows with a roving tab stop, removable tags, optional
// single or multiple selection, form value, keyboard and pointer
// reordering. Focus and the tab stop are found in the DOM after commit, and
// clicks, focus and presses are delegated to the root: rows only render.

import { Children, createContext, isValidElement, use, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from 'react';
import { useDisabled, useSize } from '@salmonui/core/internal/config';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { holdInput, PRESS_EVENTS, replayInput } from '@salmonui/core/internal/held-input';
import { DEV, warnOnce } from '@salmonui/core/internal/dev';
import { useFormReset } from '@salmonui/core/internal/form';
import { useLocaleText } from '@salmonui/core/internal/locale';
import { pointerSource, pressSource } from '@salmonui/core/internal/press';
import { applyRovingMove, rovingMove } from '@salmonui/core/internal/roving';
import { useMergedRef } from '@salmonui/core/internal/merge-ref';
import type {
  TagDragEndEvent,
  TagDragEvent,
  TagDragStartEvent,
  TagDropEvent,
  TagDropTarget,
  TagEventSource,
  TagRemoveEvent,
  TagReorderEvent,
  TagSelectionEvent,
  TagSelectionMode,
  TagSize,
  TagTone,
  TagVariant,
} from './types.js';

/** User-visible strings of TagGroup. */
export interface TagGroupLocaleText {
  readonly remove?: ((label: string) => string) | undefined;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly tagGroup?: TagGroupLocaleText | undefined;
  }
}

export interface TagGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange' | 'role' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onDrop'> {
  /** `Tag` elements; map your array to them (add = append, remove = filter). */
  children?: ReactNode;
  /** Default `'none'`; selectable rows carry `aria-selected`. */
  selectionMode?: TagSelectionMode | undefined;
  /** Selected tag values (at most one in single mode). */
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  onValueChange?: ((value: readonly string[], event: TagSelectionEvent) => void) | undefined;
  /** Makes tags removable: a remove button and Delete / Backspace. Remove the values from your state; not removing them vetoes. */
  onRemove?: ((values: readonly string[], event: TagRemoveEvent) => void) | undefined;
  /** Pointer drag within the group and Alt + arrow keys fire `onReorder`. */
  reorderable?: boolean | undefined;
  onReorder?: ((event: TagReorderEvent) => void) | undefined;
  /** Groups with the same `dragGroup` accept each other's tags; the receiving group fires `onTagDrop`. */
  dragGroup?: string | undefined;
  onTagDrop?: ((event: TagDropEvent) => void) | undefined;
  onTagDragStart?: ((event: TagDragStartEvent) => void) | undefined;
  onTagDrag?: ((event: TagDragEvent) => void) | undefined;
  onTagDragEnd?: ((event: TagDragEndEvent) => void) | undefined;
  /** Disables every tag; nothing is submitted while disabled. */
  disabled?: boolean | undefined;
  /** Default tone of the tags. */
  tone?: TagTone | undefined;
  /** Default variant of the tags. */
  variant?: TagVariant | undefined;
  size?: TagSize | undefined;
  /** Replaces the graphic of the remove buttons. */
  removeIcon?: ReactNode;
  /** Form field name: hidden inputs with the selected values (selectable), else every tag's value. */
  name?: string | undefined;
  /** Shown in a single row when there are no tags. */
  empty?: ReactNode;
  localeText?: TagGroupLocaleText | undefined;
  ref?: Ref<HTMLDivElement> | undefined;
}

/** `onClose` event of a tag outside a group; `preventDefault()` keeps the tag. */
export interface TagCloseEvent {
  readonly source: TagEventSource;
  readonly defaultPrevented: boolean;
  preventDefault(): void;
}

export interface TagProps extends Omit<HTMLAttributes<HTMLElement>, 'role' | 'children' | 'color'> {
  /** Stable identity, reported in every event and submitted with `name`. Required inside a `TagGroup`. */
  value?: string | undefined;
  children?: ReactNode;
  /** Plain-text label when `children` is not a string (remove button name). */
  textValue?: string | undefined;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  tone?: TagTone | undefined;
  /** Any CSS color; the surface, text and border are derived from it. Wins over `tone`. */
  color?: string | undefined;
  /** `'soft'` (default): the subtle surface of the color. `'solid'`: filled. `'outline'`: no surface. */
  variant?: TagVariant | undefined;
  /** Metric set of a tag outside a group (default `'md'`); inside one the group's applies. */
  size?: TagSize | undefined;
  /** Replaces the graphic of the remove button. */
  removeIcon?: ReactNode;
  /** Outside a group: shows a close button; the tag hides itself unless `event.preventDefault()` is called. Inside a group use `onRemove`. */
  onClose?: ((event: TagCloseEvent) => void) | undefined;
  /** Outside a group: the label is a link. */
  href?: string | undefined;
  target?: string | undefined;
  disabled?: boolean | undefined;
  /** `false` opts this tag out of removal. Default: removable when the group has `onRemove`. */
  removable?: boolean | undefined;
  ref?: Ref<HTMLElement> | undefined;
}

interface GroupState {
  readonly mode: TagSelectionMode;
  readonly disabled: boolean;
  readonly tone: TagTone | undefined;
  readonly variant: TagVariant | undefined;
  readonly removeIcon: ReactNode;
  readonly removable: boolean;
  readonly tabStop: string | null;
  readonly selected: readonly string[];
  readonly draggable: boolean;
  readonly removeLabel: (label: string) => string;
}

const TagGroupContext = createContext<GroupState | null>(null);
const ROW = '[data-salmon-tag]';
const NONE: readonly string[] = Object.freeze([]);
/** Mounted groups by grid element (cross-group drops); holds no render state. */
const targets = new WeakMap<Element, TagDropTarget>();

function rowsOf(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(ROW)].filter((row) => row.closest('.salmon-tag-group') === root);
}
const valueOf = (row: Element | null | undefined): string => (row as HTMLElement | null | undefined)?.dataset['value'] as string;
const enabled = (row: HTMLElement | null | undefined): boolean => !!row && row.getAttribute('aria-disabled') !== 'true';

/**
 * A wrapping collection of tags: `.salmon-tag-group` (`role="grid"`) of
 * `Tag` rows, one tab stop, arrow keys mirrored in RTL.
 */
export function TagGroup(props: TagGroupProps): ReactElement {
  const {
    children,
    selectionMode = 'none',
    value,
    defaultValue = NONE,
    onValueChange,
    onRemove,
    reorderable = false,
    onReorder,
    dragGroup,
    onTagDrop,
    onTagDragStart,
    onTagDrag,
    onTagDragEnd,
    disabled: ownDisabled,
    tone,
    variant,
    size: ownSize,
    removeIcon,
    name,
    empty,
    localeText,
    className,
    onKeyDown,
    onClick,
    onFocus,
    onPointerDown,
    id,
    ref,
    ...rest
  } = props;
  const disabled = useDisabled(ownDisabled);
  const size = useSize(ownSize) ?? 'md';
  const text = useLocaleText('tagGroup', localeText);
  const [selected, propose] = useControllableState<readonly string[], [TagSelectionEvent]>(value, defaultValue, onValueChange, 'TagGroup value');
  const [focusValue, setFocusValue] = useState<string | null>(null);
  const root = useRef<HTMLDivElement | null>(null);
  const generated = useId();
  const groupId = id ?? generated;
  // Keyboard and drag transients, never state.
  const pending = useRef<{ value: string; index: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const cancelDrag = useRef<(() => void) | null>(null);
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });
  const setRef = useMergedRef(ref, root);
  useFormReset(root, () => value === undefined && propose(defaultValue, Object.freeze({ source: 'api', reason: 'reset' })));

  useEffect(() => {
    const el = root.current as HTMLDivElement;
    const rows = rowsOf(el);
    const p = pending.current;
    if (p) {
      pending.current = null;
      // The application may apply the change later: never take focus from where the user went meanwhile.
      const active = (el.getRootNode() as Document | ShadowRoot).activeElement;
      const free = !active || active === el.ownerDocument.body || el.contains(active);
      const same = rows.find((row) => valueOf(row) === p.value);
      // A vetoed removal keeps focus; a moved tag gets it back; a removed one hands it on.
      const next = p.moved ? same : same ? null : rows[Math.min(p.index, rows.length - 1)];
      if (next) {
        if (free && next !== active) next.focus();
        return setFocusValue(valueOf(next));
      }
      if (!rows.length && free) el.focus();
    }
    if (!rows.some((row) => row.tabIndex === 0)) {
      const first = rows.find(enabled);
      if (first) setFocusValue(valueOf(first));
    }
  });

  const draggable = !disabled && (reorderable || dragGroup !== undefined);
  useEffect(() => {
    const el = root.current as HTMLDivElement;
    if (!draggable) return;
    targets.set(el, {
      id: groupId,
      group: dragGroup ?? null,
      reorderable,
      reorder: (values, toIndex) => latest.current.onReorder?.(Object.freeze({ values, toIndex, delta: null, source: 'pointer' })),
      receive: (values, fromGroup, toIndex) => latest.current.onTagDrop?.(Object.freeze({ values, fromGroup, toIndex, source: 'pointer' })),
    });
    return () => {
      targets.delete(el);
      cancelDrag.current?.();
    };
  }, [draggable, groupId, dragGroup, reorderable]);

  const selectable = selectionMode !== 'none';
  const removable = onRemove !== undefined && !disabled;
  const toggle = (item: string, source: TagEventSource) => {
    const on = selected.includes(item);
    propose(on ? selected.filter((v) => v !== item) : selectionMode === 'single' ? [item] : [...selected, item], Object.freeze({ source, reason: 'toggle' }));
  };
  /** The tag, or every selected tag when it is selected (multiple mode). */
  const withSelection = (rows: HTMLElement[], row: HTMLElement) => (selectionMode === 'multiple' && selected.includes(valueOf(row)) ? rows.filter((r) => selected.includes(valueOf(r))) : [row]);
  const rowAt = (target: EventTarget): HTMLElement | null => {
    const row = (target as Element).closest<HTMLElement>(ROW);
    return row && row.closest('.salmon-tag-group') === root.current ? row : null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (!target.matches(ROW)) return;
    const rows = rowsOf(root.current as HTMLDivElement);
    const index = rows.indexOf(target);
    const item = valueOf(target);
    const key = event.key;
    if (key === 'Delete' || key === 'Backspace') {
      if (!removable) return;
      event.preventDefault();
      const removed = withSelection(rows, target).filter((row) => row.hasAttribute('aria-keyshortcuts'));
      if (!removed.length) return;
      // The place of this tag once the removed tags before it are gone.
      pending.current = { value: item, index: index - removed.filter((row) => rows.indexOf(row) < index).length, moved: false };
      onRemove?.(removed.map(valueOf), Object.freeze({ source: 'keyboard', reason: key === 'Delete' ? 'delete' : 'backspace' }));
      return;
    }
    if (key === ' ' || key === 'Enter') {
      if (!selectable) return;
      event.preventDefault();
      if (enabled(target)) toggle(item, 'keyboard');
      return;
    }
    const move = rovingMove(key, { orientation: 'both', rtl: getComputedStyle(target).direction === 'rtl' });
    if (!move) return;
    event.preventDefault();
    if (event.altKey) {
      const delta = move === 'next' ? 1 : move === 'prev' ? -1 : 0;
      const toIndex = index + (delta > 0 ? 2 : -1);
      if (!reorderable || disabled || !delta || toIndex < 0 || toIndex > rows.length) return;
      pending.current = { value: item, index, moved: true };
      onReorder?.(Object.freeze({ values: [item], toIndex, delta, source: 'keyboard' }));
      return;
    }
    rows[applyRovingMove(move, rows.length, index, (i) => enabled(rows[i]))]?.focus();
  };

  const state: GroupState = {
    mode: selectionMode,
    disabled,
    tone,
    variant,
    removeIcon,
    removable,
    tabStop: focusValue ?? selected[0] ?? null,
    selected,
    draggable,
    removeLabel: removeText(text),
  };

  return (
    <div
      role="grid"
      aria-multiselectable={selectionMode === 'multiple' || undefined}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      {...rest}
      id={id}
      ref={setRef}
      className={className ? `salmon-tag-group ${className}` : 'salmon-tag-group'}
      data-size={size}
      data-selection-mode={selectionMode}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) handleKeyDown(event);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        const row = rowAt(event.target);
        if (row && row === event.target) setFocusValue(valueOf(row));
      }}
      onClick={(event) => {
        onClick?.(event);
        const row = rowAt(event.target);
        if (event.defaultPrevented || !enabled(row)) return;
        const source = pressSource(event);
        if ((event.target as Element).closest('.salmon-tag-remove')) {
          if (!removable) return;
          pending.current = { value: valueOf(row), index: rowsOf(root.current as HTMLDivElement).indexOf(row as HTMLElement), moved: false };
          onRemove?.([valueOf(row)], Object.freeze({ source, reason: 'button' }));
        } else if (selectable && !suppressClick.current) toggle(valueOf(row), source);
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        const row = rowAt(event.target);
        const el = root.current as HTMLDivElement;
        const from = targets.get(el);
        if (event.defaultPrevented || !row || !from || event.button !== 0 || !enabled(row) || (event.target as Element).closest('button')) return;
        const values = withSelection(rowsOf(el), row).map(valueOf);
        const { pointerId, clientX: x, clientY: y } = event;
        const source = pointerSource(event.pointerType);
        // The rest of the press may arrive before the chunk: held, then replayed to its window listeners.
        const view = el.ownerDocument.defaultView as Window;
        const held = holdInput(view, PRESS_EVENTS);
        void import('./drag.js').then((m) => {
          cancelDrag.current?.();
          cancelDrag.current = m.armDrag(row, from, (node) => targets.get(node), {
            values,
            pointerId,
            source,
            x,
            y,
            start: (e) => {
              latest.current.onTagDragStart?.(e);
              suppressClick.current = !e.defaultPrevented;
            },
            drag: (e) => latest.current.onTagDrag?.(e),
            end: (dropped) => {
              cancelDrag.current = null;
              setTimeout(() => {
                suppressClick.current = false;
              });
              latest.current.onTagDragEnd?.(Object.freeze({ values, dropped }));
            },
          });
          replayInput(held(), () => view);
        }, held);
      }}
    >
      <TagGroupContext value={state}>{children}</TagGroupContext>
      {empty != null && Children.toArray(children).length === 0 ? (
        <div role="row" className="salmon-tag-group-empty">
          <div role="gridcell">{empty}</div>
        </div>
      ) : null}
      {name && !disabled
        ? (selectable ? selected : Children.toArray(children).flatMap((child) => (isValidElement<TagProps>(child) && typeof child.props.value === 'string' ? [child.props.value] : []))).map((item) => (
            <input key={item} type="hidden" name={name} value={item} />
          ))
        : null}
    </div>
  );
}

const CLOSE = (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const removeText = (text: TagGroupLocaleText | undefined) => text?.remove ?? ((label: string) => `Remove ${label}`);

/** Look shared by a tag in a group and a tag on its own. */
function look(props: TagProps, group: GroupState | null) {
  const { color, tone, variant, style, className } = props;
  return {
    className: className ? `salmon-tag ${className}` : 'salmon-tag',
    style: color === undefined ? style : ({ ...style, '--salmon-tag-color': color } as CSSProperties),
    'data-tone': color === undefined ? (tone ?? group?.tone) : undefined,
    'data-color': color === undefined ? undefined : '',
    'data-variant': variant ?? group?.variant,
  };
}

const icon = (node: ReactNode) =>
  node != null ? (
    <span className="salmon-tag-icon" aria-hidden="true">
      {node}
    </span>
  ) : null;

/** One tag: a row of its `TagGroup`, or a plain inline label outside one. */
export function Tag(props: TagProps): ReactElement | null {
  return use(TagGroupContext) ? <GroupTag {...props} /> : <StaticTag {...props} />;
}

/** A tag outside a group: `<span class="salmon-tag">`, no composite roles. */
function StaticTag(props: TagProps): ReactElement | null {
  const { value, children, textValue, iconStart, iconEnd, tone: _tone, color: _color, variant: _variant, size: ownSize, removeIcon, onClose, href, target, disabled: ownDisabled, removable = true, className: _className, style: _style, ref, ...rest } = props;
  const [closed, setClosed] = useState(false);
  const disabled = useDisabled(ownDisabled);
  const size = useSize(ownSize);
  const text = useLocaleText('tagGroup', undefined as TagGroupLocaleText | undefined);
  if (closed) return null;
  return (
    <span {...rest} {...look(props, null)} ref={ref} aria-disabled={disabled || undefined} data-value={value} data-size={size}>
      <span className="salmon-tag-cell">
        {icon(iconStart)}
        {href !== undefined && !disabled ? (
          <a className="salmon-tag-label" href={href} target={target}>
            {children}
          </a>
        ) : (
          <span className="salmon-tag-label">{children}</span>
        )}
        {icon(iconEnd)}
        {onClose && removable ? (
          <button
            type="button"
            className="salmon-tag-remove"
            disabled={disabled}
            aria-label={removeText(text)(textValue ?? (typeof children === 'string' ? children : (value ?? '')))}
            onClick={(event) => {
              let prevented = false;
              onClose({
                source: pressSource(event),
                get defaultPrevented() {
                  return prevented;
                },
                preventDefault() {
                  prevented = true;
                },
              });
              if (!prevented) setClosed(true);
            }}
          >
            {removeIcon ?? CLOSE}
          </button>
        ) : null}
      </span>
    </span>
  );
}

/** A tag in a group: `.salmon-tag` row with a single cell (label, icons, remove button). */
function GroupTag(props: TagProps): ReactElement {
  const group = use(TagGroupContext) as GroupState;
  const { value = '', children, textValue, iconStart, iconEnd, tone: _tone, color: _color, variant: _variant, size: _size, removeIcon, onClose: _onClose, href: _href, target: _target, disabled, removable, className: _className, style: _style, ref, ...rest } = props;
  const unnamed = props.value === undefined;
  useEffect(() => {
    if (DEV && unnamed) warnOnce('tag-value', 'Tag: a tag in a TagGroup needs a value.');
  }, [unnamed]);
  const off = disabled === true || group.disabled;
  const canRemove = (removable ?? true) && group.removable;
  const selectable = group.mode !== 'none';
  const on = selectable && group.selected.includes(value);
  return (
    <div
      role="row"
      tabIndex={group.tabStop === value ? 0 : -1}
      aria-selected={selectable ? on : undefined}
      aria-disabled={off || undefined}
      aria-keyshortcuts={canRemove && !off ? 'Delete Backspace' : undefined}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
      {...look(props, group)}
      ref={ref as Ref<HTMLDivElement> | undefined}
      data-salmon-tag=""
      data-value={value}
      data-selected={on ? '' : undefined}
      data-draggable={group.draggable && !off ? '' : undefined}
    >
      <div role="gridcell" className="salmon-tag-cell">
        {icon(iconStart)}
        <span className="salmon-tag-label">{children}</span>
        {icon(iconEnd)}
        {canRemove ? (
          <button type="button" className="salmon-tag-remove" tabIndex={-1} disabled={off} aria-label={group.removeLabel(textValue ?? (typeof children === 'string' ? children : value))}>
            {removeIcon ?? group.removeIcon ?? CLOSE}
          </button>
        ) : null}
      </div>
    </div>
  );
}
