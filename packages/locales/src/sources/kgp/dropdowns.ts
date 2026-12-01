// Kaingang text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Resultado tũ',
  noData: 'Opção tũ',
  loading: 'Kãtĩ nĩ…',
  loadError: 'Pedido há tũ',
  retry: 'Vãsãn',
  selectAll: 'Kar escolher',
  deselectAll: 'Kar escolher tũ',
  clear: 'Limpar',
  removeValue: (label: string): string => `Tirar: ${label}`,
  selectedCount: (count: number): string => `Escolher ja: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Resultado tũ' : `Resultado ${count}`),
  limitReached: (max: number): string => `Escolher kri tũ: ${max}`,
  search: 'Procurar',
  close: 'Fechar',
  toggle: 'Opção ag ve',
  selectedValues: 'Valor escolher ja ag',
  create: (text: string): string => `Adicionar: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Kãtĩ nĩ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nén tũ',
  noResults: 'Nén tũ',
  loading: 'Kãtĩ nĩ…',
  loadError: 'Nén ag kãtĩ tũ',
  retry: 'Vãsãn',
  searchLabel: 'Procurar',
  selectAll: 'Kar escolher',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Resultado tũ', other: 'Resultado {count}' }),
  selectionLimit: 'Escolher kri tũ: {max}',
  moved: '{label}: ẽmã {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Opção ag',
  noResults: 'Resultado tũ',
  loading: 'Kãtĩ nĩ…',
  loadError: 'Opção ag kãtĩ tũ',
});
