// pt text of the @salmonui/layout families (see ../pt.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copiar',
  copied: 'Copiado',
  expand: 'Expandir',
  collapse: 'Recolher',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Sem dados',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Redimensionar',
  collapsePane: 'Recolher',
  expandPane: 'Expandir',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'painel',
  instructions: 'Pressione Enter ou Espaço para pegar o painel. As teclas de seta movem o painel, Shift com as teclas de seta o redimensiona, Enter ou Espaço o solta e Esc cancela.',
  grabbed: '{label}: painel selecionado na linha {row}, coluna {column}.',
  moved: '{label}: painel movido para a linha {row}, coluna {column}.',
  resized: '{label}: painel redimensionado para {width} por {height}.',
  dropped: '{label}: painel solto na linha {row}, coluna {column}.',
  cancelled: '{label}: painel devolvido para a linha {row}, coluna {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Visualizar',
  close: 'Fechar',
  previous: 'Anterior',
  next: 'Próximo',
  zoomIn: 'Ampliar',
  zoomOut: 'Reduzir',
  rotateLeft: 'Girar para a esquerda',
  rotateRight: 'Girar para a direita',
  flipHorizontal: 'Inverter horizontalmente',
  flipVertical: 'Inverter verticalmente',
  reset: 'Redefinir',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Êxito',
  error: 'Erro',
  info: 'Informação',
  warning: 'Aviso',
  notFound: 'Página não encontrada',
  forbidden: 'Acesso negado',
  serverError: 'Erro do servidor',
});
