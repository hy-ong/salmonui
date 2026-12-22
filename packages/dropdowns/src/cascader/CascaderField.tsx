'use client';

// The public Cascader: the bare control (`Cascader.tsx`) inside the field
// parts (`label`, `description`, `errorMessage`, `invalid`).

import type { ComponentType, ReactNode } from 'react';
import { FieldParts } from '../dropdown/field.js';
import { Cascader as CascaderControl } from './Cascader.js';
import type { CascaderProps } from './types.js';

/**
 * Cascader: a dropdown that picks one path (or several, with `multiple`)
 * through nested data, one column per level. `label`, `description` and
 * `errorMessage` render around the trigger like on `Select`.
 */
export function Cascader<Item = unknown>(props: CascaderProps<Item>): ReactNode {
  return <FieldParts {...props} control={CascaderControl as ComponentType<CascaderProps<Item>>} />;
}
