# Hackathon submission draft

**Project name:** SecondSight

**Product type:** Web service

**Problem being solved:** Buying and selling used goods in Myanmar is inconvenient and unsafe. Facebook chat has no trustworthy ratings and no proof that a meetup happened, so people hesitate to trade.

**Solution:** List, search, chat. A Python LLM chaperone rates both people from history and the conversation. Buyer requests, seller approves, they share a meetup key / QR. The deal is successful only after they confirm the key in person.

**AI usage:** FastAPI calls Gemini Flash with seller/buyer histories + the live chat. Scores are explained with flags. Fixture fallback if the key is missing.

**Cursor usage:** Built in Cursor: FastAPI store + Gemini rater, React/Vite UI, Render + Vercel deploy docs.

**Tools and technologies:** React, Vite, Tailwind, FastAPI, Python, Gemini, qrcode, Vercel (web), Render (API).

**GitHub URL:** *(push this repo)*

**Live URL:** *(Vercel frontend)*  
**API URL:** *(Render FastAPI)*

**Screenshots:** `docs/screenshots/`
