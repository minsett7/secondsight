"""Member 2 / Person A — seed, listings, chat. Deal handshake is out of scope."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend"
SEED_PATH = BACKEND / "data" / "seed.json"

sys.path.insert(0, str(BACKEND))

from fastapi.testclient import TestClient

from main import app

client = TestClient(app)
SEED = json.loads(SEED_PATH.read_text(encoding="utf-8"))
FROZEN_USERS = {"u_seller", "u_buyer", "u_thiri"}
FROZEN_LISTINGS = {"l1"}


def _ids(rows: list[dict], key: str = "id") -> set[str]:
    return {row[key] for row in rows}


def _reset() -> dict:
    res = client.post("/api/reset", headers={"X-User-Id": "u_buyer"})
    assert res.status_code == 200, res.text
    return res.json()


def test_get_state_returns_seed() -> None:
    _reset()
    res = client.get("/api/state", headers={"X-User-Id": "u_buyer"})
    assert res.status_code == 200, res.text
    body = res.json()

    assert body["currentUserId"] == "u_buyer"
    assert FROZEN_USERS <= _ids(body["users"])
    assert FROZEN_LISTINGS <= _ids(body["listings"])
    assert _ids(body["users"]) == _ids(SEED["users"])
    assert _ids(body["listings"]) == _ids(SEED["listings"])
    assert _ids(body["messages"]) == _ids(SEED["messages"])
    assert body["deals"] == SEED.get("deals") or []

    listing_l1 = next(item for item in body["listings"] if item["id"] == "l1")
    assert listing_l1["sellerId"] == "u_seller"
    assert listing_l1["sold"] is False


def test_reset_restores_seed() -> None:
    _reset()
    created = client.post(
        "/api/listings",
        headers={"X-User-Id": "u_thiri"},
        json={
            "title": "Temporary lens hood",
            "titleMy": "",
            "category": "other",
            "priceKyat": 8000,
            "city": "Mandalay",
            "condition": "Used",
            "description": "Should disappear after reset.",
        },
    )
    assert created.status_code == 200, created.text
    assert len(created.json()["listings"]) == len(SEED["listings"]) + 1

    chat = client.post(
        "/api/listings/l1/messages",
        headers={"X-User-Id": "u_buyer"},
        json={"text": "Temporary chat line before reset."},
    )
    assert chat.status_code == 200, chat.text
    assert len(chat.json()["messages"]) == len(SEED["messages"]) + 1

    restored = _reset()
    assert _ids(restored["listings"]) == _ids(SEED["listings"])
    assert _ids(restored["messages"]) == _ids(SEED["messages"])
    assert FROZEN_USERS <= _ids(restored["users"])
    assert "l1" in _ids(restored["listings"])
    assert restored["deals"] == []


def test_create_listing() -> None:
    _reset()
    res = client.post(
        "/api/listings",
        headers={"X-User-Id": "u_seller"},
        json={
            "title": "Used Bluetooth speaker",
            "titleMy": "စပီကာ",
            "category": "appliance",
            "priceKyat": 25000,
            "city": "Yangon",
            "condition": "Good",
            "description": "Works, small scuff on the grill. Meetup at a mall.",
        },
    )
    assert res.status_code == 200, res.text
    body = res.json()
    listings = body["listings"]
    assert len(listings) == len(SEED["listings"]) + 1
    assert "l1" in _ids(listings)

    fresh = listings[0]
    assert fresh["id"] not in _ids(SEED["listings"])
    assert fresh["sellerId"] == "u_seller"
    assert fresh["title"] == "Used Bluetooth speaker"
    assert fresh["priceKyat"] == 25000
    assert fresh["sold"] is False


def test_send_message_on_listing() -> None:
    _reset()
    res = client.post(
        "/api/listings/l1/messages",
        headers={"X-User-Id": "u_buyer"},
        json={"text": "Still free tomorrow afternoon at Junction Mawtin?"},
    )
    assert res.status_code == 200, res.text
    body = res.json()
    thread = [m for m in body["messages"] if m["listingId"] == "l1"]
    assert len(thread) == 1 + len([m for m in SEED["messages"] if m["listingId"] == "l1"])
    assert thread[-1]["from"] == "u_buyer"
    assert "Junction Mawtin" in thread[-1]["text"]
    assert body["deals"] == []


if __name__ == "__main__":
    tests = [
        test_get_state_returns_seed,
        test_reset_restores_seed,
        test_create_listing,
        test_send_message_on_listing,
    ]
    for fn in tests:
        fn()
        print(f"ok  {fn.__name__}")
    print(f"{len(tests)} passed")
