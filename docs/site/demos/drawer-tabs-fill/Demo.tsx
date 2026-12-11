'use client';

import { Button } from '@salmonui/buttons/button';
import { DataGrid, type DataGridColumn } from '@salmonui/data-grid';
import { Tab, TabList, TabPanel, Tabs } from '@salmonui/navigation/tabs';
import { Dialog } from '@salmonui/overlays/dialog';
import { Drawer } from '@salmonui/overlays/drawer';

interface Change {
  readonly id: number;
  readonly date: string;
  readonly field: string;
  readonly by: string;
}

const changes: Change[] = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  date: `2026-12-${String((i % 28) + 1).padStart(2, '0')}`,
  field: ['Status', 'Size', 'Location', 'Owner'][i % 4]!,
  by: `User ${(i % 5) + 1}`,
}));

const columns: DataGridColumn<Change>[] = [
  { field: 'id', header: 'No.', type: 'number', primaryKey: true, width: 72 },
  { field: 'date', header: 'Date', width: 120 },
  { field: 'field', header: 'Field', width: 120 },
  { field: 'by', header: 'By', width: 100 },
];

const details = ['Locker', 'Station', 'Size', 'Status', 'Owner', 'Opened', 'Last service', 'Firmware', 'Notes', 'Location', 'Zone', 'Door', 'Sensor', 'Lock', 'Battery'];

// The same Tabs in a Drawer and in a Dialog without a height.
function LockerTabs({ rows }: { readonly rows: readonly Change[] }) {
  return (
    <Tabs defaultValue="history">
      <TabList aria-label="Locker A-12">
        <Tab value="details">Details</Tab>
        <Tab value="history">History</Tab>
      </TabList>
      <TabPanel value="details">
        <dl style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '12px 24px', margin: 0 }}>
          {details.map((label) => (
            <div key={label} style={{ display: 'contents' }}>
              <dt>{label}</dt>
              <dd style={{ margin: 0 }}>-</dd>
            </div>
          ))}
        </dl>
      </TabPanel>
      <TabPanel value="history" fill>
        <DataGrid<Change> aria-label="Change history" data={rows} columns={columns} height="100%" paging={{ pageSize: 25 }} />
      </TabPanel>
    </Tabs>
  );
}

const few = changes.slice(0, 3);

export default function DrawerTabsFillDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Drawer trigger={<Drawer.Trigger render={(p) => <Button {...p}>Drawer</Button>} />} side="end" size={560} title="Locker A-12" closeButton>
        <Drawer.Body>
          <LockerTabs rows={changes} />
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close render={(p) => <Button {...p} variant="outline" />}>Close</Drawer.Close>
        </Drawer.Footer>
      </Drawer>
      {[
        { label: 'Dialog, 60 rows', rows: changes },
        { label: 'Dialog, 3 rows', rows: few },
      ].map(({ label, rows }) => (
        <Dialog key={label} trigger={<Dialog.Trigger render={(p) => <Button {...p} variant="outline">{label}</Button>} />} width={560} closeButton>
          <Dialog.Title>Locker A-12</Dialog.Title>
          <Dialog.Body>
            <LockerTabs rows={rows} />
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={(p) => <Button {...p} variant="outline" />}>Close</Dialog.Close>
          </Dialog.Footer>
        </Dialog>
      ))}
    </div>
  );
}
