'use client';

// The public TreeSelect: the bare control (`TreeSelect.tsx`) inside the field parts
// (`label`, `description`, `errorMessage`, `invalid`, `validation`).

import type { ComponentType, ReactNode } from 'react';
import { FieldParts } from '../dropdown/field.js';
import { TreeSelect as TreeSelectControl } from './TreeSelect.js';
import type { TreeSelectProps } from './types.js';

/**
 * A dropdown whose popup is a tree. `ref` receives the trigger
 * `<button role="combobox">`; the field parts render around it as on `Select`.
 */
export function TreeSelect<Item = unknown>(props: TreeSelectProps<Item>): ReactNode {
  return <FieldParts {...props} control={TreeSelectControl as ComponentType<TreeSelectProps<Item>>} />;
}
