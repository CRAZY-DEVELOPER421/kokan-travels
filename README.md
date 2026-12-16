# KokanGhar

A village homestay booking website for **KokanGhar**, a 3-day, 2-night stay with a host family in Sindhudurg, Konkan. Guests browse the experience, plan a trip and book online. The owner runs everything from a separate admin panel.

The site is written in Marathi and English.

## What is inside

| Folder | What it is | Stack | Port |
|--------|------------|-------|------|
| `frontend` | Public website | Next.js, React, Tailwind CSS, Framer Motion | 3000 |
| `admin` | Admin panel | Next.js, React, Tailwind CSS | 3001 |
| `backend` | REST API | Node.js, Express, MongoDB | 5000 |

## Features

### Website
- Home, Experiences, 3-Day Itinerary, Stay & Food, Gallery, Plan Trip and Contact pages
- 10-step booking wizard with live availability, add-ons and price summary
- Trip planner that suggests a package from the guest's answers
- Interactive Konkan map with stops, distances and travel times
- Gallery, guest reviews and every section photo come from the database
- Contact form that lands in the admin inbox

### Admin panel
- **Dashboard:** bookings, money collected, balance due, 30-day occupancy, arrivals this week
- **Bookings:** search, filters, CSV export, status and payment edits, add phone bookings, cancel
- **Calendar:** guests per day against capacity, block and unblock dates
- **Payments:** record cash, UPI or bank payments, mark refunds
- **Guests:** repeat guests, food notes and allergies
- **Packages & Prices:** changes go live on the website immediately
- **Hosts:** add, edit, pause and remove host families
- **Gallery** and **Site images:** replace any photo on the website
- **Messages** and **Reviews:** answer enquiries, approve guest reviews
- **Settings:** guests per day, deposit, pause bookings, business details
- **Activity log:** a server-written record of every change

## Getting started

You need Node.js 20 or newer.

```bash
# 1. install everything
npm run install:all

# 2. create your env file
cp .env.example .env        # on Windows: copy .env.example .env

# 3. start backend, website and admin together
npm run dev
```

Then open:

- Website: http://localhost:3000
- Admin: http://localhost:3001
- API health check: http://localhost:5000/api/health

To run one part only:

```bash
npm --prefix frontend run dev
npm --prefix admin run dev
npm --prefix backend run dev
```

## Configuration

All three apps read **one** file, `.env` in the project root. Copy `.env.example` and fill it in.

| Variable | Used by | Purpose |
|----------|---------|---------|
| `PORT` | backend | API port, default 5000 |
| `CORS_ORIGINS` | backend | Comma separated list of allowed website and admin URLs |
| `ADMIN_PASSWORD` | backend | Password for the admin panel |
| `TOKEN_SECRET` | backend | Secret used to sign admin login tokens |
| `MONGODB_URI` | backend | MongoDB connection string. Leave empty to use a local JSON file |
| `MONGODB_DB` | backend | Database name, default `kokanghar` |
| `NEXT_PUBLIC_API_URL` | website, admin | Where the API lives |
| `NEXT_PUBLIC_SITE_URL` | admin | Public website URL |
| `NEXT_PUBLIC_ADMIN_URL` | website | Admin panel URL |

`.env` is ignored by git. Never commit it.

### Database

- **With MongoDB:** set `MONGODB_URI` (a free MongoDB Atlas cluster is enough). Collections are created and seeded on first start.
- **Without MongoDB:** the backend falls back to `backend/src/data/db.json`, which is handy for trying things locally.

## API overview

All routes are under `/api`.

**Public**

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/availability` | Blocked dates, guests per date, prices, host, contact details |
| POST | `/bookings` | Create a booking (capacity is checked on the server) |
| POST | `/inquiries` | Contact form message |
| GET | `/gallery`, `/reviews`, `/images` | Gallery photos, approved reviews, site image overrides |

**Admin** (needs the bearer token from `POST /admin/login`)

| Method | Route | Purpose |
|--------|-------|---------|
| GET / PUT | `/admin/bookings`, `/admin/blocked`, `/admin/prices`, `/admin/hosts` | Core data |
| GET / PUT | `/admin/data/:key` | `gallery`, `images`, `reviews`, `messages`, `settings` |
| GET / POST | `/admin/activity` | Read the log, append an entry |

## Project layout

```
kokanghar-travels
├── .env.example          # copy to .env
├── package.json          # npm run dev starts everything
├── frontend/src
│   ├── app/              # pages: /, /experiences, /itinerary, /stay-food, /gallery, /plan, /contact
│   ├── components/       # sections, layout, booking wizard
│   ├── context/          # booking and data store
│   └── data/             # copy, packages, map places
├── admin/src
│   ├── app/              # one folder per admin page
│   ├── components/admin/ # shell, shared UI kit, page components
│   └── lib/              # API client and data store
└── backend/src
    ├── controllers/      # request handlers
    ├── routes/           # route table
    ├── services/         # database drivers (MongoDB and JSON file)
    └── data/             # seed data
```

## Branches

- `main` holds the stable version.
- `dev` is where new work happens. Changes reach `main` through a pull request.

## Before going live

1. Set a strong `ADMIN_PASSWORD` and a long random `TOKEN_SECRET` in `.env`.
2. Put your real WhatsApp number, phone and email in **Admin > Settings**.
3. Add real guest photos in **Admin > Gallery** and **Site images**.
4. Add your server address to `CORS_ORIGINS` and set the three `NEXT_PUBLIC_*` URLs.
5. Replace the demo checkout in the booking wizard with a real payment provider such as Razorpay.
6. Allow your server's IP in MongoDB Atlas under Network Access.

## Development tools

[Agentation](https://www.npmjs.com/package/agentation) is installed in the website and the admin panel. It shows an annotation toolbar in development only and is never included in production builds.
