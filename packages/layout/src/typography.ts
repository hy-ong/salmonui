import { expectStylesheet } from '@salmonui/core/internal/dev';
// `@salmonui/layout/typography`: Text, Title, Paragraph and Link. Server-safe: no 'use client' on this
// entry; `copyable` and `truncate` render a client component (typography/interactive.tsx).
export { Text, Title, Paragraph, Link } from './typography/Typography.js';
export type {
  TypographyTone,
  TypographyPart,
  ShimmerOptions,
  TypographyRenderProps,
  TypographyLocaleText,
  TextProps,
  TitleProps,
  ParagraphProps,
  LinkProps,
  CopyableOptions,
  CopyButtonProps,
  TruncateOptions,
} from './typography/Typography.js';

// Development: warns once when this family renders without its stylesheet. A textual
// NODE_ENV test, so production bundles drop the call even across chunks.
declare const process: { readonly env: { readonly NODE_ENV?: string } };
if (process.env.NODE_ENV !== 'production') expectStylesheet('@salmonui/layout/typography', 'salmon-typography');
