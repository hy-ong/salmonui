'use client';

import {
  Activity,
  lazy,
  Suspense,
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type LazyExoticComponent,
} from 'react';
import { demoLoaders } from '../demos/registry';

// An embedded demo that hydrates on demand. The server renders the demo in
// full inside an <Activity> boundary, so the page shows its markup without
// any demo JavaScript. While hydrating, React hydrates an Activity boundary
// on its own, and the demo inside is a React.lazy module waiting for a gate:
// React keeps the server markup in place (a dehydrated boundary) until the
// gate opens, then loads the demo's chunk and hydrates it. The gate opens
// when the demo enters the viewport, on the first pointer, focus or key
// event inside it, at once on a standalone demo page (`eager`), or for every
// demo on a `salmon-demos:load` window event (the test suites send it). The
// doc text is therefore the page's largest paint and no demo code is on its
// critical path.
//
// Activity, not Suspense: React's streaming renderer moves a completed
// Suspense boundary larger than its progressive chunk size (12.8 kB) out of
// place, behind a fallback and an inline swap script; an Activity boundary
// stays inline. After a client-side navigation there is no server markup:
// the demo renders in a Suspense boundary with a loading line until its gate
// opens.

/** Window event that opens every demo gate on the page, now and for demos mounted later. */
export const LOAD_ALL_DEMOS_EVENT = 'salmon-demos:load';

declare global {
  interface Window {
    __salmonDemosLoadAll?: boolean;
  }
}

type DemoModule = { default: ComponentType };
type Gate = { promise: Promise<void>; open: () => void };

const gates = new Map<string, Gate>();
const components = new Map<string, LazyExoticComponent<ComponentType>>();

function gateOf(id: string): Gate {
  let gate = gates.get(id);
  if (!gate) {
    let open!: () => void;
    const promise = new Promise<void>((resolve) => {
      open = resolve;
    });
    gate = { promise, open };
    gates.set(id, gate);
  }
  return gate;
}

/** The browser's lazy component of a demo: its module loads once the gate opens. */
function lazyDemo(id: string): LazyExoticComponent<ComponentType> | undefined {
  const load = demoLoaders[id];
  if (!load) return undefined;
  let component = components.get(id);
  if (!component) {
    component = lazy(() => gateOf(id).promise.then(load));
    components.set(id, component);
  }
  return component;
}

/**
 * On the server every demo module is imported up front and read with
 * `use()`, so the demo renders in the same pass. The promise carries
 * React's `status` / `value` fields: `use()` reads a settled one
 * synchronously.
 */
type ModulePromise = Promise<DemoModule> & { status?: 'pending' | 'fulfilled' | 'rejected'; value?: DemoModule; reason?: unknown };
const serverModules = new Map<string, ModulePromise>();

function serverModule(id: string): ModulePromise | undefined {
  const load = demoLoaders[id];
  if (!load) return undefined;
  let promise = serverModules.get(id);
  if (!promise) {
    const tracked: ModulePromise = load();
    tracked.status = 'pending';
    tracked.then(
      (value) => {
        tracked.status = 'fulfilled';
        tracked.value = value;
      },
      (reason: unknown) => {
        tracked.status = 'rejected';
        tracked.reason = reason;
      },
    );
    promise = tracked;
    serverModules.set(id, promise);
  }
  return promise;
}

if (typeof window === 'undefined') for (const id of Object.keys(demoLoaders)) serverModule(id);

function openAll(): void {
  window.__salmonDemosLoadAll = true;
  for (const gate of gates.values()) gate.open();
}

if (typeof window !== 'undefined') window.addEventListener(LOAD_ALL_DEMOS_EVENT, openAll);

/** Rendered after the demo inside the boundary: its effect runs once the boundary has hydrated (or rendered). */
function Hydrated({ onHydrated }: { onHydrated: () => void }) {
  useEffect(onHydrated, [onHydrated]);
  return null;
}

const noSubscription = () => () => {};
/** True while rendering server markup or hydrating it, false in a render on the client alone. */
const useServerMarkup = () => useSyncExternalStore(noSubscription, () => false, () => true);

const INTERACTIONS = ['pointerdown', 'pointerenter', 'focusin', 'keydown', 'touchstart'] as const;

export function LazyDemo({ id, eager = false }: { id: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  // Fixed at the first render: the boundary type must not change afterwards.
  const hydrating = useRef(useServerMarkup()).current;
  // The first server-rendered element, read before the boundary hydrates:
  // a hydrated demo keeps it, a demo React had to render afresh does not.
  const serverNode = useRef<Element | null>(null);
  const [pending, setPending] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || !pending) return;
    if (hydrating && serverNode.current === null) serverNode.current = element.firstElementChild;
    const gate = gateOf(id);
    if (eager || window.__salmonDemosLoadAll) {
      gate.open();
      return;
    }
    const open = () => gate.open();
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) open();
    });
    observer.observe(element);
    for (const type of INTERACTIONS) element.addEventListener(type, open, { once: true, passive: true });
    return () => {
      observer.disconnect();
      for (const type of INTERACTIONS) element.removeEventListener(type, open);
    };
  }, [id, eager, pending, hydrating]);

  const onHydrated = useRef(() => {
    const first = serverNode.current;
    if (first && !first.isConnected) console.error(`Demo "${id}" was rendered in the browser instead of hydrating its server markup.`);
    setPending(false);
  }).current;

  // The server renders the module itself; the browser the gated lazy component.
  const server = typeof window === 'undefined' ? serverModule(id) : undefined;
  const Component = server ? use(server as Promise<DemoModule>).default : lazyDemo(id);
  // One element for the life of the component: a re-render of this
  // component (`pending`) must not reach a boundary still waiting to
  // hydrate, or React would render it afresh instead.
  const boundary = useMemo(() => {
    if (!Component) return null;
    const content = (
      <>
        <Component />
        <Hydrated onHydrated={onHydrated} />
      </>
    );
    return hydrating ? (
      <Activity mode="visible">{content}</Activity>
    ) : (
      <Suspense fallback={<p className="demo__loading">Loading demo…</p>}>{content}</Suspense>
    );
  }, [Component, hydrating, onHydrated]);

  if (!boundary) return <p role="alert">Demo `{id}` is not registered in demos/registry.ts.</p>;
  return (
    <div ref={ref} className="demo__lazy" data-demo-pending={pending ? '' : undefined}>
      {boundary}
    </div>
  );
}
