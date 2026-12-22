import mongoose from 'mongoose';

export default mongoose.model('Flow', new mongoose.Schema({
  source: { type: String, required: true, trim: true, maxlength: 45 },
  samples: [Number],
  score: Number, duty: Number, regularity: Number, bursts: Number, band: Number,
  limitPercent: { type: Number, min: 0, max: 100 },
  overrides: [{ from: Number, to: Number, reason: { type: String, required: true, maxlength: 200 }, at: { type: Date, default: Date.now } }]
}, { timestamps: true }));

