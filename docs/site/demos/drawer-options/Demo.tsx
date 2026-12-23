'use client';
import { Button } from '@salmonui/buttons/button';
import { Drawer } from '@salmonui/overlays/drawer';

export default function DrawerOptionsDemo() {
  return (
    <Drawer
      trigger={<Drawer.Trigger render={(p) => <Button {...p}>Order 1042</Button>} />}
      title="Order 1042"
      extra={<Button variant="outline">Print</Button>}
      size={420}
      resizable
      minSize={320}
      maxSize={640}
    >
      <Drawer.Body>
        <p>3 items, ready to ship</p>
        <Drawer trigger={<Drawer.Trigger render={(p) => <Button {...p} variant="outline">Customer</Button>} />} title="Ada Lovelace">
          <Drawer.Body>
            <p>ada@example.com</p>
          </Drawer.Body>
        </Drawer>
      </Drawer.Body>
    </Drawer>
  );
}
