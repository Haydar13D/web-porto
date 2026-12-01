import time
from dataclasses import dataclass
from typing import List, Optional

import numpy as np


@dataclass
class CacheEntry:
    query: str
    embedding: np.ndarray
    answer: str
    created_at: float


class SemanticCache:
    """In-memory cosine similarity cache to serve repeated/similar queries in <50ms."""

    def __init__(self, similarity_threshold: float = 0.90, ttl_seconds: int = 3600, max_size: int = 200):
        self.similarity_threshold = similarity_threshold
        self.ttl_seconds = ttl_seconds
        self.max_size = max_size
        self._entries: List[CacheEntry] = []

    def _evict_expired(self) -> None:
        now = time.time()
        self._entries = [e for e in self._entries if (now - e.created_at) < self.ttl_seconds]

    @staticmethod
    def _cosine_similarity(vec_a: np.ndarray, vec_b: np.ndarray) -> float:
        denom = float(np.linalg.norm(vec_a) * np.linalg.norm(vec_b))
        if denom == 0.0:
            return 0.0
        return float(np.dot(vec_a, vec_b) / denom)

    def lookup(self, query_embedding: List[float]) -> Optional[tuple[str, float]]:
        self._evict_expired()
        if not self._entries:
            return None

        q_vec = np.asarray(query_embedding, dtype=np.float32)
        best_score = -1.0
        best_answer: Optional[str] = None

        for entry in self._entries:
            score = self._cosine_similarity(q_vec, entry.embedding)
            if score > best_score:
                best_score = score
                best_answer = entry.answer

        if best_answer is not None and best_score >= self.similarity_threshold:
            return best_answer, best_score
        return None

    def store(self, query: str, query_embedding: List[float], answer: str) -> None:
        self._evict_expired()
        if len(self._entries) >= self.max_size:
            self._entries.pop(0)
        self._entries.append(
            CacheEntry(
                query=query,
                embedding=np.asarray(query_embedding, dtype=np.float32),
                answer=answer,
                created_at=time.time(),
            )
        )

    def clear(self) -> None:
        self._entries.clear()
