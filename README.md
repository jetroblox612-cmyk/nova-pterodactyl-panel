# Nova — Custom Pterodactyl Frontend

A brand-new React/Vite frontend inspired by the supplied Overview screenshot.
It is intentionally independent from Pterodactyl's existing frontend.

## Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## What is included

- Screenshot-inspired Overview dashboard
- Responsive sidebar and server header
- Start / Restart / Stop controls
- CPU, memory, disk and player cards
- CPU sparkline and network graph
- Live-looking console component
- Separate placeholder pages for Console, Files, Databases, Schedules, Users, Backups, Network and Settings
- Pterodactyl API adapter boundary in `src/api/pterodactyl.ts`
- Mock mode enabled by default

## Connecting real Pterodactyl data

The UI is separated from the data layer. Set `VITE_USE_MOCKS=false` and point requests at a
same-origin backend proxy that talks to Pterodactyl's Client API.

For production, do NOT put a Pterodactyl API token in browser-exposed VITE variables.
Use a backend/session layer instead.

The adapter is deliberately small so you can wire it to your preferred authentication/session
architecture without changing the UI.

## Design

The supplied screenshot is used only as the visual direction for the Overview page:
dark navy background, indigo/purple accents, compact cards, thin borders and a terminal panel.
Other sections are intentionally free to have their own layouts.
