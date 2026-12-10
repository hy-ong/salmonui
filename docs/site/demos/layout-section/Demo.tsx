import { Section } from '@salmonui/layout/section';
import { Stack } from '@salmonui/layout/stack';

export default function LayoutSectionDemo() {
  return (
    <Stack gap={6}>
      <Section title="Payment" description="Charged when the locker closes.">
        <Stack gap={1}>
          <span>Card ending 4242</span>
          <span>NT$ 120</span>
        </Stack>
      </Section>
      <Section title="Status lights">
        <Stack direction="horizontal" gap={3}>
          <span>Door: closed</span>
          <span>Power: on</span>
        </Stack>
      </Section>
    </Stack>
  );
}
