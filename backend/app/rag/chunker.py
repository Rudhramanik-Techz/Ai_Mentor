from app.config import settings


def chunk_pages(pages: list[dict], document: str) -> list[dict]:
    """Splits page text into overlapping word-count chunks.

    Each returned chunk carries its source document name, the page it
    started on, and a running chunk index so the frontend can cite sources.
    """
    chunk_size = settings.CHUNK_WORDS
    overlap = settings.CHUNK_OVERLAP_WORDS

    chunks = []
    chunk_index = 0

    for page in pages:
        words = page["text"].split()
        if not words:
            continue

        start = 0
        while start < len(words):
            end = min(start + chunk_size, len(words))
            chunk_text = " ".join(words[start:end])
            chunks.append(
                {
                    "text": chunk_text,
                    "document": document,
                    "page": page["page"],
                    "chunk_index": chunk_index,
                }
            )
            chunk_index += 1

            if end == len(words):
                break
            start = end - overlap

    return chunks
