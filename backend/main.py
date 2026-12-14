import os
import urllib.error
import urllib.request


class WordingGenerateRequest(BaseModel):
    eventTitle: str
    hostFamilyName: str
    traditionStyle: str
    visualStyle: str
    languages: list[str] = Field(default_factory=list)
    invocation: str = "none"
    greetingTone: Literal["warm_respectful", "minimalist_modern"] = "warm_respectful"
    functions: list[CelebrationFunction] = Field(default_factory=list)


def _invocation_header(invocation: str) -> str:
    mapping = {
        "bismillah": "In the Name of God, Most Gracious, Most Merciful",
        "ganesha": "With Auspicious Blessings & Mangalam",
        "grace": "In Grace, Joy & Peace",
    }
    return mapping.get(invocation, "")


def _fallback_wording(req: WordingGenerateRequest) -> dict:
    invocation_line = _invocation_header(req.invocation)
    headline = (
        "With Warmth & Family Blessings"
        if req.greetingTone == "warm_respectful"
        else "You Are Cordially Invited"
    )
    cities = ", ".join(sorted({fn.city.strip() for fn in req.functions if fn.city.strip()}))
    location_phrase = f" in {cities}" if cities else ""

    opening = (
        f"{req.hostFamilyName} warmly invites you and your family to share in the joy of "
        f"{req.eventTitle}{location_phrase} ({req.traditionStyle})."
        if req.greetingTone == "warm_respectful"
        else f"{req.hostFamilyName} invites you to {req.eventTitle}{location_phrase}."
    )

    function_lines = []
    for fn in req.functions:
        venue_part = fn.venueName.strip() or fn.city.strip() or "Venue details to follow"
        time_part = f"{fn.date} · {fn.startTime}–{fn.endTime}".strip(" ·")
        extra = f" — {fn.directions.strip()}" if fn.directions.strip() else ""
        function_lines.append(f"{fn.name}: {time_part} at {venue_part}{extra}")

    closing = (
        "Your presence and prayers will make our celebration complete."
        if req.greetingTone == "warm_respectful"
        else "We look forward to celebrating together."
    )

    return {
        "source": "template_fallback",
        "invocationLine": invocation_line,
        "headline": headline,
        "opening": opening,
        "functionLines": function_lines,
        "closing": closing,
    }


@app.post("/api/invitations/generate-wording")
def generate_wording(req: WordingGenerateRequest):
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return _fallback_wording(req)

    prompt = (
        "Write polite, culturally respectful event invitation wording as JSON with keys: "
        "invocationLine (string), headline (string), opening (string), "
        "functionLines (array of short strings), closing (string). "
        "Respect the chosen invocation strictly; if invocation is 'none', keep invocationLine empty.\n"
        f"Event Title: {req.eventTitle}\n"
        f"Host Family: {req.hostFamilyName}\n"
        f"Tradition Style: {req.traditionStyle}\n"
        f"Visual Style: {req.visualStyle}\n"
        f"Languages: {', '.join(req.languages) or 'English'}\n"
        f"Invocation: {req.invocation}\n"
        f"Tone: {req.greetingTone}\n"
        f"Functions: {json.dumps([fn.model_dump() for fn in req.functions])}"
    )

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash:generateContent?key={urllib.parse.quote(api_key)}"
    )
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }

    try:
        http_req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(http_req, timeout=12) as resp:
            raw = json.loads(resp.read().decode("utf-8"))
            text = (
                raw.get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text", "")
            )
            parsed = json.loads(text)
            return {
                "source": "gemini_free_tier",
                "invocationLine": str(parsed.get("invocationLine", "")),
                "headline": str(parsed.get("headline", "")),
                "opening": str(parsed.get("opening", "")),
                "functionLines": list(parsed.get("functionLines") or []),
                "closing": str(parsed.get("closing", "")),
            }
    except (urllib.error.URLError, TimeoutError, ValueError, KeyError):
        return _fallback_wording(req)