// pt text of the @salmonui/dropdowns families (see ../pt.ts).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'Nenhum resultado encontrado',
  noData: 'Nenhuma opção',
  loading: 'Carregando…',
  loadError: 'Falha na solicitação',
  retry: 'Tentar novamente',
  selectAll: 'Selecionar tudo',
  deselectAll: 'Desmarcar tudo',
  clear: 'Limpar',
  removeValue: (label: string): string => `Remover ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} item selecionado` : `${count} ${plural === 'many' ? 'de ' : ''}itens selecionados`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Nenhum resultado' : plural === 'one' ? `${count} resultado` : `${count} ${plural === 'many' ? 'de ' : ''}resultados`),
  limitReached: (max: number): string => `Limite de seleção atingido: ${max}`,
  search: 'Pesquisar',
  close: 'Fechar',
  toggle: 'Mostrar opções',
  selectedValues: 'Valores selecionados',
  create: (text: string): string => `Adicionar "${text}"`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Carregando…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nenhum item',
  noResults: 'Nenhuma correspondência encontrada',
  loading: 'Carregando…',
  loadError: 'Não foi possível carregar os itens',
  retry: 'Tentar novamente',
  searchLabel: 'Pesquisar',
  selectAll: 'Selecionar tudo',
  resultCount: /* @__PURE__ */ Object.freeze({ zero: 'Nenhum resultado', one: '{count} resultado', many: '{count} de resultados', other: '{count} resultados' }),
  selectionLimit: 'Limite de seleção atingido: {max}',
  moved: '{label}: nova posição {position} de {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Sugestões',
  noResults: 'Nenhum resultado',
  loading: 'Carregando…',
  loadError: 'Não foi possível carregar as sugestões',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Disponíveis',
  targetList: 'Selecionados',
  moveToTarget: 'Mover para selecionados',
  moveToSource: 'Mover para disponíveis',
  remove: 'Remover {label}',
  selectAll: 'Selecionar tudo',
  searchLabel: 'Pesquisar',
  noData: 'Nenhum item',
  noResults: 'Nenhuma correspondência encontrada',
  previousPage: 'Página anterior',
  nextPage: 'Próxima página',
});
