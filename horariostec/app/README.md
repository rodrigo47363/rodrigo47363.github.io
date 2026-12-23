# HorariosTec frontend

React + TypeScript + Vite source for the HorariosTec frontend. The deployed
static output is published to the parent `horariostec/` directory by
`scripts/publish.mjs`.

## Development

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The app uses hash routing and the `/horariostec/` asset base so browser refreshes
work on GitHub Pages. Public reviews load from `public/data/`; academic schedule
and current teacher assignment data require the API.

To build and publish the static app into the parent directory:

```sh
pnpm run publish:site
```

Set `VITE_API_BASE_URL` in `.env.local` only when the API runs on another origin.
When the value is empty, Vite development builds use `http://localhost:8787`;
production builds use `/api` on the current origin.
The static site does not fabricate schedule data or claim writes succeeded when
the API is unavailable. Without the verified catalog, `/horario` still lets
students enter the subjects and meeting times they confirmed themselves; that
personal schedule is saved only in the current browser.
