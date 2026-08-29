from __future__ import annotations

import json
import os

import httpx

from fixtures import fixture_from_messages

DEFAULT_MODEL = "gemini-3.6-flash"
TIMEOUT = 20.0

PROMPT = """You are SecondSight, a trust chaperone for Myanmar second-hand meetups.
Rate BOTH people for this deal. Scores 0-100. Verdict must be trustworthy | caution | not_trustworthy.
Every score change needs a flag. Do not invent crimes. This is decision support, not KYC.

Seller factors: completed vs failed deals, ratings, no-shows, item-not-as-described, deposit/off-app pressure, refuse public meetup, listing vs chat mismatch, dodging time/place.
Buyer factors: cancel-after-approve, no-shows, ghosting, abuse, ship-first/pay-later, refuse public meetup, many open requests / few completions, this chat.
Deal: did they agree a public place and time? Never treat "ok I'll buy" as success.

Return ONLY JSON:
{{
  "seller": {{ "score": number, "verdict": "...", "flags": [{{ "id": "...", "polarity": "positive"|"negative", "severity": "high"|"medium"|"low", "message": "..." }}] }},
  "buyer": {{ "score": number, "verdict": "...", "flags": [ ... ] }},
  "advice": "English, 1-2 sentences",
  "adviceMy": "Burmese, 1-2 sentences"
}}

DATA:
{data}
"""


def _extract_json(text: str) -> dict | None:
    start = text.find("{")
    end = text.rfind("}")
    if start < 0 or end <= start:
        return None
    try:
        parsed = json.loads(text[start : end + 1])
    except json.JSONDecodeError:
        return None
    if not isinstance(parsed.get("seller"), dict) or not isinstance(parsed.get("buyer"), dict):
        return None
    if not isinstance(parsed["seller"].get("score"), (int, float)):
        return None
    if not isinstance(parsed["buyer"].get("score"), (int, float)):
        return None
    return parsed


def rate_deal(body: dict) -> tuple[dict, str]:
    joined = "\n".join(m.get("text", "") for m in body.get("messages") or [])
    fallback = fixture_from_messages(joined)
    key = os.getenv("GEMINI_API_KEY")
    if not key:
        return fallback, "fixture"

    # Read this at request time so values loaded from .env after module import,
    # as well as deployment environment changes, are respected.
    model = os.getenv("GEMINI_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    payload = {
        "contents": [{"role": "user", "parts": [{"text": PROMPT.format(data=json.dumps(body))}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }
    try:
        with httpx.Client(timeout=TIMEOUT) as client:
            res = client.post(url, headers={"x-goog-api-key": key}, json=payload)
        if res.status_code >= 400:
            return fallback, "fixture"
        data = res.json()
        text = (
            data.get("candidates", [{}])[0]
            .get("content", {})
            .get("parts", [{}])[0]
            .get("text", "")
        )
        parsed = _extract_json(text)
        if not parsed:
            return fallback, "fixture"
        return parsed, "gemini"
    except Exception:
        return fallback, "fixture"
