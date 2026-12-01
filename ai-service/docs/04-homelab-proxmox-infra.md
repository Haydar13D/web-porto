---
title: Infrastructure, Cloud & Computer Vision Projects — Haydar Aulia Rahman
category: infrastructure
tags: [proxmox, homelab, smpn 5 surakarta, wireguard, tailscale, owncloud, gcp, pubsub, bigquery, fintech, fraud, eye-trac, yolov11, deepface, libraryrank, django, koha]
---

# Infrastructure, Cloud & Full-Stack Projects

## 1. Proxmox VE Bare-Metal & School Infra (2025–2026, Live Production)
- Bare-metal **Proxmox VE** hypervisor hosting isolated VMs/LXCs (`ownCloud`, `CasaOS`) actively used for daily school operations at **SMPN 5 Surakarta**.
- Hardened Linux host networking with **UFW** and zero-trust remote administration over **WireGuard** and **Tailscale**.

## 2. Streaming Fintech Fraud Detection (2026, Google Cloud)
- Serverless event-driven anomaly detection pipeline ingesting financial transactions via **GCP Pub/Sub** and scoring in real time with **BigQuery ML** (Logistic Regression).

## 3. EYE-TRAC — Hybrid Edge-Cloud Vision Monitoring (2026)
- Smoke-free zone (KTR) surveillance combining **1–2 FPS RTSP edge sampling**, **YOLOv11** object detection, and **DeepFace** recognition on **GCP Cloud Run** with **Firestore** logging and instant **Telegram Bot** alerts.
- GitHub: https://github.com/Haydar13D/EYE-Trac

## 4. LibraryRank — Django Dual-DB Gamification for Koha ILS (Feb–May 2026)
- University library engagement platform at Perpustakaan UMS with a custom **Django Dual-DB Router** (read-only MySQL/MariaDB Koha ILS + App DB), real-time XP/badges, IG Story generator (`html2canvas`), and Excel (`openpyxl`) / PDF (`ReportLab`) exports.
