// N'Ko (Manding) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The edges of a resizable dialog; N'Ko is right to left, so start is the right edge and end the left one.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ߛߊ߲ߝߍ ߘߊ߲',
  bottom: 'ߘߜߎߡߊ ߘߊ߲',
  start: 'ߞߌߣߌ߲ߓߟߏ ߘߊ߲',
  end: 'ߣߎߡߊ߲ߓߟߏ ߘߊ߲',
  topStart: 'ߛߊ߲ߝߍ ߞߌߣߌ߲ߓߟߏ ߝߊ߲',
  topEnd: 'ߛߊ߲ߝߍ ߣߎߡߊ߲ߓߟߏ ߝߊ߲',
  bottomStart: 'ߘߜߎߡߊ ߞߌߣߌ߲ߓߟߏ ߝߊ߲',
  bottomEnd: 'ߘߜߎߡߊ ߣߎߡߊ߲ߓߟߏ ߝߊ߲',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ߣߌ߲ ߦߙߐ ߞߊ ߞߊ߲ ߞߊ ߝߊ.',
  validationMin: 'ߤߊߞߍ ߡߊ߲ ߞߊ߲ ߞߊ ߘߜߐ ߣߌ {0} ߦߋ.',
  validationMax: 'ߤߊߞߍ ߡߊ߲ ߞߊ߲ ߞߊ ߓߏ߲ ߣߌ {0} ߦߋ.',
  validationRange: 'ߤߊߞߍ ߞߊ ߞߊ߲ ߞߊ ߞߍ {0} ߣߌ {1} ߗߍ.',
  validationMinLength: 'ߛߍߓߍ߲ߘߋ߲ ߤߊߞߍ ߡߊ߲ ߞߊ߲ ߞߊ ߘߜߐ ߣߌ {0} ߦߋ.',
  validationMaxLength: 'ߛߍߓߍ߲ߘߋ߲ ߤߊߞߍ ߡߊ߲ ߞߊ߲ ߞߊ ߕߡߍ {0} ߞߊ߲.',
  validationRangeLength: 'ߛߍߓߍ߲ߘߋ߲ ߤߊߞߍ ߞߊ ߞߊ߲ ߞߊ ߞߍ {0} ߣߌ {1} ߗߍ.',
  validationNumber: 'ߖߊߕߋ ߢߎߡߊ߲ ߛߍߓߍ߲.',
  validationDigits: 'ߖߊߕߋߘߋ߲ ߘߐߙߐ߲ ߛߍߓߍ߲.',
  validationEmail: 'ߌߡߍߟߌ ߢߎߡߊ߲ ߛߍߓߍ߲.',
  validationUrl: 'URL ߢߎߡߊ߲ ߛߍߓߍ߲.',
  validationDate: 'ߟߏ߲ ߢߎߡߊ߲ ߛߍߓߍ߲.',
  validationDateIso: 'ߟߏ߲ ߢߎߡߊ߲ ߛߍߓߍ߲ (ISO).',
  validationCreditcard: 'ߖߙߎ ߞߊߙߕߌ ߣߌߡߙߐ ߢߎߡߊ߲ ߛߍߓߍ߲.',
  validationTel: 'ߕߟߋߝߐߣߌ ߣߌߡߙߐ ߢߎߡߊ߲ ߛߍߓߍ߲.',
  validationPattern: 'ߤߊߞߍ ߓߍ߲ߣߋ߲ ߛߍߓߍ߲.',
  validationValidate: 'ߤߊߞߍ ߓߍ߲ߣߋ߲ ߛߍߓߍ߲.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ߘߊߕߜߎ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ߦߙߐ ߞߎߙߊ: ${position.x}߸ ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ߓߏ߲ߦߊ ߞߎߙߊ: ${size.width} × ${size.height}`,
  resize: 'ߓߏ߲ߦߊ ߦߟߍߡߊ',
  resizeEdge: (edge: string): string => `ߓߏ߲ߦߊ ߦߟߍߡߊ (${EDGES[edge] ?? edge})`,
});
