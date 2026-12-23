import { Link, Paragraph, Text, Title } from '@salmonui/layout/typography';
import { Stack } from '@salmonui/layout/stack';

export default function TypographyDemo() {
  return (
    <Stack gap={3}>
      <Title level={2}>Release notes</Title>
      <Paragraph>
        Press <Text keyboard>Ctrl</Text> <Text keyboard>K</Text> to search, or read the <Link href="#demo-typography-title">changelog</Link>.
      </Paragraph>
      <Stack direction="horizontal" gap={4} wrap>
        <Text strong>Strong</Text>
        <Text italic>Italic</Text>
        <Text underline>Underline</Text>
        <Text strikethrough>Removed</Text>
        <Text code>npm install</Text>
        <Text mark>Marked</Text>
      </Stack>
      <Stack direction="horizontal" gap={4} wrap>
        <Text tone="secondary">Secondary</Text>
        <Text tone="primary">Primary</Text>
        <Text tone="success">Success</Text>
        <Text tone="warning">Warning</Text>
        <Text tone="danger">Danger</Text>
        <Text disabled>Disabled</Text>
        <Link href="#demo-typography-title" disabled>
          Disabled link
        </Link>
      </Stack>
      <Paragraph copyable>Order 2041-7781 has shipped.</Paragraph>
    </Stack>
  );
}
