'use client';

// Lazy chunk of `BreadcrumbItem menu`: the item's menu button as a Buttons
// `MenuButton`. As with the ellipsis (./ellipsis-menu.tsx), a same-looking
// native button stands in until the first activation, so it mounts open.

import { useRef, useState, type ReactElement, type ReactNode } from 'react';
import { MenuButton, MenuItem } from '@salmonui/buttons/menu';
import type { PressSource } from '@salmonui/core/internal/press';
import type { BreadcrumbItemProps, BreadcrumbMenuItem } from './Breadcrumbs.js';

/** What the stand-in and the loaded trigger share. */
export interface BreadcrumbsMenuTrigger {
  readonly className: string;
  readonly disabled: boolean;
  /** The arrow alone, next to a label that stays a link or text. */
  readonly iconOnly: boolean;
  readonly icon?: ReactNode;
  readonly label?: ReactNode;
  readonly title?: string | undefined;
  readonly 'aria-label'?: string | undefined;
  readonly 'aria-labelledby'?: string | undefined;
  readonly 'aria-current'?: 'page' | undefined;
}

export interface BreadcrumbsItemMenuProps {
  readonly trigger: BreadcrumbsMenuTrigger;
  readonly chevron: ReactNode;
  readonly entries: readonly BreadcrumbMenuItem[];
  readonly onMenuItemClick: BreadcrumbItemProps['onMenuItemClick'];
}

/** The entries of one item's menu; `dismiss` closes a menu that a prevented activation would keep open. */
export function menuEntries(entries: readonly BreadcrumbMenuItem[], handler: BreadcrumbItemProps['onMenuItemClick'], dismiss: () => void): ReactElement[] {
  return entries.map((item) => (
    <MenuItem
      key={item.id}
      id={item.id}
      href={item.href}
      target={item.target}
      rel={item.rel}
      disabled={item.disabled}
      icon={item.icon}
      onClick={(event) => {
        item.onClick?.(event);
        if (event.defaultPrevented) dismiss();
      }}
      onAction={(event) => {
        let prevented = false;
        handler?.(
          Object.freeze({
            id: item.id,
            item,
            source: event.source as PressSource,
            get defaultPrevented() {
              return prevented;
            },
            preventDefault() {
              prevented = true;
            },
          }),
        );
        if (!prevented) return;
        event.preventDefault();
        dismiss();
      }}
    >
      {item.label}
    </MenuItem>
  ));
}

export default function BreadcrumbsItemMenu(props: BreadcrumbsItemMenuProps): ReactElement {
  const { trigger, chevron, entries, onMenuItemClick } = props;
  const { iconOnly, icon, label, ...button } = trigger;
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLButtonElement | null>(null);
  const dismiss = (): void => {
    setOpen(false);
    ref.current?.focus({ preventScroll: true });
  };
  return (
    <MenuButton
      {...button}
      // The name of an icon-only trigger is in the spread above.
      {...({ iconOnly } as unknown as { iconOnly?: false })}
      ref={ref}
      variant="ghost"
      size="sm"
      iconStart={icon}
      indicator={chevron}
      open={open}
      onOpenChange={setOpen}
      menu={open ? menuEntries(entries, onMenuItemClick, dismiss) : null}
    >
      {label}
    </MenuButton>
  );
}
