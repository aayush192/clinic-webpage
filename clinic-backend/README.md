# Clinic backend

REST API for the Lotus Orodental website: services, dentists, open times, appointments and blog posts.
Node.js, Express 5, TypeScript, PostgreSQL, Prisma 7 and Zod.

## Set up on a Mac

You need Node 22.18 or newer and PostgreSQL.

```sh
brew install postgresql@17
brew services start postgresql@17
$(brew --prefix postgresql@17)/bin/createdb clinic
$(brew --prefix postgresql@17)/bin/createdb clinic_test

npm install
cp .env.example .env      # then replace YOUR_MAC_USERNAME (run `whoami` to see it)
npm run db:generate       # creates the typed database client
npm run db:deploy         # creates the tables
npm run db:seed           # adds the services, dentists, times and posts
npm run dev               # http://localhost:3000/api/v1/health
```

The seed can be run again at any time. It resets the text and the dentists' times, and never touches appointments.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Runs the server and restarts on changes |
| `npm run build`, `npm start` | Builds to `dist`, then runs the build |
| `npm run lint`, `npm run typecheck` | ESLint and TypeScript checks |
| `npm test` | Runs the tests against `TEST_DATABASE_URL`. They delete appointments there, so its name must end in `_test` |
| `npm run db:migrate` | Creates a migration after `prisma/schema.prisma` changes |
| `npm run db:deploy` | Applies existing migrations |

Settings are described in `.env.example`.

## Endpoints

All paths start with `/api/v1`. Success is `{ "data": ... }`. An error is
`{ "error": { "code", "message", "details"?: [{ "field", "message" }] } }`.
Dates (`YYYY-MM-DD`) and times (`HH:MM`) are clinic time, Asia/Kathmandu.

| Method and path | Result |
| --- | --- |
| `GET /health` | `{ status: "ok" }` when the database answers |
| `GET /services` | Services in display order |
| `GET /services/:slug` | One service with its explanation, questions and dentists |
| `GET /doctors` | Dentists with days (0 is Sunday), times and services |
| `GET /availability?service=&doctor=` | Today and the next 13 days, with `open`, `booked` or `passed` times. Both filters are optional |
| `POST /appointments` | Books a time. Returns 201 with a reference |
| `GET /posts?page=1&pageSize=10` | Blog posts, newest first, with `meta: { page, pageSize, total }`. `pageSize` is at most 50 |
| `GET /posts/:slug` | One post with its text |

`POST /appointments` body:

```json
{
  "serviceSlug": "braces",
  "doctorSlug": "kamal-pandey",
  "date": "2027-01-03",
  "time": "10:00",
  "patientName": "Full name",
  "phone": "9800000000",
  "notes": "Optional"
}
```

Send `serviceSlug`, `doctorSlug` or both. Without `doctorSlug`, the first free dentist who offers the service is chosen.

| Status | Code | Meaning |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR` | Something is missing or not valid (413 when the body is too large) |
| 404 | `NOT_FOUND` | Unknown service, dentist, post or address |
| 409 | `SLOT_TAKEN` | Someone else has this time |
| 422 | `SLOT_UNAVAILABLE` | Closed, passed, outside the two weeks, or not offered |
| 429 | `RATE_LIMITED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Unexpected problem |

## Before going live

- Ask the clinic to confirm the dentists' names, days and times. The ones in `prisma/seed-data.ts` are samples.
- Add spam protection to booking: a CAPTCHA, an SMS code or a limit per phone number. Today there is only a limit per visitor address, so fake bookings could still fill the calendar.
- Add a staff login to see and cancel bookings. No endpoint does this yet. Until then, use `npx prisma studio` on a trusted computer.
- Behind a proxy or hosting platform, set `TRUST_PROXY_HOPS`, or all visitors share one rate limit.
