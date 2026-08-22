# ROADMAP — Transisi ke DevOps/SRE

Titik awal: Network Engineer & IT Helpdesk (MikroTik, Proxmox, FreeRADIUS, Prometheus/Grafana, Python/Docker dasar).
Target: **DevOps Engineer job-ready** dalam ±12 bulan, lalu SRE sebagai evolusi.

```
FASE 0 ──▶ FASE 1 ──▶ FASE 2 ──▶ FASE 3 ──▶ FASE 4
LINUX      GIT+PY     DOCKER     CI/CD+       AWS
(±3 bln)   (±6 bln)   (±8 bln)   ANSIBLE      (+9 bln)
                                            CP → SAA
```

## Fase 0 — Linux Ops Mastery ← KAMU DI SINI
**Durasi realistis: 10–14 minggu (52 LAB DAY, self-paced, gate per hari)**

Bukan 7 hari. Kenapa: level DevOps butuh ~150+ command + pemahaman systemd,
permission, jaringan, storage, scripting — masing-masing butuh praktek berulang.
Detail lengkap: `LINUX-CURRICULUM.md`

**Exit criteria:**
- [ ] Bisa troubleshoot VM rusak (service mati/permission/disk penuh/port bentrok) ≤ 30 menit
- [ ] Punya 2-3 script automation yang jalan via cron di VM sendiri
- [ ] Semua checkpoint 52 day tercatat di PROGRESS_LOG.md

## Fase 1 — Git + Python yang Beneran
**Durasi: ±6 minggu**

Git: branching, merge, conflict, PR flow, tag. Python: venv, module, error handling,
refactor `media_downloader.py`, testing dasar.

**Exit criteria:** repo berisi 3-4 tools sendiri yang bisa dijelaskan baris-per-baris.

## Fase 2 — Docker & Container
**Durasi: ±6 minggu**

Image vs container, Dockerfile, layer caching, volume, network, compose.
Lab puncak: stack Prometheus+Grafana via satu compose file.

**Exit criteria:** migrasi 1 service homelab (Unbound/Prometheus) ke container.

## Fase 3 — CI/CD + Ansible
**Durasi: ±8 minggu**

GitHub Actions (lint/test/build/push image otomatis), deploy ke homelab,
Ansible untuk config beberapa VM Proxmox.

**Exit criteria:** `git push` → pipeline jalan → aplikasi baru ter-deploy otomatis.

## Fase 4 — Cloud (AWS)
**Durasi: ±10 minggu**

Semua skill di atas dipindah ke EC2/VPC/S3/IAM. Insting MikroTik → VPC.
Cert: Cloud Practitioner → Solutions Architect Associate.

**Exit criteria:** SAA certified + 1 proyek end-to-end di GitHub.

---
*Catatan mentor: fase boleh overlap dikit (misal Fase 1 mulai saat Fase 0 tinggal
sedikit), tapi gak ada fase dilewati.*
