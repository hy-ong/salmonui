'use client';

import { Button } from '@salmonui/buttons/button';
import { Form } from '@salmonui/inputs/form';
import { TextField } from '@salmonui/inputs/text-field';
import { Card } from '@salmonui/layout/card';
import { Container } from '@salmonui/layout/container';
import { Stack } from '@salmonui/layout/stack';

export default function SignInPageDemo() {
  return (
    <Container fill minHeight={420} maxWidth="28rem">
      <Stack justify="center">
        <Card padding="lg">
          <Card.Header>
            <Card.Title>Sign in</Card.Title>
          </Card.Header>
          <Card.Body>
            <Form onSubmit={(event) => event.preventDefault()}>
              <Stack>
                <TextField fullWidth name="email" label="Email" type="email" autoComplete="username" validation={{ required: true, email: true }} />
                <TextField fullWidth name="password" label="Password" type="password" autoComplete="current-password" validation={{ required: true }} />
                <Button fullWidth type="submit" tone="primary">
                  Sign in
                </Button>
              </Stack>
            </Form>
          </Card.Body>
        </Card>
      </Stack>
    </Container>
  );
}
