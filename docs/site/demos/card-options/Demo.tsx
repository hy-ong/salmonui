import { Button } from '@salmonui/buttons/button';
import { Card } from '@salmonui/layout/card';
import { Grid } from '@salmonui/layout/grid';

export default function CardOptionsDemo() {
  return (
    <Grid columns={2}>
      <Card title="Orders" extra="Today" actions={<Button variant="outline">Export</Button>} hoverable>
        12 open orders
      </Card>
      <Card title="Customers" loading />
      <Card>
        <Card.Header>
          <Card.Title>Reports</Card.Title>
        </Card.Header>
        <Card.Grid columns={2}>
          <Card.GridItem>Sales</Card.GridItem>
          <Card.GridItem>Stock</Card.GridItem>
          <Card.GridItem>Returns</Card.GridItem>
          <Card.GridItem>Staff</Card.GridItem>
        </Card.Grid>
      </Card>
    </Grid>
  );
}
