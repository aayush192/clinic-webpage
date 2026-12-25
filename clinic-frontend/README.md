# Lotus Orodental website

React, TypeScript, Vite, React Router, Axios and Tailwind CSS.

## Start

1. Start the API in `../clinic-backend` (it listens on port 3000).
2. Run `npm install`, then `npm run dev`, and open http://localhost:5173.

In development Vite passes `/api` to `http://localhost:3000`. For a deployed site, set `VITE_API_URL` (see `.env.example`).

## Checks

`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`

## Where things are

- `src/utils/clinic.ts`: clinic name, address, phone, opening hours and clinic questions.
- `src/services`: every API request. Services, dentists, times, articles and bookings come from the API.
- `src/assets/photos`: photos, named after the slug of the service or article they belong to.

## Before going live

- Photos are free stock images from pexels.com. Replace them with the clinic's own.
- Dentist names, days and times are samples until the clinic confirms them.
- A dentist should review the treatment and blog text.
