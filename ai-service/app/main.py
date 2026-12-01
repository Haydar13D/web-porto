import datetime
import json
import time
import uuid
from typing import Optional

from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from prometheus_client import CONTENT_TYPE_LATEST, generate_latest
from pydantic import BaseModel

from app.cache import SemanticCache
from app.config import (
    GITHUB_URL,
    LINKEDIN_URL,
    LOG_DIR,
    LOG_FILE,
    MAX_INPUT_CHARACTERS,
    SEMANTIC_CACHE_THRESHOLD,
    SEMANTIC_CACHE_TTL_SECONDS,
)
from app.guardrails import (
    GuardrailManager,
    get_out_of_scope_message,
    is_greeting,
    is_identity_question,
    is_prompt_injection,
    sanitize_response,
)
from app.llm import generate_answer
from app.metrics import (
    CHAT_LATENCY_SECONDS,
    CHAT_REQUESTS_TOTAL,
    GUARDRAIL_BLOCKS_TOTAL,
    SEMANTIC_CACHE_EVENTS,
)
from app.retriever import PortfolioRetriever

app = FastAPI(
    title="Ask Haydar AI — Production RAG Portfolio API",
    version="1.0.0",
    description="Interactive Portfolio AI Assistant with Semantic Cache, 4-Layer Guardrails, Multi-Provider LLM Failover, and Prometheus Observability.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

guardrails = GuardrailManager()
semantic_cache = SemanticCache(
    similarity_threshold=SEMANTIC_CACHE_THRESHOLD,
    ttl_seconds=SEMANTIC_CACHE_TTL_SECONDS,
)
retriever = PortfolioRetriever()


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    message_id: str
    answer: str
    provider: str
    cache_hit: bool = False
    latency_ms: float


class FeedbackRequest(BaseModel):
    message_id: str
    rating: str  # "up" | "down"


def _log_event(entry: dict) -> None:
    try:
        LOG_DIR.mkdir(parents=True, exist_ok=True)
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except Exception:
        pass


@app.get("/", response_class=HTMLResponse)
async def root_ui() -> str:
    return f"""
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>Ask Haydar AI</title>
      <style>
        body {{ font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; background: #0f172a; color: #e2e8f0; }}
        h1 {{ color: #38bdf8; margin-bottom: .25rem; }}
        .meta {{ color: #94a3b8; font-size: .9rem; margin-bottom: 1.5rem; }}
        #chat {{ border: 1px solid #334155; border-radius: 12px; padding: 1rem; min-height: 320px; max-height: 460px; overflow-y: auto; background: #1e293b; }}
        .msg {{ margin: .75rem 0; padding: .75rem 1rem; border-radius: 10px; white-space: pre-wrap; }}
        .user {{ background: #0284c7; color: #fff; margin-left: 15%; }}
        .bot {{ background: #334155; color: #f8fafc; margin-right: 10%; }}
        .badge {{ font-size: .75rem; color: #94a3b8; margin-top: .35rem; }}
        form {{ display: flex; gap: .5rem; margin-top: 1rem; }}
        input {{ flex: 1; padding: .75rem; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #fff; }}
        button {{ padding: .75rem 1.25rem; border-radius: 8px; border: none; background: #38bdf8; color: #0f172a; font-weight: 600; cursor: pointer; }}
      </style>
    </head>
    <body>
      <h1>Ask Haydar AI</h1>
      <div class="meta">Production RAG Portfolio Assistant &bull; <a href="{GITHUB_URL}" style="color:#38bdf8">GitHub</a> &bull; <a href="{LINKEDIN_URL}" style="color:#38bdf8">LinkedIn</a> &bull; <a href="/docs" style="color:#38bdf8">Swagger Docs</a></div>
      <div id="chat"><div class="msg bot">Halo! Tanya apa saja tentang pengalaman AI Engineering, project RAG, atau Homelab Proxmox Haydar.</div></div>
      <form id="f"><input id="q" placeholder="Contoh: Apa tech stack dan pengalaman RAG Haydar?" required /><button type="submit">Kirim</button></form>
      <script>
        const chat = document.getElementById('chat');
        document.getElementById('f').addEventListener('submit', async (e) => {{
          e.preventDefault();
          const input = document.getElementById('q');
          const text = input.value.trim();
          if (!text) return;
          chat.innerHTML += `<div class="msg user">${{text}}</div>`;
          input.value = '';
          const res = await fetch('/chat', {{ method: 'POST', headers: {{ 'Content-Type': 'application/json' }}, body: JSON.stringify({{ message: text }}) }});
          const data = await res.json();
          chat.innerHTML += `<div class="msg bot">${{data.answer}}<div class="badge">provider: ${{data.provider}} | cache: ${{data.cache_hit}} | ${{data.latency_ms}}ms</div></div>`;
          chat.scrollTop = chat.scrollHeight;
        }});
      </script>
    </body>
    </html>
    """


@app.get("/health")
async def health() -> dict:
    return {"status": "ok", "service": "ask-haydar-ai"}


@app.get("/metrics")
async def metrics() -> Response:
    return Response(content=generate_latest(), media_type=CONTENT_TYPE_LATEST)


@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest, request: Request) -> ChatResponse:
    start = time.perf_counter()
    message_id = str(uuid.uuid4())
    user_msg = req.message.strip()
    client_ip = request.client.host if request.client else "unknown"

    def finalize(answer: str, provider: str, status: str, cache_hit: bool = False) -> ChatResponse:
        elapsed = time.perf_counter() - start
        CHAT_LATENCY_SECONDS.observe(elapsed)
        CHAT_REQUESTS_TOTAL.labels(status=status, provider=provider).inc()
        _log_event(
            {
                "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                "message_id": message_id,
                "query": user_msg,
                "status": status,
                "provider": provider,
                "cache_hit": cache_hit,
                "latency_ms": round(elapsed * 1000, 2),
            }
        )
        return ChatResponse(
            message_id=message_id,
            answer=answer,
            provider=provider,
            cache_hit=cache_hit,
            latency_ms=round(elapsed * 1000, 2),
        )

    # 1. Input length guardrail
    if not user_msg or len(user_msg) > MAX_INPUT_CHARACTERS:
        GUARDRAIL_BLOCKS_TOTAL.labels(reason="input_length").inc()
        return finalize(
            f"Pesan harus diisi dan maksimal {MAX_INPUT_CHARACTERS} karakter ya.",
            "guardrail",
            "blocked",
        )

    # 2. Rate & session limit guardrail
    allowed, block_msg, reason = guardrails.check_rate_and_session(client_ip)
    if not allowed and block_msg:
        GUARDRAIL_BLOCKS_TOTAL.labels(reason=reason or "limit").inc()
        return finalize(block_msg, "guardrail", "blocked")

    # 3. Prompt injection guardrail (Layer 1)
    if is_prompt_injection(user_msg):
        GUARDRAIL_BLOCKS_TOTAL.labels(reason="prompt_injection").inc()
        return finalize(
            "Permintaan tersebut diblokir oleh sistem keamanan. Silakan tanyakan hal seputar profil & portofolio teknis Haydar.",
            "guardrail_injection",
            "blocked",
        )

    # 4. Rule engine (Greeting & Identity)
    if is_greeting(user_msg):
        return finalize(
            "Halo! Saya Ask Haydar AI. Silakan tanya tentang pengalaman AI/RAG, DevOps/Cloud, atau homelab Proxmox Haydar!",
            "rule_engine",
            "ok",
        )

    if is_identity_question(user_msg):
        return finalize(
            "Saya Ask Haydar AI — asisten portofolio berbasis RAG (FastAPI + ChromaDB + Semantic Cache + Prometheus) yang berjalan di Proxmox Homelab Haydar.",
            "rule_engine",
            "ok",
        )

    # 5. Semantic Cache Lookup (<50ms instant hit)
    query_embedding: Optional[list[float]] = None
    try:
        query_embedding = retriever.embed_query(user_msg)
        cached = semantic_cache.lookup(query_embedding)
        if cached is not None:
            cached_answer, _score = cached
            SEMANTIC_CACHE_EVENTS.labels(event="hit").inc()
            return finalize(cached_answer, "semantic_cache", "ok", cache_hit=True)
        SEMANTIC_CACHE_EVENTS.labels(event="miss").inc()
    except Exception:
        SEMANTIC_CACHE_EVENTS.labels(event="error").inc()

    # 6. Vector Retrieval + Dynamic Threshold + Metadata Weighting
    chunks, _min_dist = retriever.retrieve(user_msg, query_embedding=query_embedding)
    if not chunks:
        GUARDRAIL_BLOCKS_TOTAL.labels(reason="out_of_scope").inc()
        return finalize(get_out_of_scope_message(), "rag_filter", "refused")

    # 7. Multi-Provider LLM Failover
    raw_answer, provider = generate_answer(user_msg, chunks)
    if "MAAF_OUT_OF_SCOPE" in raw_answer:
        GUARDRAIL_BLOCKS_TOTAL.labels(reason="llm_out_of_scope").inc()
        return finalize(get_out_of_scope_message(), provider, "refused")

    clean_answer = sanitize_response(raw_answer)

    # Store successful answer in Semantic Cache
    if query_embedding is not None and provider != "fallback_error":
        semantic_cache.store(user_msg, query_embedding, clean_answer)

    return finalize(clean_answer, provider, "ok")


@app.post("/feedback")
async def feedback(req: FeedbackRequest) -> dict:
    if req.rating not in ("up", "down"):
        return {"status": "error", "detail": "rating must be 'up' or 'down'"}
    _log_event(
        {
            "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "type": "feedback",
            "message_id": req.message_id,
            "rating": req.rating,
        }
    )
    return {"status": "ok", "message_id": req.message_id, "rating": req.rating}
