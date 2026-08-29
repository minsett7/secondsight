from __future__ import annotations

import copy
import json
import random
import threading
import time
from pathlib import Path

SEED_PATH = Path(__file__).parent / "data" / "seed.json"

_lock = threading.Lock()
_state: dict = {}


def _clone_seed() -> dict:
    data = json.loads(SEED_PATH.read_text(encoding="utf-8"))
    return {
        "users": data["users"],
        "listings": data["listings"],
        "messages": data["messages"],
        "deals": data.get("deals") or [],
        "ratings": {},
    }


def reset() -> dict:
    global _state
    with _lock:
        _state = _clone_seed()
    return snapshot()


def snapshot() -> dict:
    with _lock:
        if not _state:
            _state.update(_clone_seed())
        return copy.deepcopy(_state)


def _uid(prefix: str) -> str:
    return f"{prefix}_{int(time.time() * 1000)}_{random.randint(10, 99)}"


def _meetup_code() -> str:
    return str(random.randint(100000, 999999))


def user(user_id: str) -> dict | None:
    return next((u for u in _state["users"] if u["id"] == user_id), None)


def listing(listing_id: str) -> dict | None:
    return next((l for l in _state["listings"] if l["id"] == listing_id), None)


def thread(listing_id: str) -> list[dict]:
    msgs = [m for m in _state["messages"] if m["listingId"] == listing_id]
    return sorted(msgs, key=lambda m: m["at"])


def deal_for(listing_id: str, current_user_id: str) -> dict | None:
    for d in reversed(_state["deals"]):
        if d["listingId"] != listing_id or d["status"] == "cancelled":
            continue
        if d["buyerId"] == current_user_id or d["sellerId"] == current_user_id:
            return d
    return None


def create_listing(current_user_id: str, body: dict) -> dict:
    with _lock:
        item = {
            "id": _uid("l"),
            "sellerId": current_user_id,
            "title": body["title"],
            "titleMy": body.get("titleMy") or body["title"],
            "category": body.get("category") or "other",
            "priceKyat": int(body.get("priceKyat") or 0),
            "city": body.get("city") or "Yangon",
            "condition": body.get("condition") or "Used",
            "description": body["description"],
            "sold": False,
            "createdAt": _now(),
        }
        _state["listings"].insert(0, item)
        return copy.deepcopy(item)


def send_message(current_user_id: str, listing_id: str, text: str) -> dict:
    with _lock:
        msg = {
            "id": _uid("m"),
            "listingId": listing_id,
            "from": current_user_id,
            "text": text.strip(),
            "at": _now(),
        }
        _state["messages"].append(msg)
        return copy.deepcopy(msg)


def load_demo_conversation() -> None:
    with _lock:
        extras = [
            {
                "id": "m_demo_3",
                "listingId": "l1",
                "from": "u_buyer",
                "text": "Can we meet at Junction Mawtin tomorrow 2pm? I can pay cash when I see the phone.",
                "at": _now(),
            },
            {
                "id": "m_demo_4",
                "listingId": "l1",
                "from": "u_seller",
                "text": "Yes. Junction Mawtin food court, tomorrow 2pm. No deposit needed — we confirm the meetup code, then you take the phone.",
                "at": _now(),
            },
        ]
        ids = {m["id"] for m in _state["messages"]}
        for m in extras:
            if m["id"] not in ids:
                _state["messages"].append(m)


def request_deal(current_user_id: str, listing_id: str) -> dict | None:
    with _lock:
        item = listing(listing_id)
        if not item or item.get("sold") or item["sellerId"] == current_user_id:
            return None
        existing = deal_for(listing_id, current_user_id)
        if existing and existing["status"] != "completed":
            return copy.deepcopy(existing)
        deal = {
            "id": _uid("d"),
            "listingId": listing_id,
            "buyerId": current_user_id,
            "sellerId": item["sellerId"],
            "status": "requested",
            "meetupCode": None,
            "meetupPlace": "Junction Mawtin food court",
            "createdAt": _now(),
        }
        _state["deals"].append(deal)
        buyer = user(current_user_id)
        if buyer:
            buyer["openRequests"] = buyer.get("openRequests", 0) + 1
        return copy.deepcopy(deal)


def approve_deal(current_user_id: str, deal_id: str) -> dict | None:
    with _lock:
        deal = next((d for d in _state["deals"] if d["id"] == deal_id), None)
        if not deal or deal["sellerId"] != current_user_id:
            return None
        if deal["status"] != "requested":
            return None
        deal["status"] = "approved"
        deal["meetupCode"] = _meetup_code()
        return copy.deepcopy(deal)


def cancel_deal(deal_id: str) -> dict | None:
    with _lock:
        deal = next((d for d in _state["deals"] if d["id"] == deal_id), None)
        if not deal or deal["status"] not in ("requested", "approved"):
            return None
        deal["status"] = "cancelled"
        buyer = user(deal["buyerId"])
        if buyer:
            buyer["cancellations"] = buyer.get("cancellations", 0) + 1
            buyer["openRequests"] = max(0, buyer.get("openRequests", 0) - 1)
        return copy.deepcopy(deal)


def confirm_deal(deal_id: str, code: str, current_user_id: str) -> dict | None:
    with _lock:
        deal = next((d for d in _state["deals"] if d["id"] == deal_id), None)
        if not deal or deal["status"] != "approved" or not deal.get("meetupCode"):
            return None
        if current_user_id != deal["buyerId"]:
            return None
        if deal["meetupCode"] != code.strip():
            return None
        deal["status"] = "completed"
        for uid in (deal["buyerId"], deal["sellerId"]):
            u = user(uid)
            if u:
                u["completedDeals"] = u.get("completedDeals", 0) + 1
        buyer = user(deal["buyerId"])
        if buyer:
            buyer["openRequests"] = max(0, buyer.get("openRequests", 0) - 1)
        item = listing(deal["listingId"])
        if item:
            item["sold"] = True
        return copy.deepcopy(deal)


def set_rating(listing_id: str, rating: dict) -> None:
    with _lock:
        _state["ratings"][listing_id] = rating


def rate_payload(listing_id: str, current_user_id: str) -> dict | None:
    with _lock:
        item = listing(listing_id)
        if not item:
            return None
        seller = user(item["sellerId"])
        msgs = thread(listing_id)
        other = next((m["from"] for m in msgs if m["from"] != item["sellerId"]), None)
        if current_user_id == item["sellerId"]:
            buyer_id = other or "u_buyer"
        else:
            buyer_id = current_user_id
        buyer = user(buyer_id)
        if not seller or not buyer:
            return None
        return {
            "listing": {
                "id": item["id"],
                "title": item["title"],
                "priceKyat": item["priceKyat"],
            },
            "seller": {
                "id": seller["id"],
                "name": seller["name"],
                "completedDeals": seller["completedDeals"],
                "failedDeals": seller["failedDeals"],
                "avgRating": seller["avgRating"],
                "noShows": seller["noShows"],
                "itemNotAsDescribed": seller["itemNotAsDescribed"],
            },
            "buyer": {
                "id": buyer["id"],
                "name": buyer["name"],
                "completedDeals": buyer["completedDeals"],
                "cancellations": buyer["cancellations"],
                "noShows": buyer["noShows"],
                "ghosts": buyer["ghosts"],
            },
            "messages": [{"from": m["from"], "text": m["text"], "at": m["at"]} for m in msgs],
        }


def _now() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%S.000Z", time.gmtime())


reset()
