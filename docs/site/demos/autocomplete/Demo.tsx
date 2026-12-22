'use client';

import { useState } from 'react';
import { AutoComplete } from '@salmonui/dropdowns/auto-complete';

const CITIES = ['Amsterdam', 'Barcelona', 'Bern', 'Kraków', 'Lisbon', 'Lyon', 'Málaga', 'Montréal', 'Reykjavík', 'São Paulo', 'Turin', 'Zürich'];

export default function AutocompleteDemo() {
  const [city, setCity] = useState('');
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <AutoComplete label="City" data={CITIES} value={city} onValueChange={setCity} maxResults={5} ignoreAccents highlightMatches clearable backfill fullWidth />
      <output>{city}</output>
    </div>
  );
}
