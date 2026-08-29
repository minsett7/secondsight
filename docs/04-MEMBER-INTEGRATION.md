# Member 4 — Integration / deploy

**Branch:** `feat/integration`

## You own

- `README.md`, `DEMO.md`, `SUBMISSION.md`, `docs/screenshots/`
- `frontend/vercel.json`, `backend/render.yaml`
- Env: `frontend` `VITE_API_URL`, `backend` `GEMINI_API_KEY` + `CORS_ORIGINS`

## Deploy

**Web (Vercel)**  
Root directory: `frontend`. Framework: Vite. Env: `VITE_API_URL=https://<render-service>.onrender.com`  
(no trailing slash)

**API (Render)**  
Use `backend/render.yaml` or connect the `backend` folder. Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`  
Env: `CORS_ORIGINS=https://your-app.vercel.app`

Do **not** put FastAPI on Vercel serverless for this demo (in-memory store + long Gemini calls).

## GitHub

Push `main`. Never commit `.env` or keys.

## Done when

- [ ] Vercel Live URL loads the market
- [ ] Trust panel works (fixture or Gemini)
- [ ] Handshake demo works on the Live URL
- [ ] Submission form has GitHub + Live URL
