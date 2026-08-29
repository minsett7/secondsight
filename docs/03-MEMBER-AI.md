# Member 3 — AI (Python / Gemini)

**Branch:** `feat/ai`  
**Folder:** `backend/rater.py`, `backend/fixtures.py`, rate routes in `backend/main.py`

## You own

- `POST /api/listings/{id}/rate` — builds payload from store, calls Gemini, saves rating
- Background re-rate after **message**, **demo chat**, and **request** (chaperone until the deal moves)
- Fixtures when `GEMINI_API_KEY` is missing or Gemini fails / times out (20s)

## Response shape (do not rename)

```json
{
  "seller": { "score": 81, "verdict": "trustworthy", "flags": [] },
  "buyer": { "score": 54, "verdict": "caution", "flags": [] },
  "advice": "...",
  "adviceMy": "..."
}
```

`verdict`: `trustworthy` | `caution` | `not_trustworthy`

Also return `rateMeta.source` = `gemini` | `fixture`.

## Factors

**Seller:** completed/failed, ratings, no-shows, item-not-as-described, deposit-first, refuse public meet, listing vs chat.

**Buyer:** cancel-after-approve, no-shows, ghosting, abuse, ship-first, refuse public meet.

## Done when

- [ ] No API key → fixture still shows Ko Min high / Aye caution
- [ ] Deposit-style chat → worse verdicts
- [ ] UI never hangs if Gemini is down
