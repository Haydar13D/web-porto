import re
from pathlib import Path
from typing import Dict, List, Tuple

import chromadb
from sentence_transformers import SentenceTransformer

from app.config import CHROMA_DIR, COLLECTION_NAME, DOCS_DIR, EMBED_MODEL_NAME

CHUNK_SIZE = 800
CHUNK_OVERLAP = 150


def parse_frontmatter(content: str) -> Tuple[Dict[str, str], str]:
    """Extract simple YAML frontmatter (title, category, tags) and return (metadata, body)."""
    lines = content.splitlines()
    if len(lines) < 3 or lines[0].strip() != "---":
        return {}, content

    end_idx = -1
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end_idx = i
            break
    if end_idx == -1:
        return {}, content

    meta: Dict[str, str] = {}
    for line in lines[1:end_idx]:
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        clean_v = v.strip().strip("[]").replace('"', "").replace("'", "")
        meta[k.strip().lower()] = clean_v

    body = "\n".join(lines[end_idx + 1 :]).strip()
    return meta, body


def chunk_text(text: str, chunk_size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> List[str]:
    clean = re.sub(r"\n{3,}", "\n\n", text).strip()
    if len(clean) <= chunk_size:
        return [clean] if clean else []

    chunks: List[str] = []
    start = 0
    while start < len(clean):
        end = start + chunk_size
        chunks.append(clean[start:end].strip())
        if end >= len(clean):
            break
        start += chunk_size - overlap
    return [c for c in chunks if c]


def ingest_documents(docs_dir: Path = DOCS_DIR) -> int:
    md_files = sorted(docs_dir.glob("*.md"))
    if not md_files:
        print(f"No markdown files found in {docs_dir}")
        return 0

    all_docs: List[str] = []
    all_metas: List[Dict[str, str]] = []
    all_ids: List[str] = []

    for md_path in md_files:
        raw = md_path.read_text(encoding="utf-8")
        meta, body = parse_frontmatter(raw)
        chunks = chunk_text(body)
        for idx, chunk in enumerate(chunks):
            all_docs.append(chunk)
            all_metas.append(
                {
                    "title": meta.get("title", md_path.stem),
                    "category": meta.get("category", "portfolio"),
                    "tags": meta.get("tags", ""),
                    "source": md_path.name,
                }
            )
            all_ids.append(f"{md_path.stem}_chunk_{idx}")

    print(f"Loaded {len(md_files)} docs -> {len(all_docs)} chunks. Loading embedding model...")
    model = SentenceTransformer(EMBED_MODEL_NAME)
    embeddings = model.encode(all_docs, show_progress_bar=True).tolist()

    CHROMA_DIR.mkdir(parents=True, exist_ok=True)
    client = chromadb.PersistentClient(path=str(CHROMA_DIR))
    try:
        client.delete_collection(COLLECTION_NAME)
    except Exception:
        pass

    collection = client.get_or_create_collection(
        name=COLLECTION_NAME,
        metadata={"hnsw:space": "cosine"},
    )
    collection.add(ids=all_ids, documents=all_docs, metadatas=all_metas, embeddings=embeddings)
    print(f"Done! Stored {len(all_docs)} chunks in {CHROMA_DIR}")
    return len(all_docs)


if __name__ == "__main__":
    ingest_documents()
