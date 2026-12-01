import re
from typing import Any, List, Optional, Tuple

from app.config import CHROMA_DIR, COLLECTION_NAME, EMBED_MODEL_NAME, TOP_K


def get_dynamic_threshold(query: str) -> float:
    """Adaptive cosine distance threshold based on query length."""
    words = [w for w in re.split(r"\s+", query.strip()) if len(w) > 1]
    if len(words) <= 3:
        return 0.72
    if len(words) <= 7:
        return 0.68
    return 0.65


def calculate_metadata_boost(query: str, meta: Optional[dict], current_dist: float) -> float:
    """Apply a distance discount when significant query keywords match document tags/title/category."""
    if not meta:
        return current_dist

    stop_words = {
        "apa",
        "bagaimana",
        "gimana",
        "cara",
        "di",
        "ke",
        "dari",
        "dan",
        "atau",
        "yang",
        "ini",
        "itu",
        "ada",
        "bisa",
        "what",
        "how",
        "is",
        "are",
        "the",
        "of",
        "to",
        "in",
    }
    query_words = set(re.findall(r"\w+", query.lower()))
    significant_words = query_words - stop_words or query_words

    combined_meta = " ".join(
        str(meta.get(field, "")).lower() for field in ("tags", "title", "category")
    )
    meta_words = set(re.findall(r"\w+", combined_meta))

    overlap = significant_words.intersection(meta_words)
    if overlap:
        bonus = min(0.10, len(overlap) * 0.04)
        return max(0.0, current_dist - bonus)
    return current_dist


class PortfolioRetriever:
    """Lazy-loaded ChromaDB + SentenceTransformer retriever."""

    def __init__(self) -> None:
        self._embed_model: Any = None
        self._chroma_client: Any = None

    def _ensure_loaded(self) -> None:
        if self._embed_model is None:
            from sentence_transformers import SentenceTransformer

            self._embed_model = SentenceTransformer(EMBED_MODEL_NAME)
        if self._chroma_client is None:
            import chromadb

            self._chroma_client = chromadb.PersistentClient(path=str(CHROMA_DIR))

    def embed_query(self, query: str) -> List[float]:
        self._ensure_loaded()
        return self._embed_model.encode([query]).tolist()[0]

    def retrieve(
        self, query: str, query_embedding: Optional[List[float]] = None, k: int = TOP_K
    ) -> Tuple[List[Tuple[str, dict]], float]:
        self._ensure_loaded()
        try:
            collection = self._chroma_client.get_collection(COLLECTION_NAME)
        except Exception:
            return [], 1.0

        emb = query_embedding if query_embedding is not None else self.embed_query(query)
        results = collection.query(
            query_embeddings=[emb],
            n_results=k,
            include=["documents", "metadatas", "distances"],
        )

        docs = results.get("documents", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0]
        distances = results.get("distances", [[]])[0] if "distances" in results else [1.0] * len(docs)

        threshold = get_dynamic_threshold(query)
        min_distance = min(distances) if distances else 1.0

        scored = []
        for doc, meta, dist in zip(docs, metadatas, distances):
            boosted = calculate_metadata_boost(query, meta, dist)
            if boosted <= threshold:
                scored.append((doc, meta or {}, boosted))

        scored.sort(key=lambda item: item[2])
        return [(doc, meta) for doc, meta, _ in scored], min_distance
