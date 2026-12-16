# KokanGhar (Next.js)

| Folder     | What it is                         | Port |
|------------|------------------------------------|------|
| `frontend` | Public website (Next.js)           | 3000 |
| `admin`    | Admin panel (Next.js)              | 3001 |
| `backend`  | REST API (Express, JSON storage)   | 5000 |

## Run
```
npm run install:all   # first time only
npm run dev           # starts all three
```
Or run one: `npm --prefix frontend run dev`, `npm --prefix admin run dev`, `npm --prefix backend run dev`.

Admin password (demo, same as the old site): `kokan2026` — set `ADMIN_PASSWORD` in `backend/.env`.
Data is stored in `backend/src/data/db.json`.
