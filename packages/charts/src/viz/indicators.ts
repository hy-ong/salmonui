// Technical indicators: moving averages, oscillators and bands
// over value columns (NaN = missing); outputs are Float64Arrays with NaN
// where a value is undefined (the first `period - 1` values of an average).
// A module of its own, with trendlines in `trend.ts`, so the chart's lazy
// analysis chunk shares no module with the entry chunk.

const nan = (n: number): Float64Array => new Float64Array(n).fill(Number.NaN);
const at = (a: ArrayLike<number>, i: number): number => a[i] as number;

export function sma(values: ArrayLike<number>, period: number): Float64Array {
  const n = values.length;
  const out = nan(n);
  let sum = 0;
  // Missing values inside the window: they leave a gap, never a NaN running sum.
  let missing = 0;
  for (let i = 0; i < n; i++) {
    const v = at(values, i);
    if (Number.isFinite(v)) sum += v;
    else missing++;
    if (i >= period) {
      const old = at(values, i - period);
      if (Number.isFinite(old)) sum -= old;
      else missing--;
    }
    if (i >= period - 1 && !missing) out[i] = sum / period;
  }
  return out;
}

export function ema(values: ArrayLike<number>, period: number): Float64Array {
  const n = values.length;
  const out = nan(n);
  const k = 2 / (period + 1);
  let prev = 0;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const v = at(values, i);
    if (!Number.isFinite(v)) continue;
    if (++count > period) prev = v * k + prev * (1 - k);
    else {
      prev += v;
      if (count < period) continue;
      prev /= period;
    }
    out[i] = prev;
  }
  return out;
}

/** Triangular moving average: the SMA of the SMA. */
export function tma(values: ArrayLike<number>, period: number): Float64Array {
  return sma(sma(values, period), period);
}

/** close / close[i - period] * 100. */
export function momentum(close: ArrayLike<number>, period: number): Float64Array {
  const out = nan(close.length);
  for (let i = period; i < close.length; i++) out[i] = (at(close, i) / at(close, i - period)) * 100;
  return out;
}

/** Relative strength index with Wilder smoothing (over the present values). */
export function rsi(close: ArrayLike<number>, period: number): Float64Array {
  const n = close.length;
  const out = nan(n);
  let gain = 0;
  let loss = 0;
  let last = Number.NaN;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const v = at(close, i);
    if (!Number.isFinite(v)) continue;
    const d = v - last;
    last = v;
    if (Number.isNaN(d)) continue;
    const up = Math.max(0, d);
    const down = Math.max(0, -d);
    if (++count > period) {
      gain = (gain * (period - 1) + up) / period;
      loss = (loss * (period - 1) + down) / period;
    } else {
      gain += up;
      loss += down;
      if (count < period) continue;
      gain /= period;
      loss /= period;
    }
    out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  }
  return out;
}

/** Average true range (Wilder); bars without a high or low are skipped. */
export function atr(high: ArrayLike<number>, low: ArrayLike<number>, close: ArrayLike<number>, period: number): Float64Array {
  const n = close.length;
  const out = nan(n);
  let last = Number.NaN;
  let prev = 0;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const h = at(high, i);
    const l = at(low, i);
    const tr = Number.isNaN(last) ? h - l : Math.max(h - l, Math.abs(h - last), Math.abs(l - last));
    if (Number.isFinite(at(close, i))) last = at(close, i);
    if (!Number.isFinite(tr)) continue;
    if (++count > period) prev = (prev * (period - 1) + tr) / period;
    else {
      prev += tr;
      if (count < period) continue;
      prev /= period;
    }
    out[i] = prev;
  }
  return out;
}

export function accumulationDistribution(high: ArrayLike<number>, low: ArrayLike<number>, close: ArrayLike<number>, volume: ArrayLike<number>): Float64Array {
  const out = nan(close.length);
  let sum = 0;
  for (let i = 0; i < close.length; i++) {
    const h = at(high, i);
    const l = at(low, i);
    const mfm = h === l ? 0 : (at(close, i) - l - (h - at(close, i))) / (h - l);
    if (!Number.isFinite(mfm)) continue;
    sum += mfm * (at(volume, i) || 0);
    out[i] = sum;
  }
  return out;
}

export function bollinger(close: ArrayLike<number>, period: number, deviations = 2): { middle: Float64Array; upper: Float64Array; lower: Float64Array } {
  const middle = sma(close, period);
  const upper = nan(close.length);
  const lower = nan(close.length);
  for (let i = period - 1; i < close.length; i++) {
    const m = middle[i] as number;
    let s = 0;
    for (let j = i - period + 1; j <= i; j++) s += (at(close, j) - m) ** 2;
    const sd = Math.sqrt(s / period);
    upper[i] = m + deviations * sd;
    lower[i] = m - deviations * sd;
  }
  return { middle, upper, lower };
}

export function macd(close: ArrayLike<number>, fast = 12, slow = 26, signalPeriod = 9): { macd: Float64Array; signal: Float64Array; histogram: Float64Array } {
  const f = ema(close, fast);
  const s = ema(close, slow);
  const line = nan(close.length);
  for (let i = 0; i < close.length; i++) if (Number.isFinite(f[i] as number) && Number.isFinite(s[i] as number)) line[i] = (f[i] as number) - (s[i] as number);
  const start = slow - 1;
  const sig = nan(close.length);
  const tail = ema(line.subarray(start), signalPeriod);
  sig.set(tail, start);
  const histogram = nan(close.length);
  for (let i = 0; i < close.length; i++) if (Number.isFinite(sig[i] as number)) histogram[i] = (line[i] as number) - (sig[i] as number);
  return { macd: line, signal: sig, histogram };
}

export function stochastic(high: ArrayLike<number>, low: ArrayLike<number>, close: ArrayLike<number>, kPeriod = 14, dPeriod = 3): { k: Float64Array; d: Float64Array } {
  const n = close.length;
  const k = nan(n);
  for (let i = kPeriod - 1; i < n; i++) {
    let hi = Number.NEGATIVE_INFINITY;
    let lo = Number.POSITIVE_INFINITY;
    for (let j = i - kPeriod + 1; j <= i; j++) {
      hi = Math.max(hi, at(high, j));
      lo = Math.min(lo, at(low, j));
    }
    k[i] = hi === lo ? 50 : ((at(close, i) - lo) / (hi - lo)) * 100;
  }
  const d = nan(n);
  const inner = sma(k.subarray(kPeriod - 1), dPeriod);
  d.set(inner, kPeriod - 1);
  return { k, d };
}
