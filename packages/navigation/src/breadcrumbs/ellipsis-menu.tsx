'use client';

// Lazy chunk of `overflow="menu"`: the ellipsis as a Buttons
// `MenuButton` (public `@salmonui/buttons/menu` entry, a composition edge)
// whose menu lists the hidden items as link items. Breadcrumbs mounts it on
// the first activation of its stand-in button, so it mounts open; later it
// behaves as any MenuButton (focus returns to it on close).

import { useRef, useState, type ReactElement, type ReactNode } from 'react';
import { MenuButton, MenuItem, MenuSeparator, Submenu, type MenuItemRenderProps } from '@salmonui/buttons/menu';
import type { PressSource } from '@salmonui/core/internal/press';
import type { BreadcrumbItemProps, BreadcrumbItemRenderProps } from './Breadcrumbs.js';
import { menuEntries } from './item-menu.js';

export interface BreadcrumbsMenuEntry {
  readonly index: number;
  readonly props: BreadcrumbItemProps;
  /** The item's `render`, or `renderItem`. */
  readonly render: BreadcrumbItemProps['render'];
}

export interface BreadcrumbsMenuProps {
  readonly label: string;
  readonly icon: ReactNode;
  readonly disabled: boolean;
  readonly entries: readonly BreadcrumbsMenuEntry[];
  /** Fires `onItemClick`; true when it was prevented (no navigation). */
  readonly onPick: (index: number, item: BreadcrumbItemProps, source: PressSource) => boolean;
}

export default function BreadcrumbsMenu(props: BreadcrumbsMenuProps): ReactElement {
  const { label, icon, disabled, entries, onPick } = props;
  const [open, setOpen] = useState(true);
  const trigger = useRef<HTMLButtonElement | null>(null);
  // A prevented activation does not navigate; the menu closes and focus returns anyway.
  const dismiss = (): void => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };
  const link = ({ index, props: item, render }: BreadcrumbsMenuEntry): ReactElement => (
    <MenuItem
      key={index}
      id={String(index)}
      href={item.href}
      target={item.target}
      rel={item.rel}
      disabled={item.disabled}
      icon={item.icon}
      title={item.title}
      onClick={(event) => {
        // As in the list: the item's own handler runs first, for links only.
        if (item.disabled || item.href === undefined) return;
        item.onClick?.(event);
        if (event.defaultPrevented) dismiss();
      }}
      onAction={(event) => {
        if (!onPick(index, item, event.source as PressSource)) return;
        event.preventDefault();
        dismiss();
      }}
      {...(render && item.href !== undefined ? { render: (p: MenuItemRenderProps) => render(p as unknown as BreadcrumbItemRenderProps) } : {})}
    >
      {item.children}
    </MenuItem>
  );
  // An item with its own menu is a submenu: its link first, then its entries.
  const entry = (e: BreadcrumbsMenuEntry): ReactElement => {
    const item = e.props;
    if (!item.menu?.length) return link(e);
    return (
      <Submenu key={e.index} label={item.children} icon={item.icon} disabled={item.disabled} title={item.title}>
        {item.href !== undefined ? link(e) : null}
        {item.href !== undefined ? <MenuSeparator /> : null}
        {menuEntries(item.menu, item.onMenuItemClick, dismiss)}
      </Submenu>
    );
  };
  return (
    <MenuButton
      ref={trigger}
      className="salmon-breadcrumbs-ellipsis"
      variant="ghost"
      size="sm"
      iconOnly
      aria-label={label}
      iconStart={icon}
      indicator={false}
      disabled={disabled}
      open={open}
      onOpenChange={setOpen}
      // Built only while open: a closed menu creates no entries.
      menu={open ? entries.map(entry) : null}
    />
  );
}
