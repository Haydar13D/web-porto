# 🤖 Ask Haydar AI — Production-Grade RAG Portfolio Assistant

> Interactive AI Portfolio Assistant built with **FastAPI**, **ChromaDB**, **Semantic Cache**, **4-Layer Guardrails**, **Multi-Provider LLM Failover**, **Prometheus + Grafana Observability**, **GitHub Actions CI/CD**, **Terraform (IaC)**, and **Proxmox Homelab + Cloudflare Tunnel** deployment.

---

## 🏗️ Production Architecture

```mermaid
flowchart LR
    Dev[git push main] --> CI[GitHub Actions CI\nRuff + Pytest + Injection Tests]
    CI --> GHCR[GHCR Docker Image]
    GHCR -->|Watchtower Auto-Pull| Proxmox[Proxmox VE Homelab VM]

    User[Recruiter / Visitor] -->|HTTPS| CF[Cloudflare Tunnel]
    CF --> API[FastAPI RAG API]

    subgraph Proxmox VM [Docker Compose Stack]
        API --> Guard[4-Layer Guardrails\nRate Limit + Injection + Sanitizer]
        Guard --> Cache[Semantic Cache\nCosine >= 0.90 <50ms]
        Cache -->|Miss| Chroma[(ChromaDB\nDynamic Threshold + Tag Boost)]
        Chroma --> LLM[LLM Failover Chain\nOpenRouter → Gemini → Groq → Ollama]
        API -->|/metrics| Prom[Prometheus]
        Prom --> Graf[Grafana Dashboard]
    end
```

---

## ✨ Key Engineering Highlights

| Capability | Implementation |
|---|---|
| **Semantic Cache** | In-memory cosine similarity cache (`>= 0.90`) serving repeated/similar queries in `<50ms` with zero LLM token cost |
| **Adaptive RAG** | Dynamic Distance Threshold (`0.72` short / `0.68` medium / `0.65` long) + Metadata Tags Weighting (`-0.04` to `-0.10` boost) |
| **4-Layer Guardrails** | Rate & Session Limiter → Pre-LLM Prompt Injection Filter → System Prompt Boundary → Response Path/Filename Sanitizer |
| **Multi-Provider Failover** | Automatic sequential failover: `OpenRouter` → `Google Gemini` → `Groq` → `Ollama` |
| **Observability** | Prometheus `/metrics` (`rag_chat_requests_total`, `rag_chat_latency_seconds`, `rag_semantic_cache_events_total`, `rag_guardrail_blocks_total`, `rag_llm_failover_total`) + Grafana |
| **CI/CD & IaC** | GitHub Actions (`ruff` + `pytest` + GHCR push), Watchtower auto-deploy on Proxmox, Cloudflare Tunnel HTTPS, and Terraform (`infra/`) |

---

## 🚀 Quick Start (Local)

```bash
cp .env.example .env
# Isi OPENROUTER_API_KEY (atau GEMINI_API_KEY / GROQ_API_KEY) di .env

# Jalankan stack lengkap (API + Prometheus + Grafana)
docker compose up -d --build
```

- **Chat UI**: `http://localhost:8000`
- **Swagger API Docs**: `http://localhost:8000/docs`
- **Prometheus**: `http://localhost:9090`
- **Grafana**: `http://localhost:3001` (`admin` / `admin`)

### Production Deploy di Proxmox Homelab
```bash
# Aktifkan Cloudflare Tunnel + Watchtower auto-deploy
docker compose --profile prod up -d
```

---

## 🧪 Automated Testing & Linting

```bash
ruff check app tests scripts
pytest -v
```

Test suite mencakup:
- FastAPI endpoints (`/health`, `/metrics`, `/chat`, `/feedback`)
- Semantic Cache hit/miss & TTL behavior
- Dynamic Distance Threshold & Metadata Tags Weighting
- Prompt Injection Red-Teaming (7+ skenario bahasa Inggris & Indonesia) + Response Sanitizer + Rate Limiter

---

## 📁 Project Structure

```text
ask-haydar-ai/
├── app/                   # FastAPI app, Semantic Cache, Retriever, Guardrails, LLM Failover, Metrics
├── scripts/ingest.py      # Markdown frontmatter parser & ChromaDB indexer
├── docs/                  # Portfolio Knowledge Base (.md)
├── tests/                 # Pytest unit, guardrail & prompt injection tests
├── monitoring/            # Prometheus & Grafana provisioning configs
├── infra/                 # Terraform IaC (Proxmox VE VM + Cloudflare DNS)
├── .github/workflows/     # GitHub Actions CI/CD pipeline
├── Dockerfile             # Low-spec optimized container (OMP_NUM_THREADS=1)
└── docker-compose.yml     # Full stack + prod profile (Cloudflared + Watchtower)
```
