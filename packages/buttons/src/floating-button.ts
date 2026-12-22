'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';

// `@salmonui/buttons/floating-button`: a group of floating buttons and the
// back-to-top button. A single floating button is `<Button floating>`.
export { FloatingButtonGroup } from './floating-button/FloatingButtonGroup.js';
export type { FloatingButtonGroupDirection, FloatingButtonGroupOpenChangeEvent, FloatingButtonGroupProps } from './floating-button/FloatingButtonGroup.js';
export { BackToTop } from './floating-button/BackToTop.js';
export type { BackToTopLocaleText, BackToTopProps } from './floating-button/BackToTop.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/buttons/floating-button', 'salmon-floating-button-group');
