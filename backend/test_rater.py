from __future__ import annotations

import json
import os
import unittest
from unittest.mock import patch

import rater


RATING = {
    "seller": {"score": 82, "verdict": "trustworthy", "flags": []},
    "buyer": {"score": 63, "verdict": "caution", "flags": []},
    "advice": "Meet in public.",
    "adviceMy": "Meet in public.",
}


class FakeResponse:
    status_code = 200

    def json(self) -> dict:
        return {
            "candidates": [
                {"content": {"parts": [{"text": json.dumps(RATING)}]}}
            ]
        }


class FakeClient:
    last_url = ""
    last_headers: dict = {}
    last_payload: dict = {}

    def __init__(self, timeout: float):
        self.timeout = timeout

    def __enter__(self) -> "FakeClient":
        return self

    def __exit__(self, *args: object) -> None:
        return None

    def post(self, url: str, headers: dict, json: dict) -> FakeResponse:
        type(self).last_url = url
        type(self).last_headers = headers
        type(self).last_payload = json
        return FakeResponse()


class RateDealTests(unittest.TestCase):
    def setUp(self) -> None:
        FakeClient.last_url = ""
        FakeClient.last_headers = {}
        FakeClient.last_payload = {}

    @patch("rater.httpx.Client", FakeClient)
    def test_uses_gemini_36_flash_and_supported_generation_config(self) -> None:
        env = {"GEMINI_API_KEY": "test-key", "GEMINI_MODEL": "gemini-3.6-flash"}
        with patch.dict(os.environ, env, clear=False):
            rating, source = rater.rate_deal({"messages": []})

        self.assertEqual(source, "gemini")
        self.assertEqual(rating, RATING)
        self.assertIn("/models/gemini-3.6-flash:generateContent", FakeClient.last_url)
        self.assertNotIn("test-key", FakeClient.last_url)
        self.assertEqual(FakeClient.last_headers, {"x-goog-api-key": "test-key"})
        self.assertEqual(
            FakeClient.last_payload["generationConfig"],
            {"responseMimeType": "application/json"},
        )

    @patch("rater.httpx.Client", FakeClient)
    def test_reads_model_from_environment_at_request_time(self) -> None:
        with patch.dict(
            os.environ,
            {"GEMINI_API_KEY": "test-key", "GEMINI_MODEL": "runtime-model"},
            clear=False,
        ):
            _, source = rater.rate_deal({"messages": []})

        self.assertEqual(source, "gemini")
        self.assertIn("/models/runtime-model:generateContent", FakeClient.last_url)

    def test_falls_back_without_api_key(self) -> None:
        with patch.dict(os.environ, {}, clear=True):
            rating, source = rater.rate_deal({"messages": []})

        self.assertEqual(source, "fixture")
        self.assertIn("seller", rating)
        self.assertIn("buyer", rating)

    def test_no_deposit_needed_stays_trustworthy_fixture(self) -> None:
        from fixtures import fixture_from_messages

        rating = fixture_from_messages(
            "Junction Mawtin food court, tomorrow 2pm. No deposit needed — we confirm the meetup code."
        )
        self.assertEqual(rating["seller"]["score"], 81)
        self.assertEqual(rating["seller"]["verdict"], "trustworthy")
        self.assertEqual(rating["buyer"]["verdict"], "caution")

    def test_deposit_first_uses_risky_fixture(self) -> None:
        from fixtures import fixture_from_messages

        rating = fixture_from_messages("Send a 50% deposit on KBZPay first.")
        self.assertEqual(rating["seller"]["score"], 28)
        self.assertEqual(rating["seller"]["verdict"], "not_trustworthy")


if __name__ == "__main__":
    unittest.main()
