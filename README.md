# AshtonInc

Marketing site for AshtonInc, a B2B automation agency for HVAC, plumbing, and roofing companies.

## Local development

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

Audit requests are stored locally in `.pglite/`. On this machine, review them at `/leads`.

## Production

The published app uses Postgres via `DATABASE_URL`. The public site shows a confirmation after each audit request and does not list visitor details.
