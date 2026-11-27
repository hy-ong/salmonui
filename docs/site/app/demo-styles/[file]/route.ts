import { readFileSync } from 'node:fs';
import { DEMO_STYLESHEETS, demoStylesheetFile } from '../../../lib/demo-styles';

// The package stylesheets that only some demos need (rich text, PDF viewer),
// served as `/demo-styles/<name>.css` and linked by the pages that embed
// such a demo (components/DemoFrame.tsx), so the other pages do not block
// their first paint on them. Rendered once at build time; the static export
// writes them as plain `.css` files.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams(): { file: string }[] {
  return Object.keys(DEMO_STYLESHEETS).map((name) => ({ file: `${name}.css` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const file = demoStylesheetFile((await params).file.replace(/\.css$/, ''));
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(readFileSync(file, 'utf8'), { headers: { 'content-type': 'text/css; charset=utf-8' } });
}
