import { Button } from '@salmonui/buttons/button';
import { Descriptions, type DescriptionsItem } from '@salmonui/layout/descriptions';

const ORDER: DescriptionsItem[] = [
  { key: 'number', label: 'Order number', children: 'SO-10482' },
  { key: 'customer', label: 'Customer', children: 'Northwind Traders' },
  { key: 'status', label: 'Status', children: 'Shipped' },
  { key: 'date', label: 'Order date', children: '2026-03-14' },
  { key: 'payment', label: 'Payment', children: 'Bank transfer' },
  { key: 'total', label: 'Total', children: 'USD 1,284.00' },
];

const DELIVERY: DescriptionsItem[] = [
  { key: 'recipient', label: 'Recipient', children: 'Joyce Lin' },
  { key: 'phone', label: 'Phone', children: '+1 555 0142' },
  { key: 'carrier', label: 'Carrier', children: 'Ground freight' },
  { key: 'address', label: 'Address', children: '48 Harbor Road, Suite 300, Portland, OR 97201', span: { sm: 2 } },
  { key: 'tracking', label: 'Tracking', children: 'TRK-99120457' },
  { key: 'note', label: 'Note', children: 'Deliver to the loading dock on weekdays.', span: 'filled' },
];

export default function DescriptionsDemo() {
  return (
    <div style={{ display: 'grid', gap: 32 }}>
      <Descriptions id="demo-order" title="Order" extra={<Button>Edit order</Button>} items={ORDER} />
      <Descriptions title="Delivery" bordered items={DELIVERY} />
      <Descriptions title="Summary" layout="vertical" columns={{ base: 2, md: 4 }} items={ORDER.slice(0, 4)} />
      <Descriptions title="Compact" size="sm" bordered columns={{ base: 1, md: 2 }} items={ORDER.slice(0, 4)} />
    </div>
  );
}
