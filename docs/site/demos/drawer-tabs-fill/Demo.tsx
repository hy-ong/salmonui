'use client';

import { Button } from '@salmonui/buttons/button';
import { DataGrid, type DataGridColumn } from '@salmonui/data-grid';
import { Tab, TabList, TabPanel, Tabs } from '@salmonui/navigation/tabs';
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

export default function DrawerTabsFillDemo() {
  return (
    <Drawer trigger={<Drawer.Trigger render={(p) => <Button {...p}>Locker A-12</Button>} />} side="end" size={560} title="Locker A-12" closeButton>
      <Drawer.Body>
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
            <DataGrid<Change> aria-label="Change history" data={changes} columns={columns} height="100%" paging={{ pageSize: 25 }} />
          </TabPanel>
        </Tabs>
      </Drawer.Body>
      <Drawer.Footer>
        <Drawer.Close render={(p) => <Button {...p} variant="outline" />}>Close</Drawer.Close>
      </Drawer.Footer>
    </Drawer>
  );
}
