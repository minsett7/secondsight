# Member 2 — Data (FastAPI store)

**Branch:** `feat/data`  
**Folder:** `backend/store.py`, `backend/data/seed.json`, `backend/main.py` (routes that mutate state only)

## You own

- In-memory deal machine: list, message, request, approve, confirm, cancel, reset
- Seed users and listings
- `X-User-Id` header = current user

## Do not edit

- `backend/rater.py` / Gemini prompt → Member 3  
- React pages → Member 1  

## Frozen machine

```
requested → approved (+ 6-digit meetupCode) → completed (code match, sold=true, completedDeals++)
          ↘ cancelled (buyer cancellations++)
```

`rate_payload(listing_id, user_id)` must keep the JSON Member 3 already consumes.

## Tasks

1. Wrong code must not complete a deal.
2. Seller cannot request their own listing.
3. After confirm, both users’ `completedDeals` increase.
4. Optional: extra seed history — do not rename `u_seller` / `u_buyer` / `l1`.

## Done when

- [ ] `GET /api/state` returns seed
- [ ] Full handshake via API (curl or UI)
- [ ] Reset restores seed
