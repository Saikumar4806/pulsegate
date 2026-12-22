const noise = base => base + Math.round(Math.random() * base * 0.3);
const make = fn => Array.from({ length: 60 }, (_, i) => noise(fn(i)));
export const TRAFFIC = {
  'Normal traffic': () => make(() => 200),
  'Flash crowd': () => make(i => (i > 20 && i < 40 ? 800 : 100)),
  'Pulse attack': () => make(i => (i % 10 < 2 ? 900 : 30)),
  'Slow pulse': () => make(i => (i % 20 < 2 ? 900 : 30))
};

