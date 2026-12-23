'use client';

// The public Listbox: the bare control (`Listbox.tsx`) inside the field parts
// (`label`, `description`, `errorMessage`, `invalid`, `validation`).

import type { ComponentType, ReactNode } from 'react';
import { FieldParts } from '../dropdown/field.js';
import { Listbox as ListboxControl } from './Listbox.js';
import type { ListboxLayoutProps, ListboxProps } from './types.js';

/**
 * A persistent list of options (WAI-ARIA APG listbox) with single or
 * multiple selection. `ref` receives the `role="listbox"` element; the field
 * parts render around the list as on `Select`.
 */
export function Listbox<T>(props: ListboxProps<T>): ReactNode {
  // A list fills its container, so the field around it does too.
  return <FieldParts<ListboxProps<T> & ListboxLayoutProps> fullWidth {...props} framed={false} control={ListboxControl as ComponentType<ListboxProps<T> & ListboxLayoutProps>} />;
}
