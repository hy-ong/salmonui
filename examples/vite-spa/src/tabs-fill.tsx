// TabPanel fill browser page (tests/browser/tabs-fill.spec.ts): Tabs whose
// "history" panel holds a paged Data Grid and whose "basic" panel is taller
// than the space, inside a Drawer, a Dialog, a Container fill Stack.Item grow
// or a Card.
//
//   ?in=drawer|dialog|stack|card   the parent (default drawer)
//   ?rows=<n>                      grid rows (default 2), 25 a page
//   ?auto                          the grid at height="auto" without fill (before TabPanel fill)
//   ?tab=history|basic             the initial tab (default history)
//   ?placement=top|bottom|start|end
//   ?dialogHeight=<css>|none       Dialog height (default 80dvh; none: no height, the content height)
//   ?dialogPlacement=center|top    Dialog placement (default center)
//   ?fixed                         Tabs block-size: 100% on every tab (a set height)
//   ?bare                          the grid at height="100%" without Tabs
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@salmonui/core/styles.css';
import '@salmonui/overlays/dialog/styles.css';
import '@salmonui/overlays/drawer/styles.css';
import '@salmonui/navigation/tabs/styles.css';
import '@salmonui/layout/container/styles.css';
import '@salmonui/layout/stack/styles.css';
import '@salmonui/layout/card/styles.css';
import '@salmonui/data-grid/styles.css';
import { Dialog } from '@salmonui/overlays/dialog';
import { Drawer } from '@salmonui/overlays/drawer';
import { Tab, TabList, TabPanel, Tabs, type TabsPlacement } from '@salmonui/navigation/tabs';
import { Container } from '@salmonui/layout/container';
import { Stack } from '@salmonui/layout/stack';
import { Card } from '@salmonui/layout/card';
import { DataGrid, type DataGridColumn } from '@salmonui/data-grid';

interface Change {
  readonly id: number;
  readonly at: string;
  readonly field: string;
  readonly by: string;
}

const params = new URLSearchParams(location.search);
const where = params.get('in') ?? 'drawer';
const auto = params.has('auto');
const rows: Change[] = Array.from({ length: Number(params.get('rows') ?? 2) }, (_, i) => ({ id: i + 1, at: `2026-12-${String((i % 28) + 1).padStart(2, '0')}`, field: `Field ${i + 1}`, by: `User ${(i % 5) + 1}` }));
const columns: DataGridColumn<Change>[] = [
  { field: 'id', header: 'No.', type: 'number', primaryKey: true, width: 80 },
  { field: 'at', header: 'Date', width: 140 },
  { field: 'field', header: 'Field', width: 160 },
  { field: 'by', header: 'By', width: 120 },
];
const paging = { pageSize: 25 };

function Content() {
  if (params.has('bare')) return <DataGrid<Change> aria-label="History" data={rows} columns={columns} height="100%" paging={paging} />;
  return (
    <Tabs data-test="tabs" {...(params.has('fixed') ? { style: { blockSize: '100%' } } : {})} defaultValue={params.get('tab') ?? 'history'} placement={(params.get('placement') ?? 'top') as TabsPlacement}>
      <TabList aria-label="Locker">
        <Tab value="basic">Basic</Tab>
        <Tab value="history">History</Tab>
      </TabList>
      <TabPanel value="basic">
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i} className="line" style={{ margin: 0, padding: '8px 0' }}>
            Detail line {i + 1}
          </p>
        ))}
      </TabPanel>
      <TabPanel value="history" fill={!auto}>
        <DataGrid<Change> aria-label="History" data={rows} columns={columns} height={auto ? 'auto' : '100%'} paging={paging} />
      </TabPanel>
    </Tabs>
  );
}

function Page() {
  if (where === 'dialog')
    return (
      <Dialog defaultOpen data-test="parent" width={720} placement={params.get('dialogPlacement') === 'top' ? 'top' : 'center'} {...(auto || params.get('dialogHeight') === 'none' ? {} : { height: params.get('dialogHeight') ?? '80dvh' })} dismissible={false}>
        <Dialog.Title>Locker</Dialog.Title>
        <Dialog.Body>
          <Content />
        </Dialog.Body>
        <Dialog.Footer>
          <button type="button">Close</button>
        </Dialog.Footer>
      </Dialog>
    );
  if (where === 'stack')
    return (
      <div style={{ blockSize: '100dvh' }}>
        <Container fill maxWidth="none" data-test="parent">
          <Stack>
            <h1 style={{ margin: 0 }}>Locker</h1>
            <Stack.Item grow>
              <Content />
            </Stack.Item>
          </Stack>
        </Container>
      </div>
    );
  if (where === 'card')
    return (
      <div style={{ blockSize: '100dvh', padding: 16, boxSizing: 'border-box' }}>
        <Card data-test="parent" style={{ blockSize: '100%' }}>
          <Card.Body>
            <Content />
          </Card.Body>
        </Card>
      </div>
    );
  return (
    <Drawer defaultOpen data-test="parent" side="end" size={720} title="Locker" dismissible={false}>
      <Drawer.Body>
        <Content />
      </Drawer.Body>
      <Drawer.Footer>
        <button type="button">Close</button>
      </Drawer.Footer>
    </Drawer>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
