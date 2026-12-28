# Lug'at — backend

NestJS 11 + Prisma 7 + PostgreSQL API for the Vocabulary (lug'at) app: dictionaries, search,
word lists, flashcards (SM-2), quizzes, XP and streaks, roles and permissions.
The frontend lives in `../Vocabulary-frontend`.

## Run

You need Node.js and a PostgreSQL database.

```bash
cp .env.example .env          # then fill in the values
npm install
npm run prisma:generate       # Prisma client into generated/prisma
npm run prisma:deploy         # apply migrations
npm run seed:taxonomy         # languages, parts of speech, properties
npm run seed:dictionaries     # en-uz, de-uz, fr-uz starter dictionaries
npm run start:dev             # http://localhost:3000/api/v1
```

Swagger UI: `http://localhost:3000/docs`.

After pulling changes to `prisma/`, run `prisma:generate` and `prisma:deploy` again.

On startup the app creates the `superadmin` role, all permissions and, if `SUPERADMIN_PASSWORD`
is set, the superadmin user.

## Environment

| Variable                                  | Required | Notes                                                              |
| ----------------------------------------- | -------- | ------------------------------------------------------------------ |
| `DATABASE_URL`                            | yes      | PostgreSQL connection string                                       |
| `ACCESS_TOKEN_KEY`, `REFRESH_TOKEN_KEY`   | yes      | Must differ from each other                                        |
| `ACCESS_TOKEN_TIME`, `REFRESH_TOKEN_TIME` | no       | Default `15m` and `7d`                                             |
| `PORT`                                    | no       | Default `3000`                                                     |
| `CORS_ORIGIN`                             | no       | Frontend origins, comma separated. Default `http://localhost:5173` |
| `SUPERADMIN_*`                            | no       | No superadmin user is created without `SUPERADMIN_PASSWORD`        |

## Scripts

| Script                   | What it does                                        |
| ------------------------ | --------------------------------------------------- |
| `npm run start:dev`      | Dev server with watch                               |
| `npm run build`          | Build into `dist/`                                  |
| `npm run start:prod`     | Run the build                                       |
| `npm test`               | Unit tests                                          |
| `E2E=1 npm run test:e2e` | e2e test, needs a database. Skipped without `E2E=1` |
| `npm run lint`           | ESLint with `--fix`                                 |
| `npm run seed:demo`      | Demo dictionaries (`seed:demo:clean` removes them)  |
| `npm run renormalize`    | Recalculates normalized search values               |

`seed:taxonomy`, `seed:dictionaries` and `renormalize` accept `-- --dry-run`.

## How it works

- **Auth.** JWT in httpOnly cookies. Refresh tokens are rotated and stored as sessions. Reusing an
  old refresh token ends all sessions, except within 10 seconds of rotation, when another tab is
  refreshing at the same time.
- **Access.** `resource:action` permissions come from roles plus per-user allow or deny overrides.
  Dictionaries, words, search, word relations and the word of the day can be read without an
  account, but guests see only active dictionaries. Mark such endpoints with `@Public()`. Other GET
  endpoints are open to any signed-in user, and user data needs `users:read`.
- **Dictionary download.** `GET /dictionaries/:id/export` returns a whole active dictionary so the
  browser can search it without the database. The gzipped file is kept in process memory for 5
  minutes and dropped when content is edited through the API. After `seed:dictionaries`, the new
  words can take up to 5 minutes to appear in it. The browser search copies the logic of
  `word.service.ts` and `search.service.ts`, so change both together.
- **Attempt limits.** Sign-in: 10 per 15 minutes for one username and IP, 100 per 15 minutes for one
  IP. Sign-up: 30 per hour for one IP. Counters are kept in process memory. Behind a reverse proxy,
  set Express `trust proxy`, or all users share the proxy's IP.
- **XP.** Saving a word gives XP once per meaning. Streak days use the Asia/Tashkent time zone.

The learner features API is described in `docs/learner-features-contract.md`.
