# eazybox

CrossFit box management: a web panel for the staff and an app for the student, on top of the same API.

## What it does

**Student (Expo app)** — sees the WOD of the day (warm-up, skill and WOD), the week's schedule, checks in to a class within the window that opens 12 hours before it starts, follows their attendance history, reads the box announcements and edits their profile.

**Staff (web panel)** — Dashboard, Sessions, Schedule, WODs, Check-ins, Members, Coaches and Settings: builds the weekly schedule with capacity and coach per slot, follows the occupancy of each session, sees the attendee list, confirms the check-in of a student who forgot and follows the reports.

**Roles** — admin, coach and student. Admin-only sections disappear from the coach's navigation, and Postgres enforces the same rule through Row Level Security.

## Stack

Bun monorepo with three workspaces:

- `app/web` — Hono API + React 19 / react-router 7 / Tailwind v4 panel, bundled by Bun itself (no Vite, no webpack)
- `app/mobile` — the student app on Expo SDK 57 with Expo Router
- `shared` — `@eazybox/shared`, types and Zod schemas used by both clients

Persistence in Postgres 18 with Knex, cache in Redis. JWT authentication: `httpOnly` cookie on the panel, bearer token on the app.

## Requirements

- Bun 1.3.14 (see `.tool-versions`)
- Docker, for Postgres and Redis
- Node, used by the Expo CLI and by the migrations

## Getting started

```bash
cp .env.example .env   # fill in JWT_SECRET, ADMIN_EMAIL and ADMIN_PASSWORD
make up                # Postgres + Redis
make install
make migrate
make admin             # creates the first admin from .env
make dev               # API + panel at http://localhost:3000
make mobile            # student app (Expo)
```

`make seed` wipes the development database and fills it with fictional data. To run the app on a phone, `EXPO_PUBLIC_API_URL` (in `app/mobile/.env`) must point to the machine's IP on the local network, not to `localhost`.

## Commands

| Command | What it does |
| --- | --- |
| `make up` / `make down` | Starts and stops Postgres + Redis |
| `make dev` | API and panel with hot reload |
| `make mobile` | Expo development server |
| `make test` | Test suite (`bun test`) |
| `make verify` | Typecheck, lint and tests |
| `make migrate` | Applies the migrations |
| `make migrate-create <name>` | Creates a migration |
| `make seed` | Recreates the development database with fictional data |
| `make admin` | Creates the first admin |
| `make pgcli` | Opens a psql session |

## Structure

```
app/web/server     Hono API: routes, controllers, services, models, migrations
app/web/client     staff panel: pages, components, tokens.css
app/mobile/src     student app: app (routes), components, lib, constants
shared/core        types, Zod schemas and the shared session rules
```

## Deploy

Built from the `Dockerfile`; `railway.json` runs the migrations at pre-deploy and uses `/api/health` as the healthcheck.

Architecture details — server layers, RLS, cache and the two authentication transports — are in `CLAUDE.md`.
