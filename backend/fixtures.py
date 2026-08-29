DEMO_RATE = {
    "seller": {
        "score": 81,
        "verdict": "trustworthy",
        "flags": [
            {
                "id": "completed_deals",
                "polarity": "positive",
                "severity": "low",
                "message": "8 completed meetups with only 1 failed deal.",
            },
            {
                "id": "public_meet",
                "polarity": "positive",
                "severity": "low",
                "message": "Offered a public mall food court for handover.",
            },
            {
                "id": "no_deposit",
                "polarity": "positive",
                "severity": "low",
                "message": "No deposit or off-app wallet pressure in this chat.",
            },
        ],
    },
    "buyer": {
        "score": 54,
        "verdict": "caution",
        "flags": [
            {
                "id": "cancel_rate",
                "polarity": "negative",
                "severity": "medium",
                "message": "2 cancellations after approve in past history.",
            },
            {
                "id": "no_show",
                "polarity": "negative",
                "severity": "medium",
                "message": "1 recorded no-show. Confirm time before you travel.",
            },
            {
                "id": "fair_chat",
                "polarity": "positive",
                "severity": "low",
                "message": "This chat is polite and asks about the real item.",
            },
        ],
    },
    "advice": "Meet in public. Do not send a deposit. Confirm the meetup code before handing over the item.",
    "adviceMy": "လူစည်ကားရာမှာ တွေ့ပါ။ စရံ မပို့ပါနှင့်။ ပစ္စည်းမပေးခင် meetup code ကို အတည်ပြုပါ။",
}

RISKY_RATE = {
    "seller": {
        "score": 28,
        "verdict": "not_trustworthy",
        "flags": [
            {
                "id": "deposit_first",
                "polarity": "negative",
                "severity": "high",
                "message": "Asked for a deposit or off-app payment before meeting.",
            },
            {
                "id": "refuse_public",
                "polarity": "negative",
                "severity": "high",
                "message": "Avoids a public meetup or pushes a courier-only handover.",
            },
        ],
    },
    "buyer": {
        "score": 35,
        "verdict": "not_trustworthy",
        "flags": [
            {
                "id": "pressure",
                "polarity": "negative",
                "severity": "high",
                "message": "Chat shows urgency, shipping-first, or pay-later pressure.",
            }
        ],
    },
    "advice": "Walk away. Do not send money or a code to a courier. Public meetup only, or no deal.",
    "adviceMy": "ဒီအပေးအယူကို ရပ်ပါ။ ပိုက်ဆံ မပို့ပါနှင့်။ လူစည်ကားရာမှာ မတွေ့ရင် မရောင်းပါနှင့်။",
}

import re

RISK_RE = re.compile(
    r"deposit|kbzpay|kbz pay|wave|courier|ship first|pay first|50%|saram|စရံ|ပို့ပေး",
    re.I,
)
SAFE_RE = re.compile(r"junction|mall|food court|public|tomorrow|2\s?pm|တွေ့", re.I)
# Demo chat says "No deposit needed" — that must not look like a deposit scam.
NEGATED_DEPOSIT_RE = re.compile(
    r"no deposit(?: needed)?|without (?:a )?deposit|don'?t (?:need|send) a deposit",
    re.I,
)


def fixture_from_messages(text: str) -> dict:
    cleaned = NEGATED_DEPOSIT_RE.sub(" ", text or "")
    if RISK_RE.search(cleaned):
        return RISKY_RATE
    if SAFE_RE.search(cleaned):
        return DEMO_RATE
    return DEMO_RATE
