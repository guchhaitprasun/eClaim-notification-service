import nodemailer from 'nodemailer';
import { env } from '../utils/env.js';

export async function sendEmail(to: string, subject: string, html?: string, text?: string) {
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
  });

  const info = await transporter.sendMail({
    from: env.EMAIL_FROM,
    to, subject, html, text
  });

  return info.messageId;
}
