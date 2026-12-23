'use client';

// TimePicker popups (lazy chunk): the time list with the
// `aria-activedescendant` bridge on the focused segment while it is open, or
// the time columns, which take focus. Loaded when idle after mount
// (TimePicker.tsx).

import { useLayoutEffect, useRef, type RefObject } from 'react';
import { PickerActions, PickerFooter, PickerPopup, useActiveDescendant, type PickerActionsProps, type PickerPopupProps } from '../internal/picker-popup.js';
import { TimeColumns, type TimeColumnsProps } from '../internal/TimeColumns.js';
import { TimeList, type TimeListProps } from '../internal/TimeList.js';

interface ActionsProps {
  readonly actions: Omit<PickerActionsProps, 'nowDisabled'>;
  /** Read at render: the popup only renders on the client. */
  readonly nowDisabled: () => boolean;
}

export interface TimePickerPopupProps extends TimeListProps, ActionsProps {
  readonly shell: Omit<PickerPopupProps, 'children'>;
  /** The field control that keeps DOM focus. */
  readonly controlRef: RefObject<HTMLElement | null>;
}

const actionRow = ({ actions, nowDisabled }: ActionsProps) => (
  <>
    <PickerFooter />
    <PickerActions {...actions} nowDisabled={actions.now !== undefined && nowDisabled()} />
  </>
);

export function TimePickerPopup(props: TimePickerPopupProps) {
  const { shell, controlRef, actions, nowDisabled, ...list } = props;
  useActiveDescendant(true, controlRef, list.id, list.active >= 0 ? `${list.id}-${list.active}` : null);
  return (
    <PickerPopup {...shell}>
      <TimeList {...list} />
      {actionRow({ actions, nowDisabled })}
    </PickerPopup>
  );
}

export interface TimePickerColumnsPopupProps extends Omit<TimeColumnsProps, 'focusFirst'>, ActionsProps {
  readonly shell: Omit<PickerPopupProps, 'children'>;
}

/** Mounted with the shell, so its effect runs when the columns are in the DOM. */
function ColumnsBody(props: Omit<TimePickerColumnsPopupProps, 'shell'> & { readonly focusOpen: PickerPopupProps['focusOpen'] }) {
  const { actions, nowDisabled, focusOpen, ...columns } = props;
  const body = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    // Opened by focusing the field (`openOnFocus`): typing goes on there.
    if (!focusOpen.current.opened) body.current?.querySelector<HTMLElement>('[data-salmon-focus]')?.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={body} className="salmon-time-picker__body">
      <TimeColumns {...columns} focusFirst />
      {actionRow({ actions, nowDisabled })}
    </div>
  );
}

export function TimePickerColumnsPopup(props: TimePickerColumnsPopupProps) {
  const { shell, ...body } = props;
  return (
    <PickerPopup {...shell}>
      <ColumnsBody {...body} focusOpen={shell.focusOpen} />
    </PickerPopup>
  );
}
