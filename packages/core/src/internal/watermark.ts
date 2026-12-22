// The link between `@salmonui/layout/watermark` and overlays that render
// outside (or above) the watermarked element, such as the dialog core. The
// nearest Watermark provides `attach`: it draws its watermark layer on `el`,
// keeps it there while attached and returns the detach. `null` means no
// watermark (none above, or `inherit={false}`). Call it from a layout effect.

import { createContext } from 'react';

/** @internal */
export const WatermarkContext = createContext<((el: Element) => () => void) | null>(null);
