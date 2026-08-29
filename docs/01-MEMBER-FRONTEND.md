# Member 1 — Frontend (React)

**Branch:** `feat/frontend`  
**Folder:** `frontend/src/`

## You own

- `frontend/src/App.tsx`, `AppShell.tsx`, `pages.tsx`, `SellPage.tsx`, `ListingPage.tsx`, `ChatPage.tsx`, `DealPage.tsx`
- `frontend/src/ListingCard.tsx`, `TrustPanel.tsx`, `index.css`
- QR **display** in `DealPage.tsx` (the key itself comes from the API)

## Do not edit

- `backend/store.py`, `backend/data/seed.json` → Member 2  
- `backend/rater.py`, `backend/fixtures.py` → Member 3  
- Vercel env / Render → Member 4  

Call the API through `frontend/src/api.ts` and `store.tsx`. If you need a new endpoint, ask Member 2.

## Tasks

1. Keep the 8-step demo obvious on laptop + phone.
2. Chat + trust panel stack on small screens.
3. Meetup key screen stays huge after approve.
4. Do not break Vite proxy (`/api` → port 8000).

## Done when

- [ ] List → search → chat → request → approve → confirm works against FastAPI
- [ ] `npm run build` in `frontend/` passes
