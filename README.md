# IHPBA Studio — Website

Premium digital invitation & creative web studio website. Monorepo with a Next.js frontend and an Express + MongoDB backend.

## Structure

```
├── frontend/   Next.js 14 (App Router), React, Tailwind CSS, Framer Motion
└── backend/    Express, Mongoose, Nodemailer, Zod validation
```

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- SMTP credentials (e.g. Gmail App Password)

## Setup

### Backend

```bash
cd backend
cp .env.example .env   # fill in MONGO_URI, SMTP_*, STUDIO_EMAIL, etc.
npm install
npm run dev            # http://localhost:5000
```

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev            # http://localhost:3000
```

The frontend proxies `/api/*` to the backend via `next.config.js` rewrites
(override with `BACKEND_URL`).

## Environment Variables

### backend/.env

| Variable | Description |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `CORS_ORIGINS` | Comma-separated allowed origins |
| `SMTP_HOST/PORT/USER/PASS` | SMTP credentials for Nodemailer |
| `STUDIO_EMAIL` | Where enquiry notifications are sent |
| `CLIENT_EMAIL_FROM` | From address for outgoing emails |
| `ADMIN_TOKEN` | Bearer token for protected admin enquiry routes |

### frontend/.env.local

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXT_PUBLIC_STUDIO_EMAIL` | Public contact email |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number with country code, digits only |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO |

## API

- `GET /api/health` — health check
- `POST /api/enquiries` — submit enquiry (rate limited, validated, emails sent)
- `GET /api/enquiries` · `GET/PATCH /api/enquiries/:id` — admin routes, `Authorization: Bearer <ADMIN_TOKEN>`

## Deployment

- **Frontend:** Vercel — set the `NEXT_PUBLIC_*` env vars and `BACKEND_URL`.
- **Backend:** Railway / Render / VPS — set the backend env vars; use MongoDB Atlas.
- Update `CORS_ORIGINS` and `NEXT_PUBLIC_SITE_URL` to production domains.
