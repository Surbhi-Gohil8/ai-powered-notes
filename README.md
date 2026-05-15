# Peblo AI Notes Workspace

An AI-powered collaborative notes workspace built for the Peblo Full Stack Developer Challenge.

## Features

- **Authentication** — Signup/login with JWT in HTTP-only cookies
- **Notes** — CRUD, auto-save, tags, categories, archive
- **AI** — Summaries, action items, title suggestions, dashboard insights
- **Search** — Keyword search and tag filtering
- **Sharing** — Public read-only note pages
- **Dashboard** — Stats, weekly activity, top tags, recent notes

## Tech Stack

- Next.js 15, React, TypeScript, Tailwind CSS
- MongoDB + Mongoose, bcrypt, jose (JWT)
- Zustand, Framer Motion, Groq API

## Getting Started

1. Clone and install:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Set `MONGODB_URI`, `JWT_SECRET`, and optionally `GROQ_API_KEY` ([Groq Console](https://console.groq.com/keys)).

4. Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Without `GROQ_API_KEY`, AI features use a local fallback so you can demo the app.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| GET | `/api/notes` | List notes |
| POST | `/api/notes` | Create note |
| PATCH | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |
| POST | `/api/notes/:id/summarize` | AI summarize |
| GET | `/api/dashboard/stats` | Dashboard analytics |
| GET | `/api/public/:slug` | Public note |

## Folder Structure

```
src/
 ├── app/
 ├── components/
 ├── lib/
 ├── hooks/
 ├── services/
 ├── store/
 ├── models/
 ├── middleware/
 └── types/
```

## Deployment

- **Frontend/API**: Vercel
- **Database**: MongoDB Atlas

## Author

Built for the Peblo Full Stack Developer Challenge.
