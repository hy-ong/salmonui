'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/overlays/tour`: Tour, a guided walk over the elements of a page.
// Render-safe: nothing renders on the server; the tour mounts after hydration.
export { Tour, TOUR_DEFAULT_LOCALE_TEXT } from './tour/Tour.js';
export type {
  TourProps,
  TourStep,
  TourButtonProps,
  TourGap,
  TourLocaleText,
  TourMask,
  TourOpenChangeEvent,
  TourOpenChangeReason,
  TourPlacement,
  TourProgress,
  TourTarget,
  TourTone,
} from './tour/Tour.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/overlays/tour', 'salmon-tour');
