// Type contract of the dropdowns with generic data (built .d.ts through the
// exports map): grouped `data`, Cascader path values and the Transfer item.
import { Cascader, type CascaderPath } from '@salmonui/dropdowns/cascader';
import { Combobox } from '@salmonui/dropdowns/combobox';
import { Select, type SelectItemGroup } from '@salmonui/dropdowns/select';
import { Transfer, type TransferKey } from '@salmonui/dropdowns/transfer';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const expectType = <T extends true>(_: T): void => undefined;

interface Fruit {
  readonly value: string;
  readonly label: string;
  readonly price: number;
}
const apple: Fruit = { value: 'apple', label: 'Apple', price: 2 };
const groups: SelectItemGroup<Fruit>[] = [{ label: 'Fresh', options: [apple] }];

// Groups and items mix in `data`; callbacks get the item, never the group.
export const grouped = (
  <Select
    data={groups}
    aria-label="Fruit"
    getItemLabel={(f) => `${f.label} ${f.price}`}
    onValueChange={(_, event) => {
      expectType<Equal<typeof event.items, readonly Fruit[]>>(true);
    }}
  />
);
export const mixed = <Combobox<Fruit> data={[apple, ...groups]} aria-label="Fruit" getItemLabel={(f) => f.label} />;
// @ts-expect-error a group holds items of the same type
export const wrongGroup = <Select<Fruit> data={[{ label: 'Fresh', options: ['apple'] }]} aria-label="Fruit" />;

// Cascader: the value is one path or null, an array of paths with `multiple`.
export const path = (
  <Cascader
    data={[apple]}
    defaultValue={['fruit', 1]}
    aria-label="Fruit"
    onValueChange={(value, event) => {
      expectType<Equal<typeof value, CascaderPath | null>>(true);
      expectType<Equal<typeof event.items, readonly Fruit[]>>(true);
    }}
    onScrollToEnd={(parent) => {
      expectType<Equal<typeof parent, CascaderPath>>(true);
    }}
  />
);
export const paths = (
  <Cascader
    multiple
    data={[apple]}
    defaultValue={[['fruit', 1]]}
    aria-label="Fruit"
    onValueChange={(value, event) => {
      expectType<Equal<typeof value, readonly CascaderPath[]>>(true);
      expectType<Equal<typeof event.items, readonly (readonly Fruit[])[]>>(true);
    }}
  />
);
// @ts-expect-error multiple selection takes an array of paths
export const wrongPaths = <Cascader multiple data={[apple]} value={['fruit']} aria-label="Fruit" />;

// Transfer: the item type reaches the events and the render props.
export const transfer = (
  <Transfer
    data={[apple]}
    onValueChange={(value, event) => {
      expectType<Equal<typeof value, readonly TransferKey[]>>(true);
      expectType<Equal<typeof event.items, readonly Fruit[]>>(true);
    }}
    renderItem={({ item }) => item.price}
    renderList={({ items }) => {
      expectType<Equal<typeof items, readonly Fruit[]>>(true);
      return undefined;
    }}
  />
);
