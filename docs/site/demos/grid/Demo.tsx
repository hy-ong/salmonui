import { Grid } from '@salmonui/layout/grid';
import { Switch } from '@salmonui/inputs/switch';
import { TextArea, TextField } from '@salmonui/inputs/text-field';

export default function GridDemo() {
  return (
    <Grid>
      <TextField label="First name" />
      <TextField label="Last name" />
      <TextField label="Email" type="email" />
      <TextField label="Phone" type="tel" />
      <TextField label="Company" />
      <Grid.Item align="end">
        <Switch>Subscribe to updates</Switch>
      </Grid.Item>
      <Grid.Item span="full">
        <TextArea label="Notes" rows={3} />
      </Grid.Item>
    </Grid>
  );
}
