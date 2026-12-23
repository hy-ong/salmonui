---
title: Config provider
description: Set the default control size, the disabled state, the direction and other non-theme defaults for a whole subtree with ConfigProvider, and mount the toast region and the dialog queue once for an application.
category: Theming and Appearance
order: 41
---

```tsx
import { ConfigProvider } from '@salmonui/core/config';

<ConfigProvider size="sm" disabled={saving}>
  <OrderForm />
</ConfigProvider>;
```

`ConfigProvider` holds the component defaults that are neither theme nor
text. Colors, density and fonts stay in
[`ThemeProvider`](/docs/data-grid/appearance); text and formats in
[`LocaleProvider`](/docs/data-grid/locale-provider).

| Prop | Type | Meaning |
| --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | Default control size |
| `disabled` | `boolean` | Default disabled state |
| `variant` | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'` | Default frame of the data entry fields |
| `renderEmpty` | `(component: string) => ReactNode` | Empty state of the data components |
| `popupContainer` | `(trigger: Element \| null) => Element \| null` | The element popups render into |
| `direction` | `'ltr' \| 'rtl'` | Text direction of the subtree |
| `spinnerIndicator` | `ReactNode` | Replaces the ring of every [Spinner](/docs/notifications/spinner) without its own `indicator` |

- A component's own prop wins: `disabled={false}` keeps one control enabled
  under a disabled provider.
- Providers nest. An inner provider changes only the entries it sets.
- It renders no element, except with `direction`: a `<div dir>` with
  `display: contents`.
- `useConfig()` returns the merged values for your own components.

## What reads it

| Setting | Components |
| --- | --- |
| `size` | Every field, Button, ToggleButton, ButtonGroup, ToggleButtonGroup, SegmentedControl, MenuButton, SplitButton, Tag, TagGroup, Tabs, Accordion, Stepper, Pager, Table, List, Descriptions, Compact.Addon, Avatar, Spinner, SkeletonAvatar, SkeletonButton, SkeletonInput, Badge, Progress and Meter, DateField, TimeField |
| `disabled` | Every field, Button, ToggleButton, ButtonGroup, ToggleButtonGroup, SegmentedControl, PeriodSelector, MenuButton, SplitButton, Tag, TagGroup, Tabs, Accordion, Pager, Toolbar, TreeView, Breadcrumbs, Splitter, Calendar, RangeCalendar, DateField, TimeField, InlineEdit, MarkdownEditor, RichTextEditor, QueryBuilder, RangeSelector, Conversation.Composer |
| `variant` | TextField, SearchField, TextArea, NumberField, MaskedField, ColorField, OtpField, Select, Combobox, AutoComplete, Cascader, TreeSelect, DatePicker, DateRangePicker, TimePicker, TimeRangePicker |
| `renderEmpty` | Select, Combobox, Cascader, TreeSelect, Listbox, Transfer, Mention, DataGrid, List, Chart (also inside StockChart and BulletChart), PieChart, FunnelChart, Conversation |
| `popupContainer` | Popover, Popconfirm, Tooltip, Tour, Dialog with `modal={false}`, MenuButton, SplitButton, ContextMenu, Select, Combobox, AutoComplete, Cascader, TreeSelect, Mention, ColorPicker, InlineEdit, the menus of Tabs, Toolbar, MarkdownEditor and DataGrid, the tooltips of Gantt and Scheduler |
| `spinnerIndicator` | Spinner |

| Order | Wins over the next |
| --- | --- |
| 1 | The component's own prop |
| 2 | Its group (`ButtonGroup`, `TagGroup`) or `Form` |
| 3 | The nearest `ConfigProvider` |

## Application shell

Mount the toast region and the dialog queue once, near the root:

```tsx
'use client';
import type { ReactNode } from 'react';
import { ConfigProvider } from '@salmonui/core/config';
import { Toaster } from '@salmonui/notifications/toast';
import { DialogProvider } from '@salmonui/overlays/dialog';
import '@salmonui/notifications/toast/styles.css';
import '@salmonui/overlays/dialog/styles.css';

export function App({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider size="md">
      <Toaster>
        <DialogProvider>{children}</DialogProvider>
      </Toaster>
    </ConfigProvider>
  );
}
```

Below it, `toast.success('Saved')` works from any client event handler, and
`useConfirm()` and `useAlert()` from any component. See
[Toast](/docs/notifications/toast) and
[Alert Dialog](/docs/layout/alert-dialog).

API reference: [`@salmonui/core/config`](/docs/reference/core/config).
