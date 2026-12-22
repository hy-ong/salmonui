'use client';

import { Paragraph, Text, Title } from '@salmonui/layout/typography';
import { Stack } from '@salmonui/layout/stack';
import { Tooltip } from '@salmonui/overlays/tooltip';

const LONG =
  'The quarterly report covers revenue, support volume, delivery times and the hiring plan for every region, with the open risks listed at the end of each section and the owners who follow them up.';

export default function TypographyTruncateDemo() {
  return (
    <Stack gap={4} style={{ maxWidth: 360 }}>
      <Title level={4} truncate={{ tooltip: true }}>
        Quarterly report for the northern and southern regions
      </Title>
      <Paragraph truncate={{ lines: 2, expandable: 'collapsible' }}>{LONG}</Paragraph>
      <Paragraph truncate={{ suffix: ' (final).pdf' }} copyable>
        quarterly-report-northern-and-southern-regions
      </Paragraph>
      <Text truncate={{ renderTooltip: (content, { truncated, text }) => (
        <Tooltip content={text} disabled={!truncated}>
          {content}
        </Tooltip>
      ) }}
      >
        {LONG}
      </Text>
    </Stack>
  );
}
