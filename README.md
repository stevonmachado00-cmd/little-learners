# Little Learners — My Writing Pad

A simple, colourful educational web application designed for a four-year-old child to learn how to write English letters (`A–Z`, `a–z`) and numbers (`0–9`) by tracing dotted strokes.

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Database:** MySQL 8.x with Prisma
- **Handwriting Input:** SVG + Pointer Events (touch, stylus, mouse)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure your MySQL 8.x connection string:
   ```bash
   cp .env.example .env
   ```
   Example `DATABASE_URL`:
   ```env
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/little_learners"
   ```
3. Generate the Prisma client and run the database migration:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

## Local Development

Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Checks & Production Build

- Lint: `npm run lint`
- Production build: `npm run build`
- Start production server: `npm run start`

## Deployment

1. Set `DATABASE_URL` in your hosting environment to your production MySQL 8.x instance.
2. Run `npx prisma migrate deploy` during deployment.
3. Build and start with `npm run build` and `npm run start`.
