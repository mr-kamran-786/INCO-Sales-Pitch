# INCO × Almi pitch

The animated presentation of INCO Sales Intelligence for Almi, in Swedish and English. It is only the presentation:
no login, database, API or customer data. All companies, people and figures are fictional; the column names come from
Almi's report, so keep this repository private.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000/pitch. Press `?` on the page for the presenter keys.

## Access code

Set `PITCH_ACCESS_CODE` (see `.env.example`). Visitors type it once and stay signed in for 14 days. Without a code the
pitch is open on your own computer and closed on Vercel. Never commit the real code.

## Put it online

Vercel: import this repository and set `PITCH_ACCESS_CODE` under Settings → Environment Variables. Redeploy after
changing the code; old codes then stop working.

## Where things are

- `src/app/pitch/_components/`: one file per chapter; `deck.tsx` sets their order and the presenter keys.
- `src/app/pitch/pitch.css`: colours and typography.
- `src/app/pitch/access/`, `src/lib/pitch-access.ts`, `src/proxy.ts`: the access code.

Before a change goes online: `npm run lint && npm run typecheck && npm run build`.
