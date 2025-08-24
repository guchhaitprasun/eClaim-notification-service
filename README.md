# Notification Service (Node.js + TypeScript)

A minimal, production-ready notification microservice supporting **email**, **SMS**, and **push** (stub) with input validation, health check, and Docker packaging.

## Features
- REST endpoints:
  - `POST /api/v1/notify/email` — send email (SMTP via Nodemailer)
  - `POST /api/v1/notify/sms` — send SMS (Twilio)
  - `POST /api/v1/notify/push` — send push (stub provider)
  - `GET /healthz` — health check
- Strong validation with **Zod**
- Centralized error handling
- Environment validation
- Dockerfile + docker-compose

## Quickstart
```bash
cp .env.example .env
npm install
npm run dev
# or build & run
npm run build && npm start
```

## Example Requests
```bash
curl -X POST http://localhost:8080/api/v1/notify/email     -H "Content-Type: application/json"     -d '{ "to":"test@example.com", "subject":"Hello", "text":"Hi there" }'

curl -X POST http://localhost:8080/api/v1/notify/sms     -H "Content-Type: application/json"     -d '{ "to":"+15551234567", "message":"Hi from eClaim" }'

curl http://localhost:8080/healthz
```

## Notes
- Replace SMTP and Twilio credentials in `.env`.
- Integration of Azure Notification Hub is pending in `src/services/push.ts`.
