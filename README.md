# Easy Small Biz Builder (V1)

Guided small business website builder focused on **Contact / Booking** sites.

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: SQLite (via better-sqlite3)
- API: REST

## Local Development

```bash
npm install
npm run dev
```

The dev script runs:
- API server on `http://localhost:3001`
- Frontend on `http://localhost:5173`

## Environment Variables

Create a `.env` file in the repo root (optional):

```
PORT=3001
DB_PATH=./server/data/app.db
```

## What’s Stubbed (TODO)
- Authentication
- File uploads (logo)
- Notifications
- Payments
- Other pathways (only Contact / Booking supported)
