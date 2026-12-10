import { Button } from '@salmonui/buttons/button';
import { EmptyState } from '@salmonui/layout/empty-state';

// Salmon UI ships no icons: this one is the demo's own inline SVG.
const icon = (
  <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h18v12H3zM3 8l2-4h14l2 4M9 12h6" />
  </svg>
);

export default function LayoutEmptyStateDemo() {
  return (
    <EmptyState title="No orders yet" icon={icon} action={<Button tone="primary">New order</Button>}>
      Orders you create appear here.
    </EmptyState>
  );
}
