"""Google Decisions REST adapter, using the standard library."""
import json
import math
import urllib.request
import urllib.error
from http.client import HTTPException

ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/decisions"

class Unavailable(Exception):
    """Sanitized provider failure, safe to print and record."""


def evaluate(key, model, blocks, questions):
    try:
        return _request(key, model, blocks, questions)
    except urllib.error.HTTPError as exc:
        raise Unavailable(f"Gemini Decisions unavailable (HTTP {exc.code})") from None
    except (OSError, HTTPException) as exc:
        raise Unavailable("Gemini Decisions network or timeout error") from None
    except (ValueError, TypeError, KeyError, AttributeError, OverflowError):
        raise Unavailable("Invalid or incomplete Gemini Decisions response") from None


def _request(key, model, blocks, questions):
    payload = {"model": model, "input": blocks, "questions": questions}
    request = urllib.request.Request(ENDPOINT, data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": key}, method="POST")
    with urllib.request.urlopen(request, timeout=30) as response:
        result = json.load(response)
    answers = {}
    for name in questions:
        answer = result["answers"][name]
        score, confidence = float(answer["noul"]), float(answer["confidence"])
        if answer.get("type") != "noul" or not all(math.isfinite(x) and 0 <= x <= 1 for x in (score, confidence)):
            raise ValueError("Invalid probability returned by Decisions API")
        answers[name] = {"probability_yes": score, "confidence": confidence}
    return answers
