// Pointer transition of `Gauge`: a lazy chunk the gauge
// loads after commit, never on the server. The rendered markup already holds
// the final values; each frame lays the pointers out at the eased values and
// writes their path data and text straight to the DOM (no React state). The
// last frame writes exactly what React rendered. `layoutGauge` is passed in
// so the chunk shares no module with the entry (no extra split chunk).

import type { GaugeLayoutInput, GaugeModel, PointerMark } from './layout.js';

const DURATION = 600;

/** Tweens the pointers from `from` to the committed values; `latest` is what React last rendered. */
export function animatePointers(svg: SVGSVGElement, latest: () => { readonly input: GaugeLayoutInput; readonly model: GaugeModel }, from: readonly number[], layoutGauge: (input: GaugeLayoutInput) => GaugeModel, onFrame: (shown: readonly number[]) => void): { cancel(): void; settle(): void } {
  const win = svg.ownerDocument.defaultView!;
  const start = win.performance.now();
  let raf = 0;
  const draw = (pointers: readonly PointerMark[]) => {
    const groups = svg.querySelectorAll('.salmon-gauge-pointer');
    const rendered = latest().model.pointers;
    pointers.forEach((pm, i) => {
      const g = groups[i];
      if (!g) return;
      // React draws the pointer path first, and only when it has data: any other path is the application's (`render`).
      if (rendered[i]?.d) g.querySelector('path')?.setAttribute('d', pm.d);
      const text = g.querySelector('text');
      if (text && pm.text) {
        text.setAttribute('x', String(pm.text.x));
        text.setAttribute('y', String(pm.text.y));
        // Keep React's text node: only its value changes.
        if (text.firstChild) text.firstChild.nodeValue = pm.text.text;
      }
    });
  };
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION);
    const e = 1 - (1 - t) ** 3;
    const { input, model } = latest();
    const shown = model.pointers.map(({ value: v }, i) => (from[i] ?? v) + (v - (from[i] ?? v)) * e);
    // Pointer geometry only depends on the axis frame: skip ticks, ranges and annotations per frame. The label
    // options stay: outside labels shrink the circle the pointers are drawn on.
    const axes = input.axes.map((a) => ({ ...a, ticks: { ...a.ticks, hidden: true }, labels: { ...a.labels, overlap: 'show' as const }, ranges: undefined, annotations: undefined }));
    draw(t < 1 ? layoutGauge({ ...input, axes, values: shown }).pointers : model.pointers);
    onFrame(shown);
    if (t < 1) raf = win.requestAnimationFrame(step);
  };
  raf = win.requestAnimationFrame(step);
  return { cancel: () => win.cancelAnimationFrame(raf), settle: () => draw(latest().model.pointers) };
}
