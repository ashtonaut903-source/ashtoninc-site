# AshtonInc

Marketing site for AshtonInc, a B2B automation agency for HVAC, plumbing, and roofing companies.

## Local development

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

Audit requests are stored locally in `.pglite/`. Review them at `/leads`. On this machine, if `LEADS_INBOX_PASSWORD` is unset, the local preview accepts the local-only inbox password `ashtoninc-local-leads`. That fallback is disabled on the published app.

## Production

The published app uses Postgres via `DATABASE_URL`. The public homepage and audit form stay open. `/leads` is a private inbox protected by `LEADS_INBOX_PASSWORD`. If that secret is unset, `/leads` stays locked and does not list visitor details.
