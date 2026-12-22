'use client';

// The boundary between the thumbnails and the lazy preview chunk.

import { lazy, Suspense, type ReactElement, type ReactNode } from 'react';
import { useHydrated } from '@salmonui/core/internal/hydrated';
import type { ImageLocaleText } from './text.js';
import type { ImagePreviewItem, ImagePreviewViewOptions } from './types.js';

/** Loads the preview chunk (the module loader caches it); called ahead on hover and focus. */
export const loadPreview = (): Promise<typeof import('./preview.js')> => import('./preview.js');
const ImagePreview = lazy(() => loadPreview().then((m) => ({ default: m.ImagePreview })));

export interface PreviewHostProps {
  readonly items: readonly ImagePreviewItem[];
  readonly current: number;
  readonly onCurrentChange?: ((current: number) => void) | undefined;
  readonly onClose: () => void;
  readonly options: ImagePreviewViewOptions;
  readonly renderCount?: ((position: number, total: number) => ReactNode) | undefined;
  readonly fallbackSrc: string | undefined;
  readonly localeText: Partial<ImageLocaleText> | undefined;
}

/** An open preview. Nothing in the server HTML: it mounts after hydration. */
export function PreviewHost(props: PreviewHostProps): ReactElement | null {
  return useHydrated() ? (
    <Suspense fallback={null}>
      <ImagePreview {...props} />
    </Suspense>
  ) : null;
}
