// The lazy date editor of the filter dialogs: loaded
// with dynamic `import()` by overlay-slot.tsx when a menu or Excel filter
// opens on a date or date-time column.

export { DateEditor } from './editing/date-picker.js';

/** Chunking hub: keeps the static graph in one chunk. Never called. */
export { DataGrid as hub } from './DataGrid.js';
