export type Lang = "en" | "id";

export type PillarId = "ai-agents" | "infra-devops" | "cv-fullstack";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectItem {
  id: string;
  pillar: PillarId;
  title: string;
  subtitle: LocalizedText;
  period: string;
  featured?: boolean;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  highlights: {
    en: string[];
    id: string[];
  };
  metrics: ProjectMetric[];
  stack: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface PillarInfo {
  id: PillarId;
  title: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
  accent: "cyan" | "emerald" | "violet";
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: string;
  period: string;
  type: LocalizedText;
  bullets: {
    en: string[];
    id: string[];
  };
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: "Haydar Aulia Rahman",
  handle: "haydar.sys",
  role: {
    en: "AI Infrastructure & Platform Engineer",
    id: "AI Infrastructure & Platform Engineer",
  },
  tagline: {
    en: "Building production RAG systems, resilient on-prem LLM infrastructure, and scalable cloud-edge applications.",
    id: "Membangun sistem RAG produksi, infrastruktur LLM on-prem yang tangguh, dan aplikasi cloud-edge yang skalabel.",
  },
  availability: {
    en: "Open for Full-Time & Remote Roles (UTC+7)",
    id: "Tersedia untuk Full-Time & Remote (UTC+7)",
  },
  location: "Surakarta, Indonesia (UTC+7)",
  email: "haydarr782@gmail.com",
  phone: "+62 815-4828-8371",
  github: "https://github.com/Haydar13D",
  linkedin: "https://www.linkedin.com/in/haydar-aulia-rahman-b6b7812a0/",
  cvUrls: {
    en: "/cv-en.pdf",
    id: "/cv-id.pdf",
  },
  education: {
    degree: {
      en: "B.Sc. in Informatics Engineering",
      id: "S1 Teknik Informatika",
    },
    university: "Universitas Muhammadiyah Surakarta",
    period: "Sep 2023 – 2027 (Est.)",
    gpa: "3.64 / 4.00",
  },
  languages: [
    {
      name: { en: "Indonesian", id: "Bahasa Indonesia" },
      level: { en: "Native", id: "Penutur Asli" },
      highlight: false,
    },
    {
      name: { en: "English", id: "Bahasa Inggris" },
      level: { en: "Professional Working", id: "Profesional Aktif" },
      highlight: true,
    },
  ],
  heroStats: [
    {
      value: "65% → 19%",
      label: {
        en: "RAG Refusal Rate Drop",
        id: "Penurunan Refusal Rate RAG",
      },
    },
    {
      value: "4-Provider",
      label: {
        en: "LLM Failover Chain",
        id: "Rantai Failover LLM",
      },
    },
    {
      value: "Bare-Metal",
      label: {
        en: "Proxmox VE Prod Infra",
        id: "Infra Produksi Proxmox VE",
      },
    },
  ],
};

export const PILLARS: PillarInfo[] = [
  {
    id: "ai-agents",
    title: {
      en: "AI Systems & Production LLM",
      id: "Sistem AI & LLM Produksi",
    },
    shortLabel: { en: "AI & Agents", id: "AI & Agent" },
    description: {
      en: "Multi-provider RAG pipelines, on-prem Ollama inference, prompt-injection guardrails, and autonomous agents.",
      id: "Pipeline RAG multi-provider, inferensi Ollama on-prem, guardrail anti prompt-injection, dan AI agent otonom.",
    },
    accent: "cyan",
  },
  {
    id: "infra-devops",
    title: {
      en: "Infrastructure, DevOps & Cloud",
      id: "Infrastruktur, DevOps & Cloud",
    },
    shortLabel: { en: "Infra & Cloud", id: "Infra & Cloud" },
    description: {
      en: "Proxmox VE bare-metal virtualization, Dockerized services, GCP streaming pipelines, and hardened networking.",
      id: "Virtualisasi bare-metal Proxmox VE, layanan Docker, pipeline streaming GCP, dan jaringan ter-hardening.",
    },
    accent: "emerald",
  },
  {
    id: "cv-fullstack",
    title: {
      en: "Computer Vision & Full-Stack",
      id: "Computer Vision & Full-Stack",
    },
    shortLabel: { en: "CV & Full-Stack", id: "CV & Full-Stack" },
    description: {
      en: "Hybrid edge-cloud vision pipelines (YOLOv11 + DeepFace) and multi-database Django web platforms.",
      id: "Pipeline computer vision hybrid edge-cloud (YOLOv11 + DeepFace) dan platform web Django multi-database.",
    },
    accent: "violet",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sora-rag-platform",
    pillar: "ai-agents",
    title: "Enterprise RAG & 4-Provider LLM Failover",
    subtitle: {
      en: "Production AI Assistant at PT Sora Abadi Inspira",
      id: "Asisten AI Produksi di PT Sora Abadi Inspira",
    },
    period: "Aug 2026 – Nov 2026",
    featured: true,
    summary: {
      en: "Production RAG system grounded on 36+ YAML-frontmatter operational docs with a 4-provider LLM failover chain and layered prompt-injection guardrails.",
      id: "Sistem RAG produksi di atas 36+ dokumen operasional ber-YAML frontmatter dengan rantai failover 4 provider LLM dan guardrail berlapis.",
    },
    problem: {
      en: "Single-vendor LLM APIs risked downtime, while ungrounded responses and indirect prompt-injection threatened operational reliability.",
      id: "Ketergantungan pada satu vendor LLM berisiko downtime, sementara jawaban tanpa dasar dokumen dan indirect prompt-injection mengancam keandalan sistem.",
    },
    architecture: {
      en: "ChromaDB + multilingual embeddings with YAML metadata filtering → 4-tier failover router (OpenRouter → Gemini → Groq → On-Prem Ollama) → semantic distance threshold + output sanitization.",
      id: "ChromaDB + embedding multibahasa dengan filter metadata YAML → router failover 4 tingkat (OpenRouter → Gemini → Groq → Ollama On-Prem) → ambang jarak semantik + sanitasi output.",
    },
    highlights: {
      en: [
        "Engineered 4-provider LLM failover eliminating single-vendor lock-in.",
        "Red-teamed 10 injection scenarios; discovered and patched an indirect prompt-injection vector.",
        "Reduced refusal rate from 65% to 19% across 270+ real user conversations via log analysis.",
      ],
      id: [
        "Membangun failover 4 provider LLM sehingga bebas dari ketergantungan satu vendor.",
        "Melakukan red-team 10 skenario injeksi; menemukan dan menutup celah indirect prompt injection.",
        "Menurunkan refusal rate dari 65% menjadi 19% dari 270+ percakapan nyata lewat analisis log.",
      ],
    },
    metrics: [
      { label: { en: "Refusal Rate", id: "Refusal Rate" }, value: "65% → 19%" },
      { label: { en: "Failover Chain", id: "Rantai Failover" }, value: "4 Providers" },
      { label: { en: "Conversations", id: "Percakapan" }, value: "270+ Logged" },
    ],
    stack: ["Python", "ChromaDB", "Ollama", "OpenRouter", "Gemini", "Groq", "Guardrails"],
    imageUrl: "/projects/sora-rag-platform.jpg",
  },
  {
    id: "rag-vs-okf",
    pillar: "ai-agents",
    title: "RAG vs OKF Benchmark",
    subtitle: {
      en: "Empirical Accuracy & Security Evaluation",
      id: "Evaluasi Empiris Akurasi & Keamanan",
    },
    period: "2026",
    featured: true,
    summary: {
      en: "Open-source benchmark comparing Open Knowledge Format (OKF) against standard RAG pipelines across retrieval accuracy and injection resilience.",
      id: "Benchmark open-source yang membandingkan Open Knowledge Format (OKF) dengan pipeline RAG standar dari sisi akurasi dan ketahanan injeksi.",
    },
    problem: {
      en: "Teams adopt RAG blindly without measuring how structured knowledge formats compare on hallucination and prompt-injection resistance.",
      id: "Banyak tim mengadopsi RAG tanpa mengukur perbandingan format pengetahuan terstruktur terhadap halusinasi dan ketahanan injeksi.",
    },
    architecture: {
      en: "Automated Python evaluation harness running controlled ablation queries across both retrieval paradigms with reproducible logging.",
      id: "Harness evaluasi Python otomatis yang menjalankan kueri ablasi terkontrol pada kedua paradigma dengan logging yang dapat direproduksi.",
    },
    highlights: {
      en: [
        "Designed reproducible evaluation scripts comparing OKF and vector RAG.",
        "Measured both factual accuracy and security boundary adherence.",
      ],
      id: [
        "Merancang skrip evaluasi yang dapat direproduksi untuk membandingkan OKF dan RAG vektor.",
        "Mengukur akurasi faktual sekaligus kepatuhan terhadap batasan keamanan.",
      ],
    },
    metrics: [
      { label: { en: "License", id: "Lisensi" }, value: "MIT Open Source" },
      { label: { en: "Focus", id: "Fokus" }, value: "Accuracy & Sec" },
    ],
    stack: ["Python", "RAG", "OKF", "Evaluation", "LLM Security"],
    imageUrl: "/projects/rag-vs-okf.jpg",
    githubUrl: "https://github.com/Haydar13D/RAG-VS-OKF-FINAL-TASK",
  },
  {
    id: "autonomous-learning-agent",
    pillar: "ai-agents",
    title: "Autonomous Learning Assistant",
    subtitle: {
      en: "Scheduled AI Agent with Discord Delivery",
      id: "AI Agent Terjadwal dengan Integrasi Discord",
    },
    period: "2026",
    summary: {
      en: "Autonomous agent built on Hermes Agent and OpenRouter, orchestrated via cron jobs to curate and deliver daily study digests to Discord.",
      id: "Agent otonom berbasis Hermes Agent dan OpenRouter yang dijadwalkan via cron untuk mengkurasi dan mengirim ringkasan belajar ke Discord.",
    },
    problem: {
      en: "Keeping up with technical study routines manually lacks consistent reminders and structured synthesis.",
      id: "Menjaga rutinitas belajar teknis secara manual sering terkendala konsistensi dan sintesis materi.",
    },
    architecture: {
      en: "Cron scheduler → Hermes Agent runtime → OpenRouter LLM synthesis → Discord Webhook/Bot delivery.",
      id: "Penjadwal cron → runtime Hermes Agent → sintesis LLM OpenRouter → pengiriman via Discord Webhook/Bot.",
    },
    highlights: {
      en: [
        "Zero-touch scheduled execution via Linux cron.",
        "Model-agnostic routing through OpenRouter.",
      ],
      id: [
        "Eksekusi terjadwal otomatis penuh menggunakan cron Linux.",
        "Routing model fleksibel melalui OpenRouter.",
      ],
    },
    metrics: [
      { label: { en: "Execution", id: "Eksekusi" }, value: "Cron Automated" },
      { label: { en: "Interface", id: "Antarmuka" }, value: "Discord" },
    ],
    stack: ["Hermes Agent", "OpenRouter", "Cron", "Discord API", "Linux"],
    imageUrl: "/projects/autonomous-learning-agent.svg",
    githubUrl: "https://github.com/Haydar13D/hermes-learning-loop",
  },
  {
    id: "proxmox-homelab",
    pillar: "infra-devops",
    title: "Proxmox VE Bare-Metal & School Infra",
    subtitle: {
      en: "Production On-Prem Virtualization (SMPN 5 Surakarta)",
      id: "Virtualisasi On-Prem Produksi (SMPN 5 Surakarta)",
    },
    period: "2025 – 2026",
    featured: true,
    summary: {
      en: "Bare-metal Proxmox VE infrastructure hosting ownCloud, CasaOS, and encrypted remote mesh access via WireGuard and Tailscale—actively used by SMPN 5 Surakarta.",
      id: "Infrastruktur bare-metal Proxmox VE yang menjalankan ownCloud, CasaOS, dan akses remote terenkripsi via WireGuard & Tailscale—dipakai aktif oleh SMPN 5 Surakarta.",
    },
    problem: {
      en: "Needed reliable, self-hosted file sharing and internal services without recurring cloud SaaS costs or exposing raw ports to the public internet.",
      id: "Dibutuhkan layanan berbagi file dan sistem internal mandiri yang andal tanpa biaya SaaS cloud berulang dan tanpa membuka port mentah ke publik.",
    },
    architecture: {
      en: "Bare-metal host → Proxmox VE hypervisor → isolated VMs/LXCs (ownCloud, CasaOS) → UFW firewall + WireGuard/Tailscale mesh VPN.",
      id: "Server bare-metal → hypervisor Proxmox VE → VM/LXC terisolasi (ownCloud, CasaOS) → firewall UFW + VPN mesh WireGuard/Tailscale.",
    },
    highlights: {
      en: [
        "Deployed and maintained for real daily school operations at SMPN 5 Surakarta.",
        "Zero-trust remote administration over WireGuard and Tailscale.",
        "Hardened Linux host networking with UFW and segmented virtual bridges.",
      ],
      id: [
        "Di-deploy dan dirawat untuk operasional harian nyata di SMPN 5 Surakarta.",
        "Administrasi jarak jauh zero-trust melalui WireGuard dan Tailscale.",
        "Hardening jaringan host Linux dengan UFW dan segmentasi virtual bridge.",
      ],
    },
    metrics: [
      { label: { en: "Deployment", id: "Status" }, value: "Live Production" },
      { label: { en: "Client", id: "Pengguna" }, value: "SMPN 5 Surakarta" },
    ],
    stack: ["Proxmox VE", "Linux", "ownCloud", "WireGuard", "Tailscale", "CasaOS", "UFW"],
    imageUrl: "/projects/proxmox-homelab.svg",
  },
  {
    id: "fintech-fraud-detection",
    pillar: "infra-devops",
    title: "Streaming Fintech Fraud Detection",
    subtitle: {
      en: "Real-Time Event Pipeline on Google Cloud",
      id: "Pipeline Event Real-Time di Google Cloud",
    },
    period: "2026",
    summary: {
      en: "Serverless streaming anomaly detection pipeline ingesting financial events via GCP Pub/Sub and scoring them in real time with BigQuery ML.",
      id: "Pipeline deteksi anomali streaming serverless yang menyerap event transaksi via GCP Pub/Sub dan menilainya secara real-time dengan BigQuery ML.",
    },
    problem: {
      en: "Batch fraud checks detect anomalies too late; streaming transactions require low-latency ingestion and inline ML scoring.",
      id: "Pemeriksaan fraud secara batch terlambat mendeteksi anomali; transaksi streaming butuh penyerapan latensi rendah dan scoring ML langsung.",
    },
    architecture: {
      en: "Transaction Producer → GCP Pub/Sub topic → streaming ingestion → BigQuery ML (Logistic Regression) anomaly scoring.",
      id: "Producer Transaksi → topik GCP Pub/Sub → ingesti streaming → scoring anomali BigQuery ML (Regresi Logistik).",
    },
    highlights: {
      en: [
        "Decoupled event-driven ingestion using Google Cloud Pub/Sub.",
        "Trained and served Logistic Regression directly inside BigQuery ML.",
      ],
      id: [
        "Ingesti berbasis event yang ter-decouple menggunakan Google Cloud Pub/Sub.",
        "Melatih dan menjalankan model Regresi Logistik langsung di dalam BigQuery ML.",
      ],
    },
    metrics: [
      { label: { en: "Platform", id: "Platform" }, value: "GCP Serverless" },
      { label: { en: "Model", id: "Model" }, value: "BigQuery ML" },
    ],
    stack: ["GCP Pub/Sub", "BigQuery ML", "SQL", "Python", "Streaming"],
    imageUrl: "/projects/fintech-fraud-detection.svg",
  },
  {
    id: "eye-trac",
    pillar: "cv-fullstack",
    title: "EYE-TRAC",
    subtitle: {
      en: "Hybrid Edge-Cloud Vision Monitoring (KTR)",
      id: "Pengawasan Vision Hybrid Edge-Cloud (KTR)",
    },
    period: "2026",
    featured: true,
    summary: {
      en: "Hybrid edge-cloud surveillance system combining RTSP 1–2 FPS sampling, YOLOv11 detection, and DeepFace recognition on Cloud Run with Firestore & Telegram alerts.",
      id: "Sistem pengawasan hybrid edge-cloud yang menggabungkan sampling RTSP 1–2 FPS, deteksi YOLOv11, dan pengenalan DeepFace di Cloud Run dengan Firestore & alert Telegram.",
    },
    problem: {
      en: "Continuous 30 FPS cloud video streaming wastes bandwidth and compute; smoke-free zone (KTR) enforcement needs cost-efficient real-time alerts.",
      id: "Streaming video 30 FPS ke cloud memboroskan bandwidth dan komputasi; pengawasan Kawasan Tanpa Rokok (KTR) butuh alert real-time yang hemat biaya.",
    },
    architecture: {
      en: "RTSP Camera → Edge 1–2 FPS Frame Sampler → Cloud Run (YOLOv11 + DeepFace) → Firestore state + instant Telegram Bot alert.",
      id: "Kamera RTSP → Sampler Frame Edge 1–2 FPS → Cloud Run (YOLOv11 + DeepFace) → Firestore + notifikasi instan Bot Telegram.",
    },
    highlights: {
      en: [
        "Optimized bandwidth & Cloud Run cost using smart 1–2 FPS RTSP frame sampling.",
        "Dual-stage vision pipeline: YOLOv11 object detection + DeepFace verification.",
        "Real-time incident logging to Firestore and automated Telegram alerting.",
      ],
      id: [
        "Menghemat bandwidth & biaya Cloud Run dengan sampling frame RTSP 1–2 FPS.",
        "Pipeline vision dua tahap: deteksi objek YOLOv11 + verifikasi DeepFace.",
        "Pencatatan insiden real-time ke Firestore dan notifikasi otomatis ke Telegram.",
      ],
    },
    metrics: [
      { label: { en: "Sampling", id: "Sampling" }, value: "1–2 FPS RTSP" },
      { label: { en: "Runtime", id: "Runtime" }, value: "Cloud Run" },
    ],
    stack: ["YOLOv11", "DeepFace", "OpenCV", "Cloud Run", "Firestore", "Telegram API"],
    imageUrl: "/projects/eye-trac.jpg",
    githubUrl: "https://github.com/Haydar13D/EYE-Trac",
  },
  {
    id: "library-rank",
    pillar: "cv-fullstack",
    title: "LibraryRank",
    subtitle: {
      en: "Django Dual-DB Gamification for Koha ILS",
      id: "Gamifikasi Django Dual-DB untuk Koha ILS",
    },
    period: "Feb 2026 – May 2026",
    summary: {
      en: "University library engagement platform featuring a custom Django read-only database router to Koha ILS, real-time XP/badges, IG Story generator, and Excel/PDF exports.",
      id: "Platform engagement perpustakaan kampus dengan custom router Django read-only ke Koha ILS, XP/badge real-time, generator IG Story, serta ekspor Excel/PDF.",
    },
    problem: {
      en: "Needed to build a student gamification & analytics layer on top of a live Koha library database without risking writes or performance impact to production ILS.",
      id: "Perlu membangun lapisan gamifikasi & analitik mahasiswa di atas database Koha aktif tanpa risiko modifikasi data atau mengganggu sistem ILS utama.",
    },
    architecture: {
      en: "Django Web App → Custom Dual-DB Router (Read-Only MySQL/MariaDB Koha ILS + App DB) → XP/Badge Engine + html2canvas & ReportLab.",
      id: "Aplikasi Django → Custom Dual-DB Router (Read-Only MySQL/MariaDB Koha ILS + App DB) → Mesin XP/Badge + html2canvas & ReportLab.",
    },
    highlights: {
      en: [
        "Built custom Django database router isolating read-only Koha ILS queries.",
        "Implemented real-time XP, leaderboard, badges, and shareable IG Story cards.",
        "Added date-filtered admin reporting exports in Excel (openpyxl) and PDF (ReportLab).",
      ],
      id: [
        "Membangun custom database router Django untuk mengisolasi kueri read-only ke Koha ILS.",
        "Mengimplementasikan XP real-time, leaderboard, badge, dan kartu IG Story.",
        "Menyediakan ekspor laporan admin berfilter tanggal ke Excel (openpyxl) dan PDF (ReportLab).",
      ],
    },
    metrics: [
      { label: { en: "Integration", id: "Integrasi" }, value: "Dual-DB Router" },
      { label: { en: "Exports", id: "Ekspor" }, value: "XLSX & PDF" },
    ],
    stack: ["Python", "Django", "MySQL/MariaDB", "Koha ILS", "html2canvas", "ReportLab"],
    imageUrl: "/projects/library-rank.svg",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sora",
    role: {
      en: "AI Application Developer",
      id: "AI Application Developer",
    },
    company: "PT Sora Abadi Inspira (Soraseventh)",
    location: "Indonesia",
    period: "Aug 2026 – Nov 2026",
    type: { en: "Work Experience", id: "Pengalaman Kerja" },
    bullets: {
      en: [
        "Architected production RAG (ChromaDB + multilingual embeddings) across 36+ YAML-frontmatter operational documents.",
        "Built a 4-provider LLM failover chain (OpenRouter, Gemini, Groq, on-prem Ollama) removing single-vendor dependency.",
        "Implemented layered guardrails and red-teamed 10 injection scenarios, patching an indirect prompt-injection vulnerability.",
        "Reduced refusal rate from 65% to 19% across 270+ real conversations via iterative log analysis.",
      ],
      id: [
        "Merancang RAG produksi (ChromaDB + embedding multibahasa) di atas 36+ dokumen operasional ber-YAML frontmatter.",
        "Membangun rantai failover 4 provider LLM (OpenRouter, Gemini, Groq, Ollama on-prem) agar bebas ketergantungan satu vendor.",
        "Memasang guardrail berlapis dan melakukan red-team 10 skenario injeksi; menutup celah indirect prompt injection.",
        "Menurunkan refusal rate dari 65% menjadi 19% dari 270+ percakapan nyata lewat analisis log iteratif.",
      ],
    },
    tags: ["RAG", "ChromaDB", "Ollama", "LLM Failover", "Guardrails"],
  },
  {
    id: "ums-lib",
    role: {
      en: "Web Developer",
      id: "Web Developer",
    },
    company: "Perpustakaan UMS",
    location: "Surakarta",
    period: "Feb 2026 – May 2026",
    type: { en: "Work Experience", id: "Pengalaman Kerja" },
    bullets: {
      en: [
        "Built a Django dual-database system (MySQL/MariaDB) with a custom router to read Koha ILS safely in read-only mode.",
        "Developed a real-time gamification engine (XP, rankings, badges) and IG Story card generator (html2canvas).",
        "Implemented date-range Excel (openpyxl) and PDF (ReportLab) reporting exports for library admins.",
      ],
      id: [
        "Membangun sistem Django dual-database (MySQL/MariaDB) dengan custom router untuk membaca Koha ILS secara read-only.",
        "Mengembangkan mesin gamifikasi real-time (XP, peringkat, badge) dan generator IG Story (html2canvas).",
        "Membuat fitur ekspor laporan Excel (openpyxl) dan PDF (ReportLab) dengan filter rentang waktu.",
      ],
    },
    tags: ["Django", "MySQL/MariaDB", "Koha ILS", "ReportLab"],
  },
  {
    id: "fibernet",
    role: {
      en: "Network Technician",
      id: "Network Technician",
    },
    company: "Fibernet Indonesia",
    location: "Solo",
    period: "Feb 2026 – Apr 2026",
    type: { en: "Field Engineering", id: "Teknik Lapangan" },
    bullets: {
      en: [
        "Deployed routers, switches, and access points and activated internet services for institutional clients.",
        "Designed LAN topologies and performed UTP/fiber termination and testing to minimize packet loss.",
        "Handled on-site physical/configuration troubleshooting and integrated client infrastructure into core networks.",
      ],
      id: [
        "Melakukan deployment router/switch/access point dan aktivasi layanan internet untuk klien instansi.",
        "Merancang topologi LAN serta penarikan, terminasi, dan pengujian UTP/fiber untuk menekan packet loss.",
        "Menangani troubleshooting on-site (fisik & konfigurasi) serta integrasi infrastruktur klien ke core network.",
      ],
    },
    tags: ["Networking", "Fiber/UTP", "Routing & Switching", "Core Integration"],
  },
  {
    id: "ppk-ormawa",
    role: {
      en: "Core Support & Project Lead (Abdidaya 4th National)",
      id: "Tim Pendukung & Ketua Pelaksana (Juara 4 Nasional Abdidaya)",
    },
    company: "PPK Ormawa & Hibah PPO — Desa Trangsan",
    location: "Sukoharjo",
    period: "Apr 2024 – Nov 2024",
    type: { en: "Leadership & Impact", id: "Kepemimpinan & Dampak" },
    bullets: {
      en: [
        "Led the Hibah PPO Eduwisata website launch with WhatsApp Business integration and package catalog.",
        "Contributed to the PPK Ormawa team achieving 4th Place Nationally at Abdidaya Ormawa 2024.",
      ],
      id: [
        "Memimpin peluncuran website Eduwisata Hibah PPO lengkap dengan integrasi WhatsApp Business dan katalog paket.",
        "Berkontribusi membawa tim PPK Ormawa meraih Juara 4 Nasional Abdidaya Ormawa 2024.",
      ],
    },
    tags: ["Leadership", "Web Delivery", "National Award"],
  },
  {
    id: "ums-buddy",
    role: {
      en: "UMS Buddy (International Student Mentor)",
      id: "UMS Buddy (Mentor Mahasiswa Internasional)",
    },
    company: "DRKUI Siti Walidah UMS",
    location: "Surakarta",
    period: "Nov 2025 – Nov 2026",
    type: { en: "Mentoring", id: "Mentoring" },
    bullets: {
      en: [
        "Served as mentor and first point of contact for international students: administration, orientation, and language adaptation.",
      ],
      id: [
        "Menjadi mentor dan kontak pertama mahasiswa internasional dalam administrasi, orientasi, dan adaptasi bahasa.",
      ],
    },
    tags: ["Mentoring", "Cross-Cultural", "Communication"],
  },
  {
    id: "lbipu-tutor",
    role: {
      en: "English Tutor",
      id: "Tutor Bahasa Inggris",
    },
    company: "LBIPU UMS",
    location: "Surakarta",
    period: "Sep 2024 – Jun 2025",
    type: { en: "Teaching", id: "Pengajaran" },
    bullets: {
      en: [
        "Prepared lesson materials, graded assignments, assessed progress, and coached small student groups.",
      ],
      id: [
        "Menyusun materi pembelajaran, mengoreksi tugas, menilai, dan memantau progres mahasiswa.",
      ],
    },
    tags: ["English", "Teaching", "Coaching"],
  },
  {
    id: "imm-adam-malik",
    role: {
      en: "Head of Social Community Development",
      id: "Kepala Bidang Sosial Pemberdayaan Masyarakat",
    },
    company: "IMM Adam Malik FKI UMS",
    location: "Surakarta",
    period: "Dec 2024 – Jul 2025",
    type: { en: "Leadership", id: "Organisasi" },
    bullets: {
      en: [
        "Led a team of 6, revived a dormant Quran learning center (TPA), and managed partner funding.",
      ],
      id: [
        "Memimpin tim beranggotakan 6 orang, merintis kembali TPA yang lama nonaktif, dan mengelola insentif dari mitra.",
      ],
    },
    tags: ["Leadership", "Community", "Team Management"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "infra",
    title: {
      en: "Infrastructure & Cloud",
      id: "Infrastruktur & Cloud",
    },
    items: [
      "Proxmox VE",
      "Linux (Ubuntu)",
      "Bare-Metal",
      "Docker / Compose",
      "Tailscale & WireGuard",
      "UFW & Hardening",
      "Grafana / Prometheus",
      "AWS (EC2, S3, VPC)",
      "GCP (Cloud Run, Pub/Sub, BigQuery ML)",
    ],
  },
  {
    id: "ai",
    title: {
      en: "AI, LLM & Computer Vision",
      id: "AI, LLM & Computer Vision",
    },
    items: [
      "RAG (ChromaDB)",
      "Ollama (On-Prem)",
      "Sentence-Transformers",
      "Prompt-Injection Guardrails",
      "Multi-Provider Failover",
      "YOLOv8 / YOLOv11",
      "OpenCV",
      "DeepFace",
    ],
  },
  {
    id: "dev",
    title: {
      en: "Backend, Data & Tooling",
      id: "Backend, Data & Tooling",
    },
    items: [
      "Python",
      "Django",
      "Next.js / React",
      "TypeScript",
      "MySQL / MariaDB",
      "Firestore",
      "Git & Bash",
    ],
  },
  {
    id: "security",
    title: {
      en: "Security & DevSecOps",
      id: "Keamanan & DevSecOps",
    },
    items: [
      "CTF",
      "Burp Suite",
      "Network Hardening",
      "IAM Auditing (Terraform + LocalStack)",
      "Prompt-Injection Red-Teaming",
    ],
  },
];

export const UI_COPY = {
  nav: {
    map: { en: "System Map", id: "Peta Sistem" },
    experience: { en: "Experience", id: "Pengalaman" },
    skills: { en: "Stack", id: "Keahlian" },
    contact: { en: "Contact", id: "Kontak" },
  },
  hero: {
    ctaMap: { en: "Explore Architecture Map", id: "Jelajahi Peta Arsitektur" },
    ctaContact: { en: "Get in Touch", id: "Hubungi Saya" },
    ctaCv: { en: "Download CV", id: "Unduh CV" },
  },
  mapSection: {
    eyebrow: { en: "Interactive Architecture", id: "Arsitektur Interaktif" },
    title: {
      en: "System Topology & Projects",
      id: "Topologi Sistem & Proyek",
    },
    subtitle: {
      en: "Click any pillar or project node to inspect its architecture, metrics, and tech stack — or switch to List View.",
      id: "Klik node pilar atau proyek mana saja untuk melihat arsitektur, metrik, dan tech stack — atau ganti ke Tampilan Daftar.",
    },
    mapView: { en: "Map View", id: "Tampilan Peta" },
    listView: { en: "List View", id: "Tampilan Daftar" },
    allFilter: { en: "All Systems", id: "Semua Sistem" },
    coreSublabel: { en: "AI Infra & Platform", id: "Infra AI & Platform" },
    hint: {
      en: "Tip: Click a project node to open the Architecture Inspector",
      id: "Tips: Klik node proyek untuk membuka Inspector Arsitektur",
    },
    inspector: {
      problem: { en: "Challenge / Problem", id: "Tantangan / Masalah" },
      architecture: { en: "System Architecture", id: "Arsitektur Sistem" },
      highlights: { en: "Key Engineering Outcomes", id: "Hasil Teknis Utama" },
      stack: { en: "Tech Stack", id: "Tech Stack" },
      viewRepo: { en: "View Repository", id: "Lihat Repositori" },
      viewLive: { en: "Live Demo", id: "Lihat Demo" },
    },
  },
  experienceSection: {
    eyebrow: { en: "Track Record", id: "Rekam Jejak" },
    title: { en: "Experience & Education", id: "Pengalaman & Pendidikan" },
    educationLabel: { en: "Education", id: "Pendidikan" },
    languagesLabel: { en: "Languages", id: "Bahasa" },
    gpaLabel: { en: "GPA", id: "IPK" },
  },
  skillsSection: {
    eyebrow: { en: "Capabilities", id: "Kapabilitas" },
    title: { en: "Technical Stack", id: "Tech Stack" },
  },
  contactSection: {
    eyebrow: { en: "Let's Build", id: "Mari Berkolaborasi" },
    title: {
      en: "Open for Full-Time & Remote Engineering Roles",
      id: "Terbuka untuk Posisi Engineering Full-Time & Remote",
    },
    subtitle: {
      en: "Looking for an engineer who can ship production AI systems and own the Linux, Docker, and cloud infrastructure underneath.",
      id: "Mencari engineer yang mampu merilis sistem AI produksi sekaligus mengelola infrastruktur Linux, Docker, dan cloud di baliknya.",
    },
    copyEmail: { en: "Copy Email", id: "Salin Email" },
    copied: { en: "Email Copied!", id: "Email Disalin!" },
    downloadCv: { en: "Download CV (PDF)", id: "Unduh CV (PDF)" },
  },
};
