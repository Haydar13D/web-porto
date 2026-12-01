from app.cache import SemanticCache
from app.retriever import calculate_metadata_boost, get_dynamic_threshold


def test_dynamic_threshold_adapts_to_query_length():
    assert get_dynamic_threshold("tech stack") == 0.72
    assert get_dynamic_threshold("apa pengalaman rag dan docker haydar") == 0.68
    assert (
        get_dynamic_threshold(
            "jelaskan secara detail bagaimana arsitektur ci cd dari github actions ke proxmox homelab"
        )
        == 0.65
    )


def test_metadata_boost_reduces_distance_on_keyword_match():
    meta = {
        "title": "Infrastruktur Homelab Proxmox",
        "category": "infrastructure",
        "tags": "proxmox, cloudflare tunnel, terraform, grafana",
    }
    original_dist = 0.70
    boosted = calculate_metadata_boost("proxmox grafana", meta, original_dist)
    assert boosted < original_dist
    assert round(original_dist - boosted, 2) == 0.08


def test_metadata_boost_no_change_when_unrelated():
    meta = {"title": "Kontak", "category": "contact", "tags": "email, linkedin"}
    assert calculate_metadata_boost("proxmox terraform", meta, 0.70) == 0.70


def test_semantic_cache_hit_and_miss():
    cache = SemanticCache(similarity_threshold=0.90, ttl_seconds=60)
    vec = [1.0, 0.0, 0.0]
    assert cache.lookup(vec) is None

    cache.store("tech stack", vec, "Python, FastAPI, Docker, Proxmox")
    hit = cache.lookup([0.99, 0.05, 0.0])
    assert hit is not None
    assert hit[0] == "Python, FastAPI, Docker, Proxmox"
    assert hit[1] >= 0.90

    # Orthogonal vector should miss
    assert cache.lookup([0.0, 1.0, 0.0]) is None
