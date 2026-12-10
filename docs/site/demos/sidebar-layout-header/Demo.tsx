import { Toolbar } from '@salmonui/navigation/toolbar';
import { SidebarHeader, SidebarLayout, SidebarMain, SidebarPanel, SidebarTrigger } from '@salmonui/navigation/sidebar-layout';

// Placeholder links target this demo's own title, which exists on both the
// docs page and the demo page, so no link dangles in the static export.
const DEMO_ANCHOR = '#demo-sidebar-layout-header-title';

export default function SidebarLayoutHeaderDemo() {
  return (
    <SidebarLayout size="12rem" height={360} style={{ border: '1px solid var(--salmon-border-default)', borderRadius: 'var(--salmon-radius-lg)' }}>
      <SidebarHeader className="salmon-app-bar">
        <Toolbar aria-label="Application">
          <SidebarTrigger />
          <strong>Acme</strong>
        </Toolbar>
      </SidebarHeader>
      <SidebarPanel navigation aria-label="Sections">
        <ul style={{ display: 'grid', gap: 2, listStyle: 'none', margin: 0, padding: 8 }}>
          {['Overview', 'Orders', 'Customers'].map((label) => (
            <li key={label}>
              <a href={DEMO_ANCHOR} style={{ display: 'block', padding: '6px 12px', textDecoration: 'none', color: 'var(--salmon-text-primary)' }}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </SidebarPanel>
      <SidebarMain style={{ padding: 12 }}>
        <p style={{ margin: 0 }}>The header spans the panel and this area; the layout is 360px tall.</p>
      </SidebarMain>
    </SidebarLayout>
  );
}
