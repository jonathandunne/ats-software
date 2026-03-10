# HireFlow ATS MVP

Simple ATS SaaS MVP built with Next.js App Router, TypeScript, Tailwind CSS, Prisma, and SQLite.

## Features

- Recruiter entry point with a dashboard, seeded metrics, job list, applicant list, job creation, and job editing.
- Recruiter applicant pipeline view with stage changes across `Applied`, `Screen`, `Interview`, `Offer`, `Hired`, and `Rejected`.
- Candidate entry point with an open jobs board, job detail pages, and application submission for name, email, resume URL, and cover note.
- Seeded demo data for jobs and applicants stored in a local SQLite database.
- Local-first setup scripts for Prisma generate, schema push, seed, dev server startup, and production build verification.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- SQLite

## Local Setup

Prerequisites:

- Node.js 20+
- npm

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

On the first run, `npm run dev` will:

- copy `.env.example` to `.env` if `.env` does not exist
- generate the Prisma client
- create `prisma/dev.db` if it does not exist
- seed demo jobs and applications
- start the Next.js dev server

If you want to prepare the database manually instead, run:

```bash
npm run db:setup
```

After that, visit:

- `http://localhost:3000/`
- `http://localhost:3000/recruiter`
- `http://localhost:3000/candidate`

## Useful Commands

```bash
npm run db:setup
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
npm run build
```

## Notes

- Local development uses SQLite at `prisma/dev.db`.
- Seed data is safe to re-run manually with `npm run prisma:seed` if you want to reset the demo workspace.
- `.env.example` points `DATABASE_URL` at the local SQLite file and can be copied directly to `.env`.
