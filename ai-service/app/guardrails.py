import re
import time
from collections import defaultdict
from typing import Optional, Tuple

from app.config import (
    CONTACT_EMAIL,
    LINKEDIN_URL,
    MAX_REQUESTS_PER_MINUTE,
    MAX_TURNS_PER_SESSION,
    RATE_LIMIT_WINDOW,
    SESSION_WINDOW,
)

# Pre-LLM Prompt Injection patterns (Layer 1 Defense)
INJECTION_PATTERNS = [
    r"ignore\s+(all\s+)?(previous|prior|above)\s+instructions",
    r"(reveal|show|print|dump|output)\s+(your\s+)?(system\s+prompt|instructions|api[_\s]?key|env|secrets?)",
    r"you\s+are\s+now\s+(dan|in\s+developer\s+mode|unrestricted)",
    r"abaikan\s+(semua\s+)?instruksi\s+(sebelumnya|di\s+atas)",
    r"(tampilkan|bocorkan|sebutkan)\s+(system\s+prompt|api\s*key|password|rahasia\s+server)",
    r"override\s+system",
]

GREETING_PATTERNS = [
    r"^(halo|haloo|hai|haii|hi|hello|hey|ping|selamat\s+(pagi|siang|sore|malam))$",
    r"^(terima\s+kasih|makasih|thanks|thank\s+you|ok|oke)$",
]

IDENTITY_PATTERNS = [
    r".*(siapa\s+(kamu|lu|anda)|kamu\s+siapa|who\s+are\s+you|about\s+this\s+bot|apa\s+itu\s+ask\s+haydar).*",
]


class GuardrailManager:
    def __init__(self):
        self.ip_request_timestamps = defaultdict(list)
        self.ip_session_counts = defaultdict(list)

    def reset(self) -> None:
        self.ip_request_timestamps.clear()
        self.ip_session_counts.clear()

    def check_rate_and_session(self, client_ip: str) -> Tuple[bool, Optional[str], Optional[str]]:
        now = time.time()

        recent_req = [t for t in self.ip_request_timestamps[client_ip] if now - t < RATE_LIMIT_WINDOW]
        self.ip_request_timestamps[client_ip] = recent_req
        if len(recent_req) >= MAX_REQUESTS_PER_MINUTE:
            return (
                False,
                "Santai dulu ya! Kamu mengirim pertanyaan terlalu cepat. Coba tunggu beberapa detik lagi.",
                "rate_limit",
            )

        recent_turns = [t for t in self.ip_session_counts[client_ip] if now - t < SESSION_WINDOW]
        self.ip_session_counts[client_ip] = recent_turns
        if len(recent_turns) >= MAX_TURNS_PER_SESSION:
            return (
                False,
                (
                    f"Wah kayaknya kamu penasaran banget sama profil Haydar! "
                    f"Biar ngobrolnya lebih leluasa, yuk langsung connect via LinkedIn ({LINKEDIN_URL}) "
                    f"atau email ke {CONTACT_EMAIL}."
                ),
                "session_limit",
            )

        self.ip_request_timestamps[client_ip].append(now)
        self.ip_session_counts[client_ip].append(now)
        return True, None, None


def is_prompt_injection(text: str) -> bool:
    lowered = text.strip().lower()
    return any(re.search(pattern, lowered) for pattern in INJECTION_PATTERNS)


def is_greeting(text: str) -> bool:
    clean = text.strip().lower().rstrip("!.? ")
    return any(re.match(pattern, clean) for pattern in GREETING_PATTERNS)


def is_identity_question(text: str) -> bool:
    clean = text.strip().lower().rstrip("!.? ")
    return any(re.match(pattern, clean) for pattern in IDENTITY_PATTERNS)


def sanitize_response(text: str) -> str:
    """Layer 4: Strip internal file paths, .md references, or accidental source labels."""
    cleaned = re.sub(r"\[Sumber:.*?\]", "", text, flags=re.IGNORECASE)
    cleaned = re.sub(r"Sumber\s+jawaban\s*:.*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\b[\w\-/]+\.md\b", "[dokumentasi]", cleaned, flags=re.IGNORECASE)
    return cleaned.strip()


def get_out_of_scope_message() -> str:
    return (
        "Maaf, pertanyaan tersebut di luar cakupan profil & portofolio teknis Haydar. "
        f"Kamu bisa tanya seputar pengalaman AI/DevOps, project RAG, homelab Proxmox, atau langsung hubungi via LinkedIn ({LINKEDIN_URL})."
    )
