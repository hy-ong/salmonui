'use client';
import { Image } from '@salmonui/layout/image';

// Inline SVG pictures (no network request); a real app passes photo URLs.
const picture = (width: number, height: number, sky: string, land: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 120 80"><rect width="120" height="80" fill="${sky}"/><circle cx="92" cy="20" r="9" fill="#fde68a"/><path d="M0 62 32 30l22 22 18-14 48 34v8H0z" fill="${land}"/></svg>`)}`;

const THUMBNAIL = picture(240, 160, '#7dd3fc', '#166534');
const LARGE = picture(1800, 1200, '#7dd3fc', '#166534');
const DUSK = picture(1200, 800, '#fda4af', '#4c1d95');
const BROKEN = 'data:image/png;base64,AAAA';

export default function ImageDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <Image src={DUSK} alt="Hills at dusk" width={240} height={160} placeholder />
      <Image src={THUMBNAIL} alt="Hills by day" width={240} height={160} preview={{ src: LARGE, maxScale: 8, backdrop: 'blur' }} />
      <Image src={BROKEN} alt="Missing picture" width={240} height={160} />
      <Image src={DUSK} alt="Hills at dusk, no preview" width={160} height={160} preview={false} />
    </div>
  );
}
