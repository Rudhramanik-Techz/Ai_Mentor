import re

import pymupdf as fitz


class PdfExtractionError(Exception):
    pass


def _clean_text(text: str) -> str:
    text = text.replace("\x00", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract_pages(file_bytes: bytes) -> list[dict]:
    """Returns a list of {"page": int, "text": str} for each non-empty page."""
    try:
        doc = fitz.open(stream=file_bytes, filetype="pdf")
    except Exception as exc:
        raise PdfExtractionError("The file could not be opened as a PDF.") from exc

    if doc.page_count == 0:
        raise PdfExtractionError("The PDF has no pages.")

    pages = []
    for page_number in range(doc.page_count):
        try:
            raw_text = doc.load_page(page_number).get_text("text")
        except Exception:
            continue
        cleaned = _clean_text(raw_text)
        if cleaned:
            pages.append({"page": page_number + 1, "text": cleaned})

    doc.close()

    if not pages:
        raise PdfExtractionError(
            "No extractable text was found in this PDF (it may be scanned/image-only)."
        )

    return pages
