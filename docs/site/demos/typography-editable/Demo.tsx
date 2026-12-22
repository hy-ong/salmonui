'use client';

import { useState } from 'react';
import { InlineEdit } from '@salmonui/editors/inline-edit';
import { Paragraph, Title } from '@salmonui/layout/typography';
import { Stack } from '@salmonui/layout/stack';

// InlineEdit sets its own font and color; these hand the heading's and the paragraph's back to it.
const INHERIT = { font: 'inherit', color: 'inherit' };

export default function TypographyEditableDemo() {
  const [title, setTitle] = useState('Quarterly report');
  const [summary, setSummary] = useState('Ship on Friday');
  return (
    <Stack gap={3}>
      <Title level={3}>
        <InlineEdit label="Title" style={INHERIT} value={title} onSave={(event) => setTitle(event.value)} validation={{ required: true }} />
      </Title>
      <Paragraph>
        <InlineEdit label="Summary" style={INHERIT} value={summary} onSave={(event) => setSummary(event.value)} />
      </Paragraph>
    </Stack>
  );
}
