import type { SVGProps } from 'react';
import { Icon } from '@salmonui/buttons/icon';

const Arrow = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 16 16" {...props}>
    <path d="M8 1l6 7h-4v7H6V8H2z" />
  </svg>
);

export default function IconDemo() {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Icon component={Arrow} label="Up" />
      <Icon component={Arrow} size={24} rotate={90} label="Right" />
      <Icon size={24} spin label="Loading">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 8a6 6 0 1 1-6-6" />
        </svg>
      </Icon>
    </div>
  );
}
