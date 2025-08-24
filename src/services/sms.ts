import twilio from 'twilio';
import { env } from '../utils/env.js';

const client = twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);

export async function sendSms(to: string, message: string) {
  const resp = await client.messages.create({
    from: env.TWILIO_FROM,
    to,
    body: message
  });
  return resp.sid;
}
