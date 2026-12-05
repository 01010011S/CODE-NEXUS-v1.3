# Code Nexus

Code Nexus is a frontend-only student hackathon workspace for discovering opportunities, finding teammates and tracking project progress.

## Run locally

```bash
npm install
npm run dev
```

Demo sign-in:

- Email: `demo@codenexus.app`
- Password: `Demo@123`

Build and lint:

```bash
npm run build
npm run lint
```

## Prototype features

- **Home:** Five profile-matched hackathon recommendations, an animated carousel, combined filters, sorting and saved/compare/official-registration actions.
- **Compare:** Persistent side-by-side comparison for up to four hackathons.
- **Teams and tasks:** Demo team requests, per-hackathon Kanban boards and task status tracking.
- **My Progress:** Participation-based project cards and live task analytics.
- **My Profile:** Portfolio editing, skill proficiency, privacy controls and a public profile preview.

Demo state is stored in this browser through Zustand persistence. This app makes no database or messaging integrations. Hackathon registration opens the organizer's external website.

## Project structure

- `src/features/home` — recommendation carousel and discovery home
- `src/features/hackathons` — hackathon cards, filters and comparison actions
- `src/features/progress` — project summaries and state-derived charts
- `src/features/profile` — portfolio, privacy controls and profile preview
- `src/data` — realistic mock records
- `src/store` — shared persisted demo state
- `src/utils` — profile matching
- `docs` — product and integration notes
