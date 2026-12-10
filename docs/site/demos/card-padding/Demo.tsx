import { Card } from '@salmonui/layout/card';

const values = [undefined, 'none', 'sm', 'md', 'lg'] as const;

export default function CardPaddingDemo() {
  return (
    <div style={{ display: 'flex', gap: 'var(--salmon-space-5)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {values.map((padding) => (
        <Card key={padding ?? 'default'} padding={padding} style={{ inlineSize: 140 }}>
          <Card.Header>
            <Card.Title>{padding ? `padding="${padding}"` : 'Default'}</Card.Title>
          </Card.Header>
          <Card.Body>Body</Card.Body>
        </Card>
      ))}
    </div>
  );
}
