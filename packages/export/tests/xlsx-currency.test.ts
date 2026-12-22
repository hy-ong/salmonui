// The grid `currency` reaches the Excel number formats of `C` columns.
import assert from 'node:assert/strict';
import { it } from 'node:test';
import type { ExportFile } from '@salmonui/core/export-model';
import { createDataGridEngine } from '@salmonui/data-grid/engine';
import { createExportModule } from '@salmonui/data-grid/engine/export';
import { exportXlsx } from '@salmonui/export/xlsx';
import { unzip } from './helpers.ts';

interface Item {
  readonly id: string;
  readonly price: number;
  readonly cost: number;
}

it('C columns use the grid currency; a currency named by the column format wins', async () => {
  const engine = createDataGridEngine<Item, readonly [ReturnType<typeof createExportModule<Item>>]>({
    getRowId: (r) => r.id,
    columns: [
      { field: 'id' },
      { field: 'price', type: 'number', format: 'C2' },
      { field: 'cost', type: 'number', format: { format: 'C2', currency: 'EUR' } },
    ],
    dataSource: [{ id: 'a', price: 12, cost: 5 }],
    currency: 'TWD',
    dev: false,
    modules: [createExportModule<Item>()],
  });
  const file = (await exportXlsx(engine)) as ExportFile;
  const styles = unzip(file.data).get('xl/styles.xml') as string;
  assert.match(styles, /formatCode="\[\$TWD\] #,##0\.00"/);
  assert.match(styles, /formatCode="&quot;€&quot;#,##0\.00"/);
  assert.doesNotMatch(styles, /&quot;\$&quot;/);
});
