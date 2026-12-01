from prometheus_client import Counter, Histogram

CHAT_REQUESTS_TOTAL = Counter(
    "rag_chat_requests_total",
    "Total chat requests processed",
    ["status", "provider"],
)

CHAT_LATENCY_SECONDS = Histogram(
    "rag_chat_latency_seconds",
    "End-to-end chat request latency in seconds",
    buckets=(0.05, 0.1, 0.25, 0.5, 1.0, 2.5, 5.0, 10.0, 30.0),
)

SEMANTIC_CACHE_EVENTS = Counter(
    "rag_semantic_cache_events_total",
    "Semantic cache hit/miss counters",
    ["event"],
)

GUARDRAIL_BLOCKS_TOTAL = Counter(
    "rag_guardrail_blocks_total",
    "Requests blocked by guardrails",
    ["reason"],
)

LLM_FAILOVER_TOTAL = Counter(
    "rag_llm_failover_total",
    "LLM provider failover occurrences",
    ["from_provider", "to_provider"],
)
