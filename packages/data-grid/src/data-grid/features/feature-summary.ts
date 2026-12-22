// `summary` render feature: the free-form sticky summary rows. Imported only
// by the registries and the public features entry.

import { DataGrid } from '../DataGrid.js';
import { DataGridSummaryRows, summaryCounts } from '../summary-rows.js';
import type { DataGridFeature } from './types.js';

export const summary: DataGridFeature = Object.freeze({
  name: 'summary',
  hub: () => DataGrid,
  parts: Object.freeze({ SummaryRows: DataGridSummaryRows }),
  selectors: Object.freeze({ summaryCounts }),
} satisfies DataGridFeature);
