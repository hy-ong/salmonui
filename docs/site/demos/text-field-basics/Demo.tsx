'use client';

import { useState } from 'react';
import { SearchField, TextArea, TextField } from '@salmonui/inputs/text-field';

// A controlled clearable search field, adornments, addons, variants, a count, sizes and an auto-growing textarea.
export default function TextFieldBasicsDemo() {
  const [query, setQuery] = useState('salmon');
  const [searched, setSearched] = useState('');
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
      <SearchField label="Search" clearable value={query} onValueChange={setQuery} onSearch={setSearched} description="Escape clears the field" />
      <output>
        Value: {JSON.stringify(query)}, searched: {JSON.stringify(searched)}
      </output>
      <TextField label="Price" startAdornment="$" endAdornment="USD" inputMode="decimal" />
      <TextField label="Site" startAddon="https://" endAddon=".com" defaultValue="salmon" />
      <TextField label="Title" variant="filled" showCount maxLength={40} />
      <TextField label="Code" variant="underlined" warning description="Used once before" defaultValue="A-100" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, alignItems: 'end' }}>
        <TextField label="Small" size="sm" placeholder="sm" style={{ minInlineSize: 0 }} />
        <TextField label="Medium" placeholder="md" style={{ minInlineSize: 0 }} />
        <TextField label="Large" size="lg" placeholder="lg" style={{ minInlineSize: 0 }} />
      </div>
      <TextArea label="Notes" rows={2} autoResize resize="vertical" placeholder="Grows while you type" />
    </div>
  );
}
