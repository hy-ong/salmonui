// Public types of the data-state UI and the row and cell click events: the loading
// indicator, `refresh()`, the delegated
// row and cell click events, and the engine dev-tooling switches.

import type { ReactNode } from 'react';
import type { RowId } from '@salmonui/data-grid/engine';
import type { DataGridEvent } from '@salmonui/core/internal/events';
import type { DataGridColumnInfo } from './feature-types.js';

/** What the loading indicator is shown for. */
export type DataGridLoadingPhase = 'initial' | 'refresh' | 'page';

/** Context of `renderLoading`. */
export interface DataGridLoadingContext {
  /** `initial` before the first result, `page` while a page change loads, else `refresh` (also `setLoading(true)`). */
  readonly phase: DataGridLoadingPhase;
}

/** `onRowClick` / `onRowDoubleClick`. `preventDefault()` cancels the built-in action. */
export interface DataGridRowClickEvent<Row> extends DataGridEvent {
  readonly rowId: RowId;
  readonly row: Row;
  /** Visible index of the row. */
  readonly rowIndex: number;
  /** Column key of the clicked cell, or null outside a cell. */
  readonly field: string | null;
  readonly column: DataGridColumnInfo<Row> | null;
  /** The row element. */
  readonly element: HTMLElement;
  /** The click; from the keyboard (`source: 'keyboard'`), a synthetic `click` that is never dispatched (`detail: 0`, the key's modifiers). */
  readonly nativeEvent: MouseEvent;
}

/** `onCellClick` / `onCellDoubleClick`. `preventDefault()` cancels the built-in action. */
export interface DataGridCellClickEvent<Row> extends DataGridEvent {
  readonly rowId: RowId;
  readonly row: Row;
  readonly rowIndex: number;
  readonly field: string;
  readonly column: DataGridColumnInfo<Row> | null;
  /** The cell value (`valueGetter`, else `field`). */
  readonly value: unknown;
  /** The cell element. */
  readonly element: HTMLElement;
  readonly nativeEvent: MouseEvent;
}

/** `DataGrid` props of the data-state UI, the click events, and the engine dev tooling. */
export interface DataGridDataUiProps<Row> {
  /**
   * Shows the loading indicator, with `aria-busy` on the grid, while true: for rows the
   * application loads itself (an array `data` from a fetch). A data source load in progress
   * shows it too (either one is enough). Applied from the first render, on the server as well.
   * The prop and `api.setLoading()` set the same flag: the later of a change of this prop and a
   * `setLoading()` call wins. Default false.
   */
  loading?: boolean;
  /** Built-in loading indicator. Default `spinner`. */
  loadingIndicator?: 'spinner' | 'skeleton';
  /** Replaces the content of the loading indicator (presentational: the grid announces loading itself). */
  renderLoading?: (ctx: DataGridLoadingContext) => ReactNode;
  /**
   * A data row was clicked, not on a button, link or input inside it; or Enter (Space without
   * selection) was pressed on a focused data cell (`source: 'keyboard'`). `preventDefault()` skips
   * the built-in selection and focus, or the Enter move. Data rows get `data-clickable` while bound.
   */
  onRowClick?: (event: DataGridRowClickEvent<Row>) => void;
  /** A data row was double-clicked. `preventDefault()` skips the built-in edit start. */
  onRowDoubleClick?: (event: DataGridRowClickEvent<Row>) => void;
  /** A cell of a data row was clicked; fires before `onRowClick`. */
  onCellClick?: (event: DataGridCellClickEvent<Row>) => void;
  /** A cell of a data row was double-clicked; fires before `onRowDoubleClick`. */
  onCellDoubleClick?: (event: DataGridCellClickEvent<Row>) => void;
  /** Keeps a serializable log of applied commands (`api.engine.getCommandLog()`). Initial only. Default false. */
  recordCommands?: boolean;
  /** Exposes store counters (`api.engine.getInstrumentation()`). Initial only. Default false. */
  instrument?: boolean;
}

/** `DataGridApi` methods of the data-state UI. */
export interface DataGridDataUiApi {
  /**
   * Shows the loading indicator until `setLoading(false)`. A data load in progress shows it
   * regardless. Sets the same flag as the `loading` prop: the later of this call and a change
   * of the prop wins (a re-render with an unchanged `loading` keeps this call's value).
   */
  setLoading(loading: boolean): void;
}
