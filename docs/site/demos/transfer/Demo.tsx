'use client';

import { useState } from 'react';
import { Transfer, type TransferKey } from '@salmonui/dropdowns/transfer';

const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape', 'Kiwi'].map((label) => ({
  value: label.toLowerCase(),
  label,
}));

export default function TransferDemo() {
  const [value, setValue] = useState<readonly TransferKey[]>(['fig', 'kiwi']);
  return (
    <div>
      <Transfer data={fruits} value={value} onValueChange={(next) => setValue(next)} titles={['Fruit', 'Basket']} searchable aria-label="Basket" />
      <p>
        In the basket: <output>{value.join(', ') || 'nothing'}</output>
      </p>
    </div>
  );
}
