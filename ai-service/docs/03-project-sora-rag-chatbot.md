---
title: AI Systems & Production LLM Projects — Haydar Aulia Rahman
category: projects
tags: [projects, sora, rag, failover, okf, benchmark, hermes agent, discord, ai agents, guardrail, red teaming]
---

# AI Systems & Production LLM Projects

## 1. Enterprise RAG & 4-Provider LLM Failover (PT Sora Abadi Inspira, Aug–Nov 2026)
- Production AI assistant grounded on 36+ YAML-frontmatter operational documents using ChromaDB + multilingual embeddings.
- Engineered 4-tier LLM failover router: **OpenRouter → Gemini → Groq → On-Prem Ollama**.
- Red-teamed 10 prompt-injection scenarios; discovered and patched an indirect prompt-injection vector.
- Reduced refusal rate from **65% to 19%** across **270+ logged real conversations**.

## 2. RAG vs OKF Benchmark (2026, MIT Open Source)
- Empirical accuracy & security evaluation comparing Open Knowledge Format (OKF) against standard vector RAG pipelines.
- GitHub: https://github.com/Haydar13D/RAG-VS-OKF-FINAL-TASK

## 3. Autonomous Learning Assistant (2026)
- Scheduled AI agent built on **Hermes Agent** + **OpenRouter**, orchestrated via Linux `cron` to curate and deliver daily study digests to **Discord**.
- GitHub: https://github.com/Haydar13D/hermes-learning-loop
