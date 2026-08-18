import httpx

from app.config import settings


class GroqConfigError(Exception):
    pass


class GroqRequestError(Exception):
    pass


class GroqRateLimitError(Exception):
    pass


async def send_chat(messages: list[dict], temperature: float = 0.6, max_tokens: int = 1400) -> str:
    if not settings.GROQ_API_KEY:
        raise GroqConfigError(
            "GROQ_API_KEY is not configured on the backend. Add it to backend/.env."
        )

    payload = {
        "model": settings.GROQ_MODEL,
        "messages": messages,
        "temperature": temperature,
        "max_tokens": max_tokens,
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {settings.GROQ_API_KEY}",
    }

    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(settings.GROQ_ENDPOINT, json=payload, headers=headers)
    except httpx.RequestError as exc:
        raise GroqRequestError("Unable to reach the Groq API. Please try again.") from exc

    if response.status_code == 429:
        raise GroqRateLimitError("AI request limit reached. Please try again shortly.")

    if response.status_code != 200:
        raise GroqRequestError("The AI mentor is temporarily unavailable. Please try again.")

    try:
        data = response.json()
        text = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, ValueError) as exc:
        raise GroqRequestError("Received an unexpected response from the AI mentor.") from exc

    if not text:
        raise GroqRequestError("Received an empty response from the AI mentor.")

    return text
