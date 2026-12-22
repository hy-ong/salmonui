import { TextField } from '@salmonui/inputs/text-field';
import { Table } from '@salmonui/layout/table';

const rows = [
  { sku: 'A-100', name: 'Keyboard', qty: '4' },
  { sku: 'A-200', name: 'Mouse', qty: '10' },
  { sku: 'B-300', name: 'Monitor', qty: '2' },
];

export default function LayoutTableDemo() {
  return (
    <Table aria-label="Order lines" striped bordered hoverable>
      <thead>
        <tr>
          <th scope="col">SKU</th>
          <th scope="col">Name</th>
          <th scope="col">Quantity</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.sku}>
            <th scope="row">{row.sku}</th>
            <td>
              <TextField aria-label={`Name of ${row.sku}`} defaultValue={row.name} fullWidth />
            </td>
            <td>
              <TextField aria-label={`Quantity of ${row.sku}`} defaultValue={row.qty} inputMode="numeric" fullWidth />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
