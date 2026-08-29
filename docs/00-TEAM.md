# SecondSight — 4-person split

Hand this folder to the team. Each person reads **this file first**, then only their member file.

| Member | Branch | Doc | Owns |
| --- | --- | --- | --- |
| 1 | `feat/frontend` | [01-MEMBER-FRONTEND.md](01-MEMBER-FRONTEND.md) | `frontend/` React UI |
| 2 | `feat/data` | [02-MEMBER-DATA.md](02-MEMBER-DATA.md) | `backend/store.py`, seed, deal machine |
| 3 | `feat/ai` | [03-MEMBER-AI.md](03-MEMBER-AI.md) | `backend/rater.py`, fixtures, `/api/.../rate` |
| 4 | `feat/integration` | [04-MEMBER-INTEGRATION.md](04-MEMBER-INTEGRATION.md) | Vercel + Render, README, screenshots |

The product already runs. You **improve your slice**.

## Stack

- **Frontend:** React + Vite → Vercel (`frontend/`)
- **Backend + AI:** FastAPI (Python) → Render (`backend/`)
- Header `X-User-Id` is the current demo user (`u_buyer` / `u_seller` / `u_thiri`)

## Git

```bash
git checkout main
git checkout -b feat/frontend
```

Merge order: **data → AI → frontend → integration**.

## Frozen contract

- Deal status: `requested` → `approved` → `completed` | `cancelled`
- Rate response: `seller` / `buyer` scores, `verdict`, `flags`, `advice`, `adviceMy`
- User ids: `u_buyer` Aye Aye, `u_seller` Ko Min, `u_thiri` Thiri

## Run

```bash
cd backend && uvicorn main:app --reload --port 8000
cd frontend && npm run dev
```

http://localhost:5173
