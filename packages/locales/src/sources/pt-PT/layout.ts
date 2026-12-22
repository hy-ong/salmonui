// European Portuguese text of the @salmonui/layout families.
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
  instructions:
    'Prima Enter ou Espaço para pegar no painel. Use as teclas de seta para o mover, Shift com as teclas de seta para o redimensionar, Enter ou Espaço para o largar e Escape para cancelar.',
  grabbed: 'Painel levantado: {label}, linha {row}, coluna {column}.',
  moved: 'Painel movido: {label}, linha {row}, coluna {column}.',
  resized: 'Painel redimensionado: {label}, {width} por {height}.',
  dropped: 'Painel largado: {label}, linha {row}, coluna {column}.',
  cancelled: 'Painel devolvido à posição inicial: {label}, linha {row}, coluna {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Pré-visualizar',
  close: 'Fechar',
  previous: 'Anterior',
  next: 'Seguinte',
  zoomIn: 'Ampliar',
  zoomOut: 'Reduzir',
  rotateLeft: 'Rodar para a esquerda',
  rotateRight: 'Rodar para a direita',
  flipHorizontal: 'Inverter na horizontal',
  flipVertical: 'Inverter na vertical',
  reset: 'Repor',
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
