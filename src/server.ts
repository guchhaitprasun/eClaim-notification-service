import 'dotenv/config';
import express from 'express';
import pino from 'pino';
import { notifyRouter } from './routes/notify.js';
import { errorHandler } from './middleware/error.js';

const app = express();
const logger = pino();

app.use(express.json({ limit: '1mb' }));

app.get('/healthz', (_req, res) => res.status(200).json({ ok: true }));

app.use('/api/v1/notify', notifyRouter);

app.use(errorHandler);

const port = Number(process.env.PORT) || 8080;
app.listen(port, () => {
  logger.info({ port }, `Notification service listening on :${port}`);
});
