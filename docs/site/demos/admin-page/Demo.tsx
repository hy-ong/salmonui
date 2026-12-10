'use client';

import { Button } from '@salmonui/buttons/button';
import { DataGrid, type DataGridColumn } from '@salmonui/data-grid';
import { Container } from '@salmonui/layout/container';
import { Stack } from '@salmonui/layout/stack';
import { SidebarHeader, SidebarLayout, SidebarMain, SidebarPanel, SidebarTrigger } from '@salmonui/navigation/sidebar-layout';
import { Toolbar, ToolbarSpacer } from '@salmonui/navigation/toolbar';
import { createOrders, type Order } from '../../lib/fixtures';

const orders = createOrders(50);

const columns: DataGridColumn<Order>[] = [
  { field: 'id', header: 'Order', primaryKey: true, width: 110 },
  { field: 'customer', header: 'Customer', width: 160 },
  { field: 'country', header: 'Country', width: 120 },
  { field: 'amount', header: 'Amount', type: 'number', format: 'C2', align: 'end', width: 120 },
];

// Placeholder links target this demo's own title, which exists on both the
// docs page and the demo page, so no link dangles in the static export.
const DEMO_ANCHOR = '#demo-admin-page-title';

export default function AdminPageDemo() {
  return (
    <SidebarLayout size="11rem" height={420} style={{ border: '1px solid var(--salmon-border-default)', borderRadius: 'var(--salmon-radius-lg)' }}>
      <SidebarHeader className="salmon-app-bar">
        <Toolbar aria-label="Application">
          <SidebarTrigger />
          <strong>Acme</strong>
          <ToolbarSpacer />
          <Button variant="ghost">Sign out</Button>
        </Toolbar>
      </SidebarHeader>
      <SidebarPanel navigation aria-label="Sections">
        <ul style={{ display: 'grid', gap: 2, listStyle: 'none', margin: 0, padding: 8 }}>
          {['Overview', 'Orders', 'Customers'].map((label, index) => (
            <li key={label}>
              <a
                href={DEMO_ANCHOR}
                aria-current={index === 1 ? 'page' : undefined}
                style={{ display: 'block', padding: '6px 12px', textDecoration: 'none', color: 'var(--salmon-text-primary)' }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </SidebarPanel>
      <SidebarMain>
        <Container fill maxWidth="none">
          <Stack>
            <Stack direction="horizontal" justify="between" align="center">
              <h2 style={{ margin: 0 }}>Orders</h2>
              <Button tone="primary">New order</Button>
            </Stack>
            <Stack.Item grow>
              <DataGrid<Order> aria-label="Orders" data={orders} columns={columns} height="100%" locale="en-US" />
            </Stack.Item>
          </Stack>
        </Container>
      </SidebarMain>
    </SidebarLayout>
  );
}
