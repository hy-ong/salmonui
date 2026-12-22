'use client';
import { useState } from 'react';
import { Button } from '@salmonui/buttons/button';
import { Card, CardBody } from '@salmonui/layout/card';
import { Masonry, type MasonryItemData } from '@salmonui/layout/masonry';
import { Stack } from '@salmonui/layout/stack';

const note = (id: number, height: number, column?: number): MasonryItemData<number> => ({ key: id, data: height, column });

export default function MasonryDemo() {
  const [items, setItems] = useState(() => [note(1, 90, 2), ...[150, 60, 110, 80, 130, 70, 100].map((height, index) => note(index + 2, height))]);
  const add = (): void => {
    setItems((current) => {
      const id = Math.max(0, ...current.map((item) => Number(item.key))) + 1;
      return [...current, note(id, 60 + ((id * 37) % 100))];
    });
  };
  return (
    <Stack gap={3}>
      <div>
        <Button onClick={add}>Add card</Button>
      </div>
      <Masonry
        columns={{ base: 1, sm: 2, lg: 3 }}
        items={items}
        renderItem={(item) => (
          <Card>
            <CardBody style={{ minBlockSize: item.data }}>
              <Stack gap={2}>
                <span>Card {item.key}</span>
                <div>
                  <Button size="sm" variant="ghost" aria-label={`Remove card ${item.key}`} onClick={() => setItems((current) => current.filter(({ key }) => key !== item.key))}>
                    Remove
                  </Button>
                </div>
              </Stack>
            </CardBody>
          </Card>
        )}
      />
    </Stack>
  );
}
