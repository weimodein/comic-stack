import express from 'express';
import { publicRouter } from './routes/public.js';

// Express app without listen(), so tests can import it.
export const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', publicRouter);

// Express 5 forwards errors from async handlers here.
app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === 'StackUnderflowError') return res.status(400).json({ error: 'Stack is empty' });
  res.status(500).json({ error: 'Something went wrong' });
});
