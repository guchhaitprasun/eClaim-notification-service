import { Router } from 'express';
import { z } from 'zod';
import { sendEmail } from '../services/email.js';
import { sendSms } from '../services/sms.js';
import { sendPush } from '../services/push.js';

export const notifyRouter = Router();

const emailSchema = z.object({
  to: z.string().email(),
  subject: z.string().min(1),
  html: z.string().optional(),
  text: z.string().optional()
}).refine(d => !!(d.html || d.text), { message: 'Either html or text is required' });

const smsSchema = z.object({
  to: z.string().min(8),
  message: z.string().min(1).max(1600)
});

const pushSchema = z.object({
  to: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
  data: z.record(z.string(), z.any()).optional()
});

notifyRouter.post('/email', async (req, res, next) => {
  try {
    const input = emailSchema.parse(req.body);
    const id = await sendEmail(input.to, input.subject, input.html, input.text);
    res.status(202).json({ status: 'queued', id });
  } catch (err) { next(err); }
});

notifyRouter.post('/sms', async (req, res, next) => {
  try {
    const input = smsSchema.parse(req.body);
    const id = await sendSms(input.to, input.message);
    res.status(202).json({ status: 'queued', id });
  } catch (err) { next(err); }
});

notifyRouter.post('/push', async (req, res, next) => {
  try {
    const input = pushSchema.parse(req.body);
    const id = await sendPush(input.to, input.title, input.body, input.data);
    res.status(202).json({ status: 'queued', id });
  } catch (err) { next(err); }
});
