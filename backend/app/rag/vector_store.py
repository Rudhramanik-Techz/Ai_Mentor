import uuid

import faiss
import numpy as np

from app.rag.embeddings import embed_texts


class VectorStore:
    """A simple in-memory FAISS vector store.

    Holds one flat inner-product index (embeddings are normalized, so inner
    product is equivalent to cosine similarity) plus parallel metadata and
    per-document bookkeeping so a single document's chunks can be removed by
    rebuilding the index from the remaining chunks.
    """

    def __init__(self, dimension: int = 384):
        self.dimension = dimension
        self.index = faiss.IndexFlatIP(dimension)
        self.metadata: list[dict] = []
        self.documents: dict[str, dict] = {}

    def add_documents(self, filename: str, chunks: list[dict]) -> dict:
        if not chunks:
            raise ValueError("No chunks to index.")

        texts = [c["text"] for c in chunks]
        embeddings = embed_texts(texts)
        if self.dimension != embeddings.shape[1]:
            self.dimension = embeddings.shape[1]

        document_id = str(uuid.uuid4())
        self.index.add(embeddings)

        for chunk in chunks:
            self.metadata.append(
                {
                    "document_id": document_id,
                    "document": filename,
                    "page": chunk["page"],
                    "chunk_index": chunk["chunk_index"],
                    "text": chunk["text"],
                }
            )

        doc_info = {
            "id": document_id,
            "filename": filename,
            "status": "indexed",
            "chunk_count": len(chunks),
        }
        self.documents[document_id] = doc_info
        return doc_info

    def search(self, query_embedding: np.ndarray, top_k: int) -> list[dict]:
        if self.index.ntotal == 0:
            return []

        query = np.expand_dims(query_embedding, axis=0)
        scores, indices = self.index.search(query, min(top_k, self.index.ntotal))

        results = []
        for score, idx in zip(scores[0], indices[0]):
            if idx == -1:
                continue
            entry = dict(self.metadata[idx])
            entry["score"] = float(score)
            results.append(entry)
        return results

    def list_documents(self) -> list[dict]:
        return list(self.documents.values())

    def remove_document(self, document_id: str) -> bool:
        if document_id not in self.documents:
            return False

        del self.documents[document_id]
        remaining = [m for m in self.metadata if m["document_id"] != document_id]
        self._rebuild(remaining)
        return True

    def clear(self) -> None:
        self.index = faiss.IndexFlatIP(self.dimension)
        self.metadata = []
        self.documents = {}

    def _rebuild(self, remaining_metadata: list[dict]) -> None:
        self.index = faiss.IndexFlatIP(self.dimension)
        self.metadata = []

        if not remaining_metadata:
            return

        texts = [m["text"] for m in remaining_metadata]
        embeddings = embed_texts(texts)
        self.index.add(embeddings)
        self.metadata = remaining_metadata


vector_store = VectorStore()
