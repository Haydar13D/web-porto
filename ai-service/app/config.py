import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
dotenv_path = BASE_DIR / ".env"
if dotenv_path.exists():
    load_dotenv(dotenv_path=dotenv_path, override=True)
else:
    load_dotenv(override=False)

# Paths
DOCS_DIR = BASE_DIR / "docs"
CHROMA_DIR = BASE_DIR / "chroma_db"
LOG_DIR = BASE_DIR / "logs"
LOG_FILE = LOG_DIR / "chat_conversations.jsonl"
COLLECTION_NAME = "portfolio_knowledge"

# Embedding & Retrieval
EMBED_MODEL_NAME = os.getenv("EMBED_MODEL_NAME", "paraphrase-multilingual-MiniLM-L12-v2")
TOP_K = int(os.getenv("TOP_K", "5"))

# Semantic Cache
SEMANTIC_CACHE_THRESHOLD = float(os.getenv("SEMANTIC_CACHE_THRESHOLD", "0.90"))
SEMANTIC_CACHE_TTL_SECONDS = int(os.getenv("SEMANTIC_CACHE_TTL_SECONDS", "3600"))

# Guardrails
RATE_LIMIT_WINDOW = int(os.getenv("RATE_LIMIT_WINDOW", "60"))
MAX_REQUESTS_PER_MINUTE = int(os.getenv("MAX_REQUESTS_PER_MINUTE", "10"))
SESSION_WINDOW = int(os.getenv("SESSION_WINDOW", "3600"))
MAX_TURNS_PER_SESSION = int(os.getenv("MAX_TURNS_PER_SESSION", "15"))
MAX_INPUT_CHARACTERS = int(os.getenv("MAX_INPUT_CHARACTERS", "500"))

# Contact Links
CONTACT_EMAIL = os.getenv("CONTACT_EMAIL", "haydar@example.com")
LINKEDIN_URL = os.getenv("LINKEDIN_URL", "https://linkedin.com/in/your-profile")
GITHUB_URL = os.getenv("GITHUB_URL", "https://github.com/Haydar13D")
