// English text of the @salmonui/core families: the built-in text of the
// components, kept equal to it by `npm run locales:english`.

export const validation = /* @__PURE__ */ Object.freeze({
  validationRequired: 'This field is required.',
  validationMin: 'Please enter a value greater than or equal to {0}.',
  validationMax: 'Please enter a value less than or equal to {0}.',
  validationRange: 'Please enter a value between {0} and {1}.',
  validationMinLength: { other: 'Please enter at least {0} characters.' },
  validationMaxLength: { other: 'Please enter no more than {0} characters.' },
  validationRangeLength: { other: 'Please enter a value between {0} and {1} characters long.' },
  validationNumber: 'Please enter a valid number.',
  validationDigits: 'Please enter only digits.',
  validationEmail: 'Please enter a valid email address.',
  validationUrl: 'Please enter a valid URL.',
  validationDate: 'Please enter a valid date.',
  validationDateIso: 'Please enter a valid date (ISO).',
  validationCreditcard: 'Please enter a valid credit card number.',
  validationTel: 'Please enter a valid phone number.',
  validationPattern: 'Please enter a correct value.',
  validationValidate: 'Please enter a correct value.',
});

export const dialog = /* @__PURE__ */ Object.freeze({
  close: 'Close',
  moved: (position: { readonly x: number; readonly y: number }): string => `Moved to ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Resized to ${size.width} by ${size.height}`,
  resize: 'Resize',
  resizeEdge: (edge: string): string => `Resize (${edge.replace(/[A-Z]/, (c) => ` ${c.toLowerCase()}`)})`,
});
