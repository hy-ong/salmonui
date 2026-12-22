'use client';
import { Button } from '@salmonui/buttons/button';
import { Image, ImagePreviewGroup } from '@salmonui/layout/image';

// Inline SVG pictures (no network request); a real app passes photo URLs.
const picture = (sky: string, land: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 120 80"><rect width="120" height="80" fill="${sky}"/><circle cx="92" cy="20" r="9" fill="#fde68a"/><path d="M0 62 32 30l22 22 18-14 48 34v8H0z" fill="${land}"/></svg>`)}`;

const PICTURES = [
  { src: picture('#7dd3fc', '#166534'), alt: 'Hills by day' },
  { src: picture('#fda4af', '#4c1d95'), alt: 'Hills at dusk' },
  { src: picture('#1e293b', '#0f766e'), alt: 'Hills by night' },
];
const COVER = PICTURES[0]!;

export default function ImagePreviewGroupDemo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <ImagePreviewGroup>
          {PICTURES.map((item) => (
            <Image key={item.alt} {...item} width={160} height={110} />
          ))}
        </ImagePreviewGroup>
      </div>
      <ImagePreviewGroup
        items={PICTURES}
        preview={{
          renderCount: (position, total) => `${PICTURES[position - 1]?.alt} (${position} of ${total})`,
          renderToolbar: (toolbar, { image }) => (
            <>
              {toolbar}
              <Button size="sm" onClick={() => void navigator.clipboard.writeText(image.src)}>
                Copy link
              </Button>
            </>
          ),
        }}
      >
        <Image {...COVER} width={240} height={160} preview={{ cover: 'Album (3)' }} />
      </ImagePreviewGroup>
    </div>
  );
}
