from __future__ import annotations

import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import BackgroundTasks, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import store
from rater import rate_deal
from fixtures import DEMO_RATE, RISKY_RATE

ENV_PATH = Path(__file__).with_name(".env")
# A checked-out local .env should win over stale shell variables. Deployments do
# not contain this ignored file, so their platform-provided environment is used.
load_dotenv(ENV_PATH, override=ENV_PATH.exists())

app = FastAPI(title="SecondSight API", version="1.0.0")

origins = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
    if o.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ListingIn(BaseModel):
    title: str
    titleMy: str = ""
    category: str = "other"
    priceKyat: int = 0
    city: str = "Yangon"
    condition: str = "Used"
    description: str


class MessageIn(BaseModel):
    text: str


class ConfirmIn(BaseModel):
    code: str = Field(min_length=4)


def _uid(x_user_id: str | None) -> str:
    return x_user_id or "u_buyer"


def _state(user_id: str) -> dict:
    snap = store.snapshot()
    snap["currentUserId"] = user_id
    return snap


def _refresh_rating(listing_id: str, user_id: str) -> None:
    payload = store.rate_payload(listing_id, user_id)
    if not payload:
        return
    rating, _source = rate_deal(payload)
    store.set_rating(listing_id, rating)


@app.get("/api/health")
def health():
    return {"ok": True}


@app.get("/api/state")
def get_state(x_user_id: str | None = Header(default="u_buyer")):
    return _state(_uid(x_user_id))


@app.post("/api/reset")
def reset(x_user_id: str | None = Header(default="u_buyer")):
    store.reset()
    return _state(_uid(x_user_id))


@app.post("/api/listings")
def create_listing(body: ListingIn, x_user_id: str | None = Header(default="u_buyer")):
    store.create_listing(_uid(x_user_id), body.model_dump())
    return _state(_uid(x_user_id))


@app.post("/api/listings/{listing_id}/messages")
def send_message(
    listing_id: str,
    body: MessageIn,
    background: BackgroundTasks,
    x_user_id: str | None = Header(default="u_buyer"),
):
    if not body.text.strip():
        raise HTTPException(400, "Empty message")
    user_id = _uid(x_user_id)
    store.send_message(user_id, listing_id, body.text)
    background.add_task(_refresh_rating, listing_id, user_id)
    return _state(user_id)


@app.post("/api/listings/{listing_id}/demo-chat")
def demo_chat(
    listing_id: str,
    background: BackgroundTasks,
    x_user_id: str | None = Header(default="u_buyer"),
):
    store.load_demo_conversation()
    user_id = _uid(x_user_id)
    background.add_task(_refresh_rating, listing_id, user_id)
    return _state(user_id)


@app.post("/api/listings/{listing_id}/request")
def request_deal(
    listing_id: str,
    background: BackgroundTasks,
    x_user_id: str | None = Header(default="u_buyer"),
):
    user_id = _uid(x_user_id)
    deal = store.request_deal(user_id, listing_id)
    if not deal:
        raise HTTPException(400, "Cannot request this listing")
    background.add_task(_refresh_rating, listing_id, user_id)
    return _state(user_id)


@app.post("/api/deals/{deal_id}/approve")
def approve_deal(deal_id: str, x_user_id: str | None = Header(default="u_buyer")):
    deal = store.approve_deal(_uid(x_user_id), deal_id)
    if not deal:
        raise HTTPException(400, "Only the seller can approve")
    return _state(_uid(x_user_id))


@app.post("/api/deals/{deal_id}/cancel")
def cancel_deal(deal_id: str, x_user_id: str | None = Header(default="u_buyer")):
    deal = store.cancel_deal(deal_id)
    if not deal:
        raise HTTPException(404, "Deal not found")
    return _state(_uid(x_user_id))


@app.post("/api/deals/{deal_id}/confirm")
def confirm_deal(deal_id: str, body: ConfirmIn, x_user_id: str | None = Header(default="u_buyer")):
    deal = store.confirm_deal(deal_id, body.code)
    if not deal:
        raise HTTPException(400, "Meetup key does not match")
    return _state(_uid(x_user_id))


@app.post("/api/listings/{listing_id}/rate")
def rate_listing(listing_id: str, x_user_id: str | None = Header(default="u_buyer")):
    user_id = _uid(x_user_id)
    payload = store.rate_payload(listing_id, user_id)
    if not payload:
        raise HTTPException(400, "Need a buyer and seller in this thread first")
    rating, source = rate_deal(payload)
    store.set_rating(listing_id, rating)
    body = _state(user_id)
    body["rateMeta"] = {"source": source, "fallback": source == "fixture"}
    return body


@app.get("/api/demo-rate")
def demo_rate(case: str = "demo"):
    rating = RISKY_RATE if case == "risky" else DEMO_RATE
    return {"rating": rating, "source": "fixture", "fallback": True}


@app.get("/api/rate-deal")
def rate_deal_get_hint():
    return {"use": "POST /api/listings/{id}/rate"}
