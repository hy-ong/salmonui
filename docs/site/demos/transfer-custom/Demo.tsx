'use client';

import { Transfer, type TransferListRenderProps } from '@salmonui/dropdowns/transfer';

interface Person {
  value: string;
  label: string;
  team: string;
}

const people: Person[] = [
  { value: 'ada', label: 'Ada', team: 'Platform' },
  { value: 'bo', label: 'Bo', team: 'Design' },
  { value: 'cleo', label: 'Cleo', team: 'Platform' },
  { value: 'dan', label: 'Dan', team: 'Support' },
  { value: 'eve', label: 'Eve', team: 'Design' },
  { value: 'finn', label: 'Finn', team: 'Support' },
  { value: 'gus', label: 'Gus', team: 'Platform' },
];

const cell = { padding: 'var(--salmon-space-3) var(--salmon-space-4)', textAlign: 'start' } as const;

function PeopleTable({ items, selectedValues, disabled, onItemSelect, labelId }: TransferListRenderProps<Person>) {
  return (
    <table aria-labelledby={labelId} style={{ inlineSize: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={cell}>Name</th>
          <th style={cell}>Team</th>
        </tr>
      </thead>
      <tbody>
        {items.map((person) => (
          <tr key={person.value}>
            <td style={cell}>
              <label style={{ display: 'flex', gap: 'var(--salmon-space-3)' }}>
                <input
                  type="checkbox"
                  checked={selectedValues.includes(person.value)}
                  disabled={disabled}
                  onChange={(event) => onItemSelect(person.value, event.target.checked)}
                />
                {person.label}
              </label>
            </td>
            <td style={cell}>{person.team}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function TransferCustomDemo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <Transfer data={people} oneWay pageSize={4} maxVisibleItems={4} titles={['People', 'Invited']} aria-label="Invitations" />
      <Transfer
        data={people}
        oneWay
        fullWidth
        titles={['People', 'Reviewers']}
        aria-label="Reviewers"
        renderList={(props) => (props.side === 'source' ? <PeopleTable {...props} /> : undefined)}
      />
    </div>
  );
}
