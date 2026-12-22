import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(process.env.PORT || 5000, () => console.log('PulseGate API running'));
} catch (err) {
  console.error('Could not connect to MongoDB. Check MONGO_URI in server/.env:', err.message);
  process.exit(1);
}
