// Page surface browser page (tests/browser/page-surface.spec.ts): the
// documented sign-in page with no application CSS, so the page background and
// text color come from Salmon UI alone. The theme tints the neutrals, so its
// page surface differs from the default theme's on :root.
//
//   ?scheme=light|dark|auto   the theme's colorScheme (default auto)
//   ?nested=light|dark        also a nested ThemeProvider region in that scheme
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@salmonui/core/styles.css';
import '@salmonui/buttons/button/styles.css';
import '@salmonui/inputs/text-field/styles.css';
import '@salmonui/layout/card/styles.css';
import '@salmonui/layout/container/styles.css';
import '@salmonui/layout/stack/styles.css';
import { Button } from '@salmonui/buttons/button';
import { ThemeStyle } from '@salmonui/core/server';
import { ThemeProvider, type SalmonColorScheme, type SalmonThemeInput } from '@salmonui/core/theme';
import { TextField } from '@salmonui/inputs/text-field';
import { Card } from '@salmonui/layout/card';
import { Container } from '@salmonui/layout/container';
import { Stack } from '@salmonui/layout/stack';

const params = new URLSearchParams(window.location.search);
const scheme = (params.get('scheme') ?? 'auto') as SalmonColorScheme;
const nested = params.get('nested') as SalmonColorScheme | null;
const theme: SalmonThemeInput = { colors: { primary: '#0e4d5c' }, neutral: { chroma: 0.032 }, colorScheme: scheme };

function SignIn() {
  return (
    <Container fill minHeight="100dvh" maxWidth="28rem">
      <Stack justify="center">
        <Card padding="lg">
          <Card.Header>
            <Card.Title>Sign in</Card.Title>
          </Card.Header>
          <Card.Body>
            <Stack>
              <TextField fullWidth name="email" label="Email" type="email" />
              <Button fullWidth tone="primary">
                Sign in
              </Button>
              {nested ? (
                <ThemeProvider theme={{ ...theme, colorScheme: nested }}>
                  <p data-nested-region>Nested region</p>
                </ThemeProvider>
              ) : null}
            </Stack>
          </Card.Body>
        </Card>
      </Stack>
    </Container>
  );
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <ThemeStyle theme={theme} />
    <ThemeProvider theme={theme}>
      <SignIn />
    </ThemeProvider>
  </StrictMode>,
);
