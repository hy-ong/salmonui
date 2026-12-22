import { Button } from '@salmonui/buttons/button';
import { BorderBeam, type BorderBeamStop } from '@salmonui/layout/border-beam';
import { Card } from '@salmonui/layout/card';

const GRADIENT: BorderBeamStop[] = [
  { color: 'var(--salmon-color-info)', percent: 0 },
  { color: 'var(--salmon-color-success)', percent: 50 },
  { color: 'var(--salmon-color-warning)', percent: 100 },
];

export default function BorderBeamDemo() {
  return (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
      <BorderBeam>
        <Card>
          <Card.Header>
            <Card.Title>Workspace overview</Card.Title>
          </Card.Header>
          <Card.Body>Deployment health and recent activity.</Card.Body>
          <Card.Actions>
            <Button tone="primary">Open</Button>
          </Card.Actions>
        </Card>
      </BorderBeam>
      <BorderBeam count={3} duration={9} lineWidth={2}>
        <Card>
          <Card.Header>
            <Card.Title>Three beams</Card.Title>
          </Card.Header>
          <Card.Body>Evenly spaced around the border.</Card.Body>
        </Card>
      </BorderBeam>
      <BorderBeam color={GRADIENT} size={140} lineWidth={2}>
        <Card>
          <Card.Header>
            <Card.Title>Custom gradient</Card.Title>
          </Card.Header>
          <Card.Body>Three color stops with a fading tail.</Card.Body>
        </Card>
      </BorderBeam>
    </div>
  );
}
