import { Button } from '@salmonui/buttons/button';
import { Container } from '@salmonui/layout/container';
import { PageContent, PageFooter, PageHeader, PageLayout } from '@salmonui/layout/page-layout';

export default function PageLayoutDemo() {
  return (
    <PageLayout minHeight={320} style={{ border: '1px solid var(--salmon-border-default)' }}>
      <PageHeader>
        <strong style={{ flex: 1 }}>Acme</strong>
        <Button variant="ghost">Sign in</Button>
      </PageHeader>
      <PageContent>
        <Container>Orders ship within two days.</Container>
      </PageContent>
      <PageFooter>Acme Ltd.</PageFooter>
    </PageLayout>
  );
}
