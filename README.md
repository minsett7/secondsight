# SecondSight

Trusted second-hand market for Myanmar (LOMTech track).

**Stack:** React (Vite) on **Vercel** · FastAPI (Python) on **Render** · Gemini LLM for trust ratings.

## Workflow (aligned)

1. Seller lists an item  
2. Buyer searches  
3. Buyer chats with the seller  
4. AI chaperone reviews the thread (after each message / request, and on **Update trust**)  
5. LLM rates the **seller** from past success/fail, ratings, no-shows, this chat  
6. LLM rates the **buyer** from cancels, no-shows, ghosting, this chat  
7. Buyer requests → seller approves → **secret meetup key + QR**  
8. They meet, type/scan the key → deal is successful (histories update)

## Run locally

Terminal 1 — API:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --port 8000
```

Terminal 2 — web:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173  

Vite proxies `/api` to FastAPI. Without `GEMINI_API_KEY`, ratings still work via fixtures.

## Test

From `backend/`, the suite walks the frozen handshake (seed → chat → rate → request → approve → wrong code → confirm → reset) plus Gemini fixture fallback:

```bash
cd backend
python -m unittest test_e2e test_rater -v
```

Frontend compile check:

```bash
cd frontend
npm run build
```

## Deploy

| Piece | Where | Why |
| --- | --- | --- |
| `frontend/` | **Vercel** | Static React SPA. Set `VITE_API_URL` to the public API origin. Root directory: `frontend`. |
| `backend/` | **Render** (or Railway) | FastAPI cannot run as a Vercel static site. Use `backend/render.yaml`. Set `GEMINI_API_KEY` and `CORS_ORIGINS` to your Vercel URL. |

Hackathon form: product type **web service**. Live URL = Vercel. GitHub = this repo.

## Team

See [`docs/00-TEAM.md`](docs/00-TEAM.md).

## Demo

See [`DEMO.md`](DEMO.md). Switch **Aye Aye** / **Ko Min** in the header.
