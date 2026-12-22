import express from 'express';
import flows from './routes/flows.js';

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use('/api/flows', flows);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => {
  const status = err.status ?? (['ValidationError', 'CastError'].includes(err.name) ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Server error' : err.message });
});
export default app;
