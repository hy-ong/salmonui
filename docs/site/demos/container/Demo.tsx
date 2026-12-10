import { Card } from '@salmonui/layout/card';
import { Container } from '@salmonui/layout/container';
import { SidebarLayout, SidebarMain, SidebarPanel } from '@salmonui/navigation/sidebar-layout';

// The page grid inside the Container is plain CSS, not a component.
const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 'var(--salmon-space-5)' } as const;

export default function ContainerDemo() {
  return (
    <SidebarLayout size="12rem" style={{ blockSize: 360, border: '1px solid var(--salmon-border-default)', borderRadius: 'var(--salmon-radius-lg)' }}>
      <SidebarPanel navigation aria-label="Sections">
        <p style={{ margin: 0, padding: 'var(--salmon-space-4)', color: 'var(--salmon-text-secondary)' }}>Navigation</p>
      </SidebarPanel>
      <SidebarMain>
        <Container>
          <h2 style={{ marginBlock: '0 var(--salmon-space-5)' }}>Overview</h2>
          <div style={grid}>
            {['Orders', 'Revenue', 'Customers'].map((title) => (
              <Card key={title}>
                <Card.Header>
                  <Card.Title>{title}</Card.Title>
                </Card.Header>
                <Card.Body>Default Container: padded, its width stepped by the main area.</Card.Body>
              </Card>
            ))}
          </div>
        </Container>
        <Container maxWidth={480} style={{ background: 'var(--salmon-surface-sunken)' }}>
          maxWidth=&#123;480&#125;: one fixed cap instead of the steps, centered once the main area is wider than 480px.
        </Container>
      </SidebarMain>
    </SidebarLayout>
  );
}
