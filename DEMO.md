# SecondSight — 5-minute pitch

## Slide 1 — Problem
Used goods on Facebook: easy to open, unsafe to finish. No ratings that mean anything. No proof you met. People do not trade.

## Slide 2 — The loop
List → search → chat → AI rates both people → request → approve → meetup key → confirm. “Sold” is a handshake, not a message.

## Slide 3 — How the LLM rates people
History (completes, cancels, no-shows) + this chat (deposit-first, public place, story match). Every score has flags. Fallback fixtures if the model is down.

## Slide 4 — Handshake
Secret 6-digit key + QR. Both commit, then they meet. Confirm the key. Histories update. That is a local circular market: more completed trades, not more chat.

## Live demo script
1. Open http://localhost:5173 (API on :8000).
2. Market home.
3. iPhone listing.
4. Aye chat + Load demo conversation + Update trust.
5. Request → Ko Min approve → code.
6. Confirm → success.

Closing: “Don’t replace Facebook. Make the next trade feel safe.”
