"""Person B — deal handshake checkpoints.

Run from backend/:
    python -m unittest test_deals -v
"""

from __future__ import annotations

import unittest

import store

BUYER = "u_buyer"
SELLER = "u_seller"
PHONE = "l1"


def _buyer() -> dict:
    u = store.user(BUYER)
    assert u is not None
    return u


def _seller() -> dict:
    u = store.user(SELLER)
    assert u is not None
    return u


def _phone() -> dict:
    item = store.listing(PHONE)
    assert item is not None
    return item


class DealCheckpoints(unittest.TestCase):
    def setUp(self) -> None:
        store.reset()

    def _request(self) -> dict:
        deal = store.request_deal(BUYER, PHONE)
        self.assertIsNotNone(deal)
        assert deal is not None
        return deal

    def _approve(self, deal_id: str) -> dict:
        deal = store.approve_deal(SELLER, deal_id)
        self.assertIsNotNone(deal)
        assert deal is not None
        return deal

    # --- CP1 ---
    def test_cp1_seller_cannot_request_own_listing(self) -> None:
        self.assertIsNone(store.request_deal(SELLER, PHONE))
        self.assertEqual(store.snapshot()["deals"], [])

    # --- CP2 ---
    def test_cp2_cannot_request_sold_listing(self) -> None:
        deal = self._approve(self._request()["id"])
        self.assertIsNotNone(store.confirm_deal(deal["id"], deal["meetupCode"], BUYER))
        self.assertTrue(_phone()["sold"])
        self.assertIsNone(store.request_deal(BUYER, PHONE))

    # --- CP3 ---
    def test_cp3_approve_only_seller_and_only_from_requested(self) -> None:
        deal = self._request()
        self.assertIsNone(store.approve_deal(BUYER, deal["id"]))
        still = store.deal_for(PHONE, BUYER)
        self.assertIsNotNone(still)
        assert still is not None
        self.assertEqual(still["status"], "requested")
        self.assertIsNone(still["meetupCode"])

        approved = self._approve(deal["id"])
        self.assertEqual(approved["status"], "approved")
        self.assertIsNotNone(approved["meetupCode"])
        self.assertEqual(len(approved["meetupCode"]), 6)
        self.assertTrue(approved["meetupCode"].isdigit())

        self.assertIsNone(store.approve_deal(SELLER, deal["id"]))
        again = store.deal_for(PHONE, SELLER)
        self.assertIsNotNone(again)
        assert again is not None
        self.assertEqual(again["meetupCode"], approved["meetupCode"])

    # --- CP4 ---
    def test_cp4_wrong_code_does_not_complete(self) -> None:
        deal = self._approve(self._request()["id"])
        seller_before = _seller()["completedDeals"]
        buyer_before = _buyer()["completedDeals"]
        self.assertIsNone(store.confirm_deal(deal["id"], "000000", BUYER))
        live = store.deal_for(PHONE, BUYER)
        self.assertIsNotNone(live)
        assert live is not None
        self.assertEqual(live["status"], "approved")
        self.assertFalse(_phone()["sold"])
        self.assertEqual(_seller()["completedDeals"], seller_before)
        self.assertEqual(_buyer()["completedDeals"], buyer_before)

    # --- CP5 ---
    def test_cp5_confirm_only_when_approved(self) -> None:
        requested = self._request()
        self.assertIsNone(store.confirm_deal(requested["id"], "123456", BUYER))
        live = store.deal_for(PHONE, BUYER)
        self.assertIsNotNone(live)
        assert live is not None
        self.assertEqual(live["status"], "requested")

    # --- CP6 ---
    def test_cp6_confirm_bumps_both_histories_and_marks_sold(self) -> None:
        seller_before = _seller()["completedDeals"]
        buyer_before = _buyer()["completedDeals"]
        open_before = _buyer()["openRequests"]
        deal = self._approve(self._request()["id"])
        after_request = _buyer()["openRequests"]
        self.assertEqual(after_request, open_before + 1)

        done = store.confirm_deal(deal["id"], deal["meetupCode"], BUYER)
        self.assertIsNotNone(done)
        assert done is not None
        self.assertEqual(done["status"], "completed")
        self.assertTrue(_phone()["sold"])
        self.assertEqual(_seller()["completedDeals"], seller_before + 1)
        self.assertEqual(_buyer()["completedDeals"], buyer_before + 1)
        self.assertEqual(_buyer()["openRequests"], open_before)

        self.assertIsNone(store.confirm_deal(deal["id"], deal["meetupCode"], BUYER))

    # --- CP7 ---
    def test_cp7_cancel_only_requested_or_approved_not_completed(self) -> None:
        cancels_before = _buyer()["cancellations"]
        requested = self._request()
        cancelled = store.cancel_deal(requested["id"])
        self.assertIsNotNone(cancelled)
        assert cancelled is not None
        self.assertEqual(cancelled["status"], "cancelled")
        self.assertEqual(_buyer()["cancellations"], cancels_before + 1)
        self.assertIsNone(store.deal_for(PHONE, BUYER))
        self.assertIsNone(store.cancel_deal(requested["id"]))

        store.reset()
        approved = self._approve(self._request()["id"])
        self.assertIsNotNone(store.cancel_deal(approved["id"]))
        self.assertIsNone(store.deal_for(PHONE, BUYER))

        store.reset()
        done = self._approve(self._request()["id"])
        self.assertIsNotNone(store.confirm_deal(done["id"], done["meetupCode"], BUYER))
        self.assertIsNone(store.cancel_deal(done["id"]))
        self.assertTrue(_phone()["sold"])
        live = next(d for d in store.snapshot()["deals"] if d["id"] == done["id"])
        self.assertEqual(live["status"], "completed")

    # --- CP8 ---
    def test_cp8_only_buyer_confirms_meetup_key(self) -> None:
        deal = self._approve(self._request()["id"])
        self.assertIsNone(store.confirm_deal(deal["id"], deal["meetupCode"], SELLER))
        live = store.deal_for(PHONE, BUYER)
        self.assertIsNotNone(live)
        assert live is not None
        self.assertEqual(live["status"], "approved")
        self.assertFalse(_phone()["sold"])
        self.assertIsNotNone(store.confirm_deal(deal["id"], deal["meetupCode"], BUYER))
        self.assertTrue(_phone()["sold"])


if __name__ == "__main__":
    unittest.main()
