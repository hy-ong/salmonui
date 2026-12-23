'use client';
import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/watermark`: Watermark. The server render is the container and its children; the
// watermark is drawn after hydration.
export { Watermark } from './watermark/Watermark.js';
export type { WatermarkPart, WatermarkProps } from './watermark/Watermark.js';
export type { WatermarkFont, WatermarkText } from './watermark/geometry.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/watermark', 'salmon-watermark');
