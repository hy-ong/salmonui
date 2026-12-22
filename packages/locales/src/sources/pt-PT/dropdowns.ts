// European Portuguese text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Nenhum resultado encontrado',
  noData: 'Sem opções',
  loading: 'A carregar…',
  loadError: 'O pedido falhou',
  retry: 'Tentar novamente',
  selectAll: 'Selecionar tudo',
  deselectAll: 'Desmarcar tudo',
  clear: 'Limpar',
  removeValue: (label: string): string => `Remover ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    plural === 'one' ? `${count} item selecionado` : `${count} ${plural === 'many' ? 'de ' : ''}itens selecionados`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string =>
    count === 0 ? 'Sem resultados' : `${count} ${plural === 'one' ? 'resultado' : plural === 'many' ? 'de resultados' : 'resultados'}`,
  limitReached: (max: number): string => `Limite de seleção atingido (${max})`,
  search: 'Pesquisar',
  close: 'Fechar',
  toggle: 'Mostrar opções',
  selectedValues: 'Valores selecionados',
  create: (text: string): string => `Adicionar «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'A carregar…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Sem itens',
  noResults: 'Nenhuma correspondência encontrada',
  loading: 'A carregar…',
  loadError: 'Não foi possível carregar os itens',
  retry: 'Tentar novamente',
  searchLabel: 'Pesquisar',
  selectAll: 'Selecionar tudo',
  resultCount: { zero: 'Sem resultados', one: '1 resultado', many: '{count} de resultados', other: '{count} resultados' },
  selectionLimit: 'Limite de seleção atingido ({max})',
  moved: 'Novo lugar de {label}: posição {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugestões',
  noResults: 'Sem resultados',
  loading: 'A carregar…',
  loadError: 'Não foi possível carregar as sugestões',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponíveis',
  targetList: 'Selecionados',
  moveToTarget: 'Mover para os selecionados',
  moveToSource: 'Mover para os disponíveis',
  remove: 'Remover {label}',
  selectAll: 'Selecionar tudo',
  searchLabel: 'Pesquisar',
  noData: 'Sem itens',
  noResults: 'Nenhuma correspondência encontrada',
  previousPage: 'Página anterior',
  nextPage: 'Página seguinte',
});
