from app.config import settings
from app.rag.embeddings import embed_query
from app.rag.vector_store import vector_store


def retrieve(question: str, top_k: int | None = None) -> list[dict]:
    """Embeds the question and returns the most relevant chunks above the
    minimum relevance threshold, most relevant first."""
    query_embedding = embed_query(question)
    results = vector_store.search(query_embedding, top_k or settings.TOP_K)
    return [r for r in results if r["score"] >= settings.MIN_RELEVANCE_SCORE]


def format_context(chunks: list[dict]) -> str:
    parts = []
    for chunk in chunks:
        parts.append(
            f"[Source: {chunk['document']}, page {chunk['page']}]\n{chunk['text']}"
        )
    return "\n\n---\n\n".join(parts)


def sources_from_chunks(chunks: list[dict]) -> list[dict]:
    seen = set()
    sources = []
    for chunk in chunks:
        key = (chunk["document"], chunk["page"])
        if key in seen:
            continue
        seen.add(key)
        sources.append(
            {
                "document": chunk["document"],
                "page": chunk["page"],
                "chunk_index": chunk["chunk_index"],
            }
        )
    return sources
