"""End-to-end handshake: list → chat → rate → request → approve → confirm."""

from __future__ import annotations

import os
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

import store
from main import app


BUYER = {"X-User-Id": "u_buyer"}
SELLER = {"X-User-Id": "u_seller"}


def _user(state: dict, user_id: str) -> dict:
    return next(u for u in state["users"] if u["id"] == user_id)


def _listing(state: dict, listing_id: str) -> dict:
    return next(l for l in state["listings"] if l["id"] == listing_id)


def _deal_for(state: dict, listing_id: str) -> dict:
    return next(d for d in reversed(state["deals"]) if d["listingId"] == listing_id)


class HandshakeE2E(unittest.TestCase):
    def setUp(self) -> None:
        # Keep ratings on fixtures so the suite does not call Gemini.
        self._env = patch.dict(os.environ, {"GEMINI_API_KEY": ""}, clear=False)
        self._env.start()
        store.reset()
        self.client = TestClient(app)

    def tearDown(self) -> None:
        self.client.close()
        self._env.stop()

    def test_health_and_seed_state(self) -> None:
        health = self.client.get("/api/health")
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json(), {"ok": True})

        state = self.client.get("/api/state", headers=BUYER).json()
        self.assertEqual(state["currentUserId"], "u_buyer")
        self.assertEqual([u["id"] for u in state["users"]], ["u_seller", "u_buyer", "u_thiri"])
        self.assertEqual(_user(state, "u_seller")["name"], "Ko Min")
        self.assertEqual(_user(state, "u_buyer")["name"], "Aye Aye")
        self.assertEqual(_user(state, "u_thiri")["name"], "Thiri")
        self.assertEqual(_listing(state, "l1")["title"], "iPhone 12 64GB")
        self.assertFalse(_listing(state, "l1")["sold"])
        self.assertEqual(state["deals"], [])
        self.assertGreaterEqual(len(state["messages"]), 2)

    def test_seller_cannot_request_own_listing(self) -> None:
        res = self.client.post("/api/listings/l1/request", headers=SELLER)
        self.assertEqual(res.status_code, 400)
        self.assertEqual(self.client.get("/api/state", headers=SELLER).json()["deals"], [])

    def test_full_handshake_increments_both_histories(self) -> None:
        seed = self.client.get("/api/state", headers=BUYER).json()
        seller_done = _user(seed, "u_seller")["completedDeals"]
        buyer_done = _user(seed, "u_buyer")["completedDeals"]

        chat = self.client.post(
            "/api/listings/l1/messages",
            headers=BUYER,
            json={"text": "Can we meet at Junction Mawtin tomorrow 2pm?"},
        )
        self.assertEqual(chat.status_code, 200)
        self.assertTrue(
            any("Junction Mawtin" in m["text"] for m in chat.json()["messages"])
        )

        demo = self.client.post("/api/listings/l1/demo-chat", headers=BUYER)
        self.assertEqual(demo.status_code, 200)

        rated = self.client.post("/api/listings/l1/rate", headers=BUYER)
        self.assertEqual(rated.status_code, 200)
        body = rated.json()
        self.assertEqual(body["rateMeta"]["source"], "fixture")
        rating = body["ratings"]["l1"]
        self.assertEqual(rating["seller"]["score"], 81)
        self.assertEqual(rating["seller"]["verdict"], "trustworthy")
        self.assertEqual(rating["buyer"]["score"], 54)
        self.assertEqual(rating["buyer"]["verdict"], "caution")
        self.assertIn("seller", rating)
        self.assertIn("buyer", rating)
        self.assertIn("advice", rating)
        self.assertIn("adviceMy", rating)

        requested = self.client.post("/api/listings/l1/request", headers=BUYER)
        self.assertEqual(requested.status_code, 200)
        deal = _deal_for(requested.json(), "l1")
        self.assertEqual(deal["status"], "requested")
        self.assertIsNone(deal["meetupCode"])

        as_seller = self.client.post(f"/api/deals/{deal['id']}/approve", headers=SELLER)
        self.assertEqual(as_seller.status_code, 200)
        approved = _deal_for(as_seller.json(), "l1")
        self.assertEqual(approved["status"], "approved")
        self.assertRegex(approved["meetupCode"], r"^\d{6}$")

        wrong = self.client.post(
            f"/api/deals/{deal['id']}/confirm",
            headers=BUYER,
            json={"code": "000000"},
        )
        self.assertEqual(wrong.status_code, 400)
        still_open = self.client.get("/api/state", headers=BUYER).json()
        self.assertEqual(_deal_for(still_open, "l1")["status"], "approved")
        self.assertFalse(_listing(still_open, "l1")["sold"])

        done = self.client.post(
            f"/api/deals/{deal['id']}/confirm",
            headers=BUYER,
            json={"code": approved["meetupCode"]},
        )
        self.assertEqual(done.status_code, 200)
        final = done.json()
        self.assertEqual(_deal_for(final, "l1")["status"], "completed")
        self.assertTrue(_listing(final, "l1")["sold"])
        self.assertEqual(_user(final, "u_seller")["completedDeals"], seller_done + 1)
        self.assertEqual(_user(final, "u_buyer")["completedDeals"], buyer_done + 1)

    def test_deposit_chat_uses_risky_fixture(self) -> None:
        self.client.post(
            "/api/listings/l1/messages",
            headers=SELLER,
            json={"text": "Send a 50% deposit on KBZPay first, then I ship."},
        )
        rated = self.client.post("/api/listings/l1/rate", headers=BUYER)
        self.assertEqual(rated.status_code, 200)
        rating = rated.json()["ratings"]["l1"]
        self.assertEqual(rated.json()["rateMeta"]["source"], "fixture")
        self.assertEqual(rating["seller"]["score"], 28)
        self.assertEqual(rating["seller"]["verdict"], "not_trustworthy")
        self.assertEqual(rating["buyer"]["verdict"], "not_trustworthy")
        self.assertLess(rating["seller"]["score"], 81)
        self.assertLess(rating["buyer"]["score"], 54)

    def test_cancel_then_reset_restores_seed(self) -> None:
        requested = self.client.post("/api/listings/l1/request", headers=BUYER)
        deal = _deal_for(requested.json(), "l1")
        cancelled = self.client.post(f"/api/deals/{deal['id']}/cancel", headers=BUYER)
        self.assertEqual(cancelled.status_code, 200)
        self.assertEqual(_deal_for(cancelled.json(), "l1")["status"], "cancelled")
        self.assertGreater(_user(cancelled.json(), "u_buyer")["cancellations"], 2)

        restored = self.client.post("/api/reset", headers=BUYER).json()
        self.assertEqual(restored["deals"], [])
        self.assertFalse(_listing(restored, "l1")["sold"])
        self.assertEqual(_user(restored, "u_seller")["completedDeals"], 8)
        self.assertEqual(_user(restored, "u_buyer")["completedDeals"], 3)
        self.assertEqual(_user(restored, "u_buyer")["cancellations"], 2)
        self.assertEqual(restored["ratings"], {})


if __name__ == "__main__":
    unittest.main()
