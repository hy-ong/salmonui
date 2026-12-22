import { Divider } from '@salmonui/layout/divider';

export default function DividerDemo() {
  return (
    <div>
      <Divider />
      <Divider variant="dashed" />
      <Divider variant="dotted" />
      <Divider titleAlign="start">Start</Divider>
      <Divider>Center</Divider>
      <Divider titleAlign="end">End</Divider>
      <Divider titleAlign="start" titleOffset={0} plain>
        Plain
      </Divider>
      <p>
        <a href="#profile">Profile</a>
        <Divider orientation="vertical" />
        <a href="#billing">Billing</a>
        <Divider orientation="vertical" />
        <a href="#security">Security</a>
      </p>
    </div>
  );
}
