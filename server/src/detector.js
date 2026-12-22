// Low-rate DoS = short, evenly spaced bursts with quiet gaps. Rule-based, so every score can be explained.
export function analyse(samples) {
  const peak = Math.max(...samples);
  const high = samples.map(v => v > peak / 2);
  const starts = high.flatMap((h, i) => (h && !high[i - 1] ? [i] : []));
  const mean = a => a.reduce((s, v) => s + v, 0) / (a.length || 1);
  const duty = high.filter(Boolean).length / samples.length;
  const contrast = peak ? 1 - mean(samples.filter((_, i) => !high[i])) / mean(samples.filter((_, i) => high[i])) : 0;
  let regularity = 0;
  if (starts.length >= 3) {
    const gaps = starts.slice(1).map((s, i) => s - starts[i]);
    const avg = mean(gaps);
    regularity = Math.max(0, 1 - Math.sqrt(mean(gaps.map(g => (g - avg) ** 2))) / avg);
  }
  const quiet = Math.min(1, Math.max(0, (0.5 - duty) / 0.3));
  const score = peak < 100 ? 0 : regularity * contrast * quiet; // ignore tiny flows
  return { score: +score.toFixed(2), duty: +duty.toFixed(2), regularity: +regularity.toFixed(2), bursts: starts.length };
}
// Five confidence bands: the less sure we are, the gentler the limit
export function limitFor(score) {
  if (score < 0.4) return 100; // bands 1 (allow) and 2 (watch)
  if (score < 0.6) return 50;
  if (score < 0.8) return 20;
  return 5;
}
export const bandFor = score => Math.min(5, Math.floor(score * 5) + 1);
