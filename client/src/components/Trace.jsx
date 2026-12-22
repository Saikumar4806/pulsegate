export default function Trace({ samples }) {
  const max = Math.max(...samples, 1);
  const points = samples.map((v, i) => `${(i / (samples.length - 1)) * 300},${58 - (v / max) * 55}`).join(' ');
  return <svg viewBox="0 0 300 60" role="img" aria-label="Packets per second over time"><polyline points={points} /></svg>;
}
