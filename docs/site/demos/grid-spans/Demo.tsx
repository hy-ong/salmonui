import { Card } from '@salmonui/layout/card';
import { Grid } from '@salmonui/layout/grid';

export default function GridSpansDemo() {
  return (
    <Grid columns={24}>
      <Grid.Item span={{ base: 24, md: 16 }}>
        <Card>
          <Card.Body>16 of 24</Card.Body>
        </Card>
      </Grid.Item>
      <Grid.Item span={{ base: 24, md: 8 }}>
        <Card>
          <Card.Body>8 of 24</Card.Body>
        </Card>
      </Grid.Item>
      <Grid.Item span={12} offset={6}>
        <Card>
          <Card.Body>12 of 24, offset 6</Card.Body>
        </Card>
      </Grid.Item>
    </Grid>
  );
}
