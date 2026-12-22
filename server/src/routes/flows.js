import { Router } from 'express';
import Flow from '../models/Flow.js';
import { analyse, limitFor, bandFor } from '../detector.js';

const router = Router();
const bad = (res, error, status = 400) => res.status(status).json({ error });

router.get('/', async (req, res) => res.json(await Flow.find().sort({ createdAt: -1 }).limit(50)));
router.post('/', async (req, res) => {
  const { source, samples } = req.body ?? {};
  const ok = Array.isArray(samples) && samples.length >= 20 && samples.length <= 600 && samples.every(v => Number.isFinite(v) && v >= 0);
  if (!ok) return bad(res, 'samples must be 20 to 600 non-negative numbers (packets per second)');
  const result = analyse(samples);
  res.status(201).json(await Flow.create({ source, samples, ...result, band: bandFor(result.score), limitPercent: limitFor(result.score) }));
});
router.patch('/:id/override', async (req, res) => {
  const { limitPercent, reason } = req.body ?? {};
  if (!Number.isFinite(limitPercent)) return bad(res, 'limitPercent must be a number');
  const flow = await Flow.findById(req.params.id);
  if (!flow) return bad(res, 'Flow not found', 404);
  flow.overrides.push({ from: flow.limitPercent, to: limitPercent, reason });
  flow.limitPercent = limitPercent;
  res.json(await flow.save());
});
export default router;
