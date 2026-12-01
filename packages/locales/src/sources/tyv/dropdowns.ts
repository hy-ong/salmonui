// Tuvan text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Чүве тывылбаан',
  noData: 'Шилилгелер чок',
  loading: 'Чүдүрүп турар…',
  loadError: 'Айтырыг бүтпээн',
  retry: 'Катап оралдажыр',
  selectAll: 'Шуптузун шилиир',
  deselectAll: 'Шупту шилилгени ап каар',
  clear: 'Арыглаар',
  removeValue: (label: string): string => `Ап каар: ${label}`,
  selectedCount: (count: number): string => `Шилиттинген: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Түңнел чок' : `Түңнелдер: ${count}`),
  limitReached: (max: number): string => `Шилилгениң кызыгаары чедип келген: ${max}`,
  search: 'Дилээр',
  close: 'Хаар',
  toggle: 'Шилилгелерни көргүзер',
  selectedValues: 'Шилиттинген хемчээлдер',
  create: (text: string): string => `Немээр: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Чүдүрүп турар…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Чүүлдер чок',
  noResults: 'Таарышкан чүве чок',
  loading: 'Чүдүрүп турар…',
  loadError: 'Чүүлдерни чүдүрүп шыдаваан',
  retry: 'Катап оралдажыр',
  searchLabel: 'Дилээр',
  selectAll: 'Шуптузун шилиир',
  resultCount: { zero: 'Түңнел чок', other: 'Түңнелдер: {count}' },
  selectionLimit: 'Шилилгениң кызыгаары чедип келген: {max}',
  moved: '{label}: чаа туружу {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Саналдар',
  noResults: 'Түңнел чок',
  loading: 'Чүдүрүп турар…',
  loadError: 'Саналдарны чүдүрүп шыдаваан',
});
