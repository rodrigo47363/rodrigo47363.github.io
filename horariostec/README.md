# HorariosTec in the portfolio repository

HorariosTec is an independent site inside the portfolio repository. Its source,
dependencies, and review data stay in this project; portfolio pages and tools
stay outside this folder.

```text
rodrigo47363.github.io/        portfolio site and tools
└── horariostec/               HorariosTec project boundary
    ├── app/                   React + TypeScript source project
    │   ├── src/               application components and styles
    │   ├── public/            static source assets and canonical review data
    │   ├── scripts/           build/publish helper
    │   ├── package.json       app dependencies and commands
    │   ├── pnpm-lock.yaml     pinned app dependencies
    │   ├── .gitignore         ignores app/node_modules and app/dist
    │   └── dist/              generated build, ignored by Git
    ├── assets/, data/         generated files required by the published site
    ├── index.html             generated site entry point
    ├── reviews.html           generated standalone review archive
    └── README.md              this project guide
```

The files at `horariostec/` root are deploy output, kept there so the site
continues to load at `/horariostec/`. Edit source only inside `app/src/` or
`app/public/`; do not hand-edit the generated bundle or generated data copy.

## Build and publish locally

```sh
cd horariostec/app
pnpm install --frozen-lockfile
pnpm run publish:site
```

The publish script builds into `app/dist/`, copies only the generated site
entries into `horariostec/`, and generates `data/reviews-snapshot.js` so the
site also opens directly via `file:///.../horariostec/index.html`. It leaves
portfolio files and app source in place.

The build uses relative asset paths and a classic script bundle, so it works
both under GitHub Pages' `/horariostec/` subpath and opened from disk. For
local development, run `pnpm dev` from `app/`. The router uses hash paths so
navigation and refreshes work in both cases.

## Data boundaries

- `app/public/data/haztuhorario_reviews_2026-12-21.json` is the canonical,
  read-only public review snapshot. Both the inline department profiles and
  `reviews.html` read this file.
- The review snapshot contains profile ratings and comments. It does not prove
  that a teacher is assigned to a course in the active term.
- The schedule builder (`/horario`) uses `app/src/staticCatalog.ts`, an
  offline local reference catalog (demo data) so the guided flow works without
  an API. It is explicitly labeled as reference data, not the verified
  offering of the current term; students must confirm their enrollment in
  HazTuHorario. A manual planner is also available to enter confirmed subjects
  and times; those entries are stored in the current browser.
- Evaluation submissions and comment votes require the HorariosTec API and
  show an error when it is unavailable; the site never fakes a successful save.
- `VITE_API_BASE_URL` in `app/.env.local` is only used when developing against
  an API on a different origin. Never commit local environment files.

## Source provenance

The frontend source was restored from the open-source HorariosTec repository
linked by the site. Its upstream license is preserved in `app/LICENSE.upstream`.
