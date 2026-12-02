// Javanese (ngoko, Latin script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Isian iki kudu diisi.',
  validationMin: 'Lebokake nilai sing padha karo utawa luwih saka {0}.',
  validationMax: 'Lebokake nilai sing padha karo utawa kurang saka {0}.',
  validationRange: 'Lebokake nilai antarane {0} lan {1}.',
  validationMinLength: 'Lebokake paling sethithik {0} karakter.',
  validationMaxLength: 'Lebokake paling akeh {0} karakter.',
  validationRangeLength: 'Lebokake nilai sing dawane antarane {0} lan {1} karakter.',
  validationNumber: 'Lebokake angka sing bener.',
  validationDigits: 'Lebokake digit wae.',
  validationEmail: 'Lebokake alamat email sing bener.',
  validationUrl: 'Lebokake URL sing bener.',
  validationDate: 'Lebokake tanggal sing bener.',
  validationDateIso: 'Lebokake tanggal sing bener (ISO).',
  validationCreditcard: 'Lebokake nomer kertu kredit sing bener.',
  validationTel: 'Lebokake nomer telpon sing bener.',
  validationPattern: 'Lebokake nilai sing bener.',
  validationValidate: 'Lebokake nilai sing bener.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ndhuwur',
  bottom: 'ngisor',
  start: 'wiwitan',
  end: 'pungkasan',
  topStart: 'ndhuwur wiwitan',
  topEnd: 'ndhuwur pungkasan',
  bottomStart: 'ngisor wiwitan',
  bottomEnd: 'ngisor pungkasan',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tutup',
  moved: (position: { readonly x: number; readonly y: number }): string => `Dipindhah menyang ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ukurane diowahi dadi ${size.width} × ${size.height}`,
  resize: 'Owahi ukuran',
  resizeEdge: (edge: string): string => `Owahi ukuran (${EDGES[edge] ?? edge})`,
});
