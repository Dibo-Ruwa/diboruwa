# Diboruwa Drone

The local Next.js foundation for the Diboruwa drone website.

## Run locally

```bash
npm install
npm run dev
```

The development server runs at [http://localhost:3001](http://localhost:3001).

## Production build

```bash
npm run build
npm start
```

The application is intentionally standalone; delivery-route enquiry handling and external service integrations can be added here later.

## Lead form email

The contact and early-access forms save submissions to MongoDB, then send an admin notification and a submitter confirmation through ZeptoMail SMTP. Configure `MONGO_URI`, `ZEPTOMAIL_API_KEY`, `EMAIL_FROM`, and `LEAD_NOTIFICATION_TO` in `.env.local`; see `.env.example` for the variable names. Use a sender address verified with ZeptoMail. Email delivery outcomes are stored with each lead.

## Development handoff

Use [HANDOFF.md](./HANDOFF.md) to track implementation progress, verification results, known gaps, and the remaining completion roadmap.
