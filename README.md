# Haydar Aulia Rahman — Portfolio & Production RAG AI Monorepo

[![AI Service CI/CD](https://github.com/Haydar13D/web-porto/actions/workflows/ai-ci-cd.yml/badge.svg)](https://github.com/Haydar13D/web-porto/actions/workflows/ai-ci-cd.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?logo=fastapi&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-Proxmox%20%2B%20Cloudflare-7B42BC?logo=terraform&logoColor=white)
![Prometheus](https://img.shields.io/badge/Observability-Prometheus%20%2B%20Grafana-E6522C?logo=prometheus&logoColor=white)

Flagship engineering portfolio monorepo combining an interactive **Next.js 16** web application with a self-hosted, production-grade **RAG AI Assistant (`ai-service`)** designed for low-spec **Proxmox VE** bare-metal homelab deployment.

Built to demonstrate end-to-end **AI Application Engineering**, **DevSecOps Guardrails**, **Observability**, **CI/CD**, and **Infrastructure as Code (IaC)**.

---

## System Architecture

```mermaid
flowchart LR
    Dev["git push main"] --> CI["GitHub Actions CI/CD\nRuff + Pytest (25 tests)"]
    CI --> GHCR["GHCR Docker Image"]
    GHCR -->|Watchtower Auto-Pull| VM["Proxmox VE Homelab VM"]

    Visitor["Recruiter / Visitor"] -->|HTTPS| Web["Next.js 16 Portfolio\n(Vercel)"]
    Web -->|HTTPS REST| CF["Cloudflare Tunnel"]
    CF --> API["FastAPI RAG API (:8000)"]

    subgraph VM ["Proxmox VE — Docker Compose Stack"]
        API --> Guard["4-Layer Guardrails\nRate Limit + Prompt-Injection + Sanitizer"]
        Guard --> Cache["Semantic Cache\nCosine >= 0.90 (~50ms hit)"]
        Cache -->|Miss| Chroma[("ChromaDB\nDynamic Threshold + Tag Boost")]
        Chroma --> LLM["4-Tier LLM Failover\nOpenRouter → Gemini → Groq → Ollama"]
        API -->|/metrics| Prom["Prometheus (:9090)"]
        Prom --> Graf["Grafana Dashboard (:3001)"]
    end
```

---

## Observability Preview (Prometheus + Grafana)

Auto-provisioned Grafana dashboard tracking real-time chat throughput, semantic cache hit rate, P95 latency, provider/status breakdown, and guardrail block reasons (`out_of_scope`, `llm_out_of_scope`, `prompt_injection`, `rate_limit`):

![Grafana RAG Observability Dashboard](docs/images/grafana-observability.png)

---

## Engineering Highlights

### 1. Frontend — Interactive Portfolio (`src/`)
- **Graphite + Warm Amber Design System**: Editorial dark theme built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.
- **3D Interactive Engineer Access Card**: Physics-based 3D tilt (`useMotionValue` / `useSpring`) with warm-amber specular sheen; flips 180° to run a live health ping against `ask-haydar-api` and launch the AI assistant.
- **Interactive System Topology Map**: Powered by `@xyflow/react` with an Architecture Inspector drawer detailing real production and homelab systems.
- **Bilingual AI Chat Widget (`AskHaydarWidget`)**: Connects to `NEXT_PUBLIC_CHATBOT_API_URL`, displays live response telemetry (`provider`, `cache`, `guardrail`, `latency ms`), and supports thumbs feedback (`POST /feedback`).

### 2. Backend — Production RAG AI Service (`ai-service/`)
- **Adaptive Retrieval**: ChromaDB + `paraphrase-multilingual-MiniLM-L12-v2` embeddings with Dynamic Distance Thresholds (`0.72` / `0.68` / `0.65`) and metadata tag weighting over verified portfolio markdown docs.
- **In-Memory Semantic Cache**: Cosine similarity (`>= 0.90`) serves semantically equivalent queries in `<50ms` with zero upstream LLM token cost.
- **4-Layer Guardrails**:
  1. Per-IP & per-session rate limiting
  2. Pre-LLM prompt-injection & jailbreak regex filter (bilingual EN/ID)
  3. Strict system-prompt grounding boundary
  4. Post-LLM response sanitizer (strips leaked paths/filenames)
- **4-Tier LLM Failover**: Automatic sequential fallback across `OpenRouter` → `Google Gemini` → `Groq` → `Ollama` (on-prem `qwen2.5:3b`) to eliminate single-vendor lock-in.
- **Low-Spec Homelab Optimization**: CPU-only PyTorch image, `OMP_NUM_THREADS=1`, container memory caps, and JSON log rotation.

### 3. Observability, CI/CD & IaC
- **Prometheus + Auto-Provisioned Grafana**: Exposes `/metrics` tracking request volume, latency histograms, semantic cache hit ratio, guardrail blocks, and LLM failover events.
- **Automated Testing & Red-Teaming**: 25 `pytest` tests covering API endpoints, retrieval thresholds, cache TTL, rate limits, and bilingual prompt-injection scenarios.
- **Monorepo CI/CD**: [`.github/workflows/ai-ci-cd.yml`](.github/workflows/ai-ci-cd.yml) triggers on `ai-service/**` changes to run `ruff`, `pytest`, and build/push Docker images to GitHub Container Registry (GHCR).
- **Infrastructure as Code**: Terraform definitions in [`ai-service/infra/`](ai-service/infra/) for provisioning the Proxmox VE VM (`bpg/proxmox`) and Cloudflare Tunnel DNS records.

---

## Monorepo Structure

```text
.
├── .github/workflows/
│   └── ai-ci-cd.yml               # Monorepo CI/CD: Ruff, Pytest, Docker build & push to GHCR
├── public/                        # Static assets & project screenshots
├── src/
│   ├── app/                       # Next.js 16 App Router (layout, page, globals.css)
│   ├── components/                # Hero, InteractiveIdCard, ArchitectureMap, AskHaydarWidget, etc.
│   └── data/portfolio.ts          # Structured portfolio content
├── ai-service/                    # Production RAG AI Backend (see ai-service/README.md)
│   ├── app/                       # FastAPI, Semantic Cache, Retriever, Guardrails, LLM Failover, Metrics
│   ├── docs/                      # Verified markdown knowledge base (YAML frontmatter)
│   ├── scripts/ingest.py          # ChromaDB ingestion pipeline
│   ├── tests/                     # 25 unit, retrieval & prompt-injection red-team tests
│   ├── monitoring/                # Prometheus config & auto-provisioned Grafana dashboard
│   ├── infra/                     # Terraform IaC (Proxmox VE + Cloudflare Tunnel)
│   ├── Dockerfile                 # CPU-only PyTorch, low-spec optimized container
│   └── docker-compose.yml         # Local stack + --profile prod (Cloudflared & Watchtower)
├── .env.example                   # Frontend environment template
└── package.json
```

---

## Quick Start (Local Development)

### 1. Start the AI Service (`ai-service/`)

```bash
cd ai-service
cp .env.example .env
# Add at least one API key (OPENROUTER_API_KEY, GEMINI_API_KEY, or GROQ_API_KEY)

docker compose up -d --build
```

Local service endpoints:
- **AI API & Built-in Demo UI**: `http://localhost:8000` (Swagger docs at `/docs`)
- **Prometheus**: `http://localhost:9090`
- **Grafana**: `http://localhost:3001` (`admin` / `admin`)

### 2. Start the Portfolio Frontend (Root)

```bash
cp .env.example .env.local
# Ensure NEXT_PUBLIC_CHATBOT_API_URL=http://localhost:8000

npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Verification & Testing

```bash
# Frontend lint & production build
npm run lint
npm run build

# AI Service lint & test suite (25 tests)
cd ai-service
ruff check app tests scripts
pytest -v
```

---

## Production Deployment

1. **AI Backend (Proxmox VE Homelab)**:
   Configure `ai-service/.env` (including `CLOUDFLARE_TUNNEL_TOKEN`) and start the production profile with Cloudflare Tunnel + Watchtower auto-updates:
   ```bash
   cd ai-service
   docker compose --profile prod up -d
   ```
2. **Frontend (Vercel)**:
   Import this repository on Vercel and set the environment variable:
   ```env
   NEXT_PUBLIC_CHATBOT_API_URL=https://ai.<your-domain>
   ```

---

## Author

**Haydar Aulia Rahman** — AI Infrastructure, Cloud & AI Application Engineer
- GitHub: [github.com/Haydar13D](https://github.com/Haydar13D)
- LinkedIn: [linkedin.com/in/haydar-aulia-rahman](https://linkedin.com/in/haydar-aulia-rahman)
- Email: `haydarr782@gmail.com`
