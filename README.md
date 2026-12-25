# Joshua Pili - Portfolio, Resume & Engineering Notes

[![Pages][badge-pages]][ci-pages]

Source repository for **[jpili.github.io][portfolio]**, a zero-build static portfolio site hosted on GitHub Pages (`.nojekyll` + `index.html`).

**AI Systems, Solutions & Product Deployment Engineer** · Open to **Full-Time Remote, Salaried EOR & B2B** · Manila, Philippines (UTC+8 · Spanish (EU) & PH Citizen · Right to work in Switzerland & the EU)

Turns complex operational, compliance, and reconciliation rules into fail-closed production systems verified by formal proofs, signed benchmarks, and reversible rollbacks.

- **Live Portfolio:** [jpili.github.io][portfolio]
- **Resume (Web):** [jpili.github.io/resume.html][resume]
- **Resume (1-Page PDF):** [Joshua_Pili_Resume.pdf][pdf]
- **GitHub Profile:** [github.com/JPili][profile]
- **LinkedIn:** [linkedin.com/in/joshua-pili][linkedin]
- **Contact:** [joshua@statutorytelemetry.com](mailto:joshua@statutorytelemetry.com)

## Systems, Control Planes & Live Verification Consoles

Live evaluation consoles run on synthetic zero-PII fixtures behind Cloudflare Workers (`Worker isolate RAM (15s) + GlobalGateDO SQLite`), Neon PostgreSQL 16 (`0.25 CU` fixed), Google Cloud Run, LiveKit Cloud Build Free, and Cloud Run Job `NVIDIA L4`. Kubernetes (`kind` pod-kill), OpenTofu (`tofu test` / `tflint` / `checkov`), and `k6` suites run in GitHub Actions CI/IaC.

- **D1 · [JPili/actguard][repo-actguard]** ([Live Console][demo-actguard] · [Architecture Note][note-suite]) - Fail-closed approval gateway governing AI tool calls, MCP requests, and test-mode Stripe webhooks (`whsec_test_*`, +/-300s) via SQL four-eyes RBAC, `ON CONFLICT` idempotency, `SKIP LOCKED` lease fencing, `NEEDS_RECONCILIATION` crash quarantine, pure-Go `wazero` WASI sandbox (`0.1612 ms` p50, `4,820 ops/s`) vs Firecracker v1.10.1 KVM (`243.23 ms` p50 cold boot, `14.78 ms` `instance_start_api`), and Temporal replay (`0.4758 ms` p50). Signed `c3-standard-4` / `k6` benchmarks: Go `MemStore` `29.5 us` submit / `398.1 ns` parallel dedup (`33.9k` / `2.51M ops/s`); `k6` `38,094` reqs at `1,900.68 req/s`, `3.47 ms` p50 / `20.96 ms` p95 (`0` errors). Runs on Google Cloud Run `actguard-suite-core` (`min=1` always-warm), Neon PG16 (`0.25 CU`), Cloudflare Workers, and 6-job CI (`buf`, PG16 `-race`, TLA+/fuzz, Vitest, Playwright, Trivy/Gitleaks).

- **D2 · [JPili/veriledger][repo-veriledger]** ([Live Console][demo-veriledger] · [Architecture Note][note-suite-vl]) - Tamper-evident double-entry audit ledger and synthetic Peppol BIS 3.0, EU ViDA, JP-PINT, ISO 20022 `pacs.008`, Swiss QR-bill, and Base-Sepolia USDC 3-way tie-out validator in static-musl Rust (`distroless:nonroot` `< 25 MB`, Axum REST, Tonic 0.14 HTTP/2 gRPC, PG16 deferred commit triggers, Kani CBMC formal proofs + 3 mutation kills, `< 350 KB` gzipped WASM verifier, 10k-case Proptest, serverless Kafka outbox tail-50 re-hydrator, and `*/15` Base-Sepolia USDC Cron `<= 150`-block window). Signed `c3-standard-4` / `k6` benchmarks: Criterion `5.22 us` `append_entry`, `526.28 us` 1,000-entry verify, `19.25 us` Peppol XML, `21.32 us` JP-PINT XML; static-musl throughput `797,873 ops/s` (`1.25 us/op`) Merkle append, `669.1 us` per 1,000-entry verify (`1.49M entries/s`), `85,735 ops/s` ISO 20022 `pacs.008`, `479,818 ops/s` Swiss QR-bill, `48,397 ops/s` USDC tie-out; `k6` `12,816` reqs at `637.10 req/s`, `9.55 ms` p50 / `73.76 ms` p95 (`0` errors). Shared Cloud Run `actguard-suite-core` (`min=1`), Neon PG16 (`0.25 CU`), Cloudflare Workers, and 5-job CI.

- **D3 · [JPili/actguard-infra-chaos][repo-chaos]** ([Live Console][demo-chaos] · [Architecture Note][note-suite-chaos]) - Pre-release exogenous fault verification engine, embedded `chDB` OTel analytics (`Q1..Q4`), Hypothesis RLVR binary grader, and live Next.js 15 W3C Trace Waterfall console on Google Cloud Run `actguard-chaos-eval` (`min=0`) and Cloudflare Workers. Signed benchmarks: `chDB` queries `69,917` OTel spans (`1.96 MiB` / `2,058,160 B` Parquet) in `27.9 ms`; Cloud Run Job `NVIDIA L4` (`Qwen2.5-1.5B-Instruct`, `bfloat16`) measures `31.57 ms` p50 TTFT and `33.67 tok/s` p50 decode. Paired with CI/IaC-verified 3-node `kind` Helm v3 pod-kill checks, dual-cloud GCP/AWS + `U4` 3-node multi-silicon OpenTofu validation, and 8-job CI.

- **D4 · [JPili/turnbench-rtc][repo-turnbench]** ([Live Console][demo-turnbench]) - Real-time WebRTC and voice-AI telemetry workbench combining LiveKit Cloud Build Free SFU (`45s` TTL JWT gate, `3/hr/IP` and `25/day` caps in `GlobalGateDO` SQLite), browser `pc1 <-> pc2` ICE loopback, `AudioWorklet` barge-in latency measurement, `Bounded maxsize=80 Drop-Oldest` queue lab, and LiveKit `go_away` room-rotation simulation behind Cloudflare Workers (`3-job CI`). Signed Cloud Run Job `NVIDIA L4` voice benchmarks: `Kokoro-82M` `91.47 ms` p50 + `faster-whisper/small.en` `114.75 ms` p50 = `206.38 ms` p50 E2E (`697.1 MiB` peak VRAM).

- **17-Module B2B Order-to-Cash ERP & D5 Live Strangler-Fig Router** ([Anonymized 6-Module UI Mirror][demo-erp] · [Live Strangler Router][demo-strangler] · [Engineering Note][note-erp]) - Sole commercial owner (`Jul 2025 - Nov 2026`, `1,350+` commits, private client repo) across PHP 8.3, MySQL, JavaScript, and Microsoft Graph API (`X.509` OAuth 2.0 `8 MiB` SharePoint archiving, row-locked supplier booklet serials, order-date 30/60/90-day SOA aging with PDCs, streaming keyset backups, 4-role RBAC, reversible JSON rollbacks, PHPUnit/Jest/Playwright CI). Paired with the live **D5 Strangler-Fig Canary Router** on Cloud Run `erp-strangler-origin` (`min=0`, stateless PHP 8.3 + Go 1.27) and Cloudflare Workers: `0%->100%` PHP 8.3 -> Go 1.27 traffic split with `$0.01` float-drift and serial-race auto-halt + 1-click rollback.

## Secondary Engineering, OSS & Customer-Ops Sandboxes

- **[JPili/idempotent-webhook-ledger][repo-wh]** ([Engineering Note][note-wh]) - Clean-room Python 3 stdlib payment webhook and integer-cent ledger reference with raw-body `HMAC-SHA256`, replay windows, transactional `UNIQUE(event_id)` deduplication, and timeout reconciliation (`24/24` CI tests, Python 3.10-3.13).
- **Real-Time Python Streaming Client** ([Engineering Note][note-stream]) - Dual-channel 16 kHz PipeWire audio + change-gated screen client on Gemini Live (`Nov 2026 - Present`, drop-oldest `asyncio` queues, RMS VAD, failover, 13 Pytest modules).
- **Edge DNS & Email Auth Diagnostics** ([Engineering Note][note-dns]) - Wave-batched recursive DoH Worker (`Nov 2026 - Present`, 300s edge cache) auditing SPF, MX, DMARC, and MTA-STS across 44 sender platforms (`71/71` local + `4/4` live E2E).
- **Open-Source Contributions:**
  - **Merged:** [tensorpass/aiconnect#7][pr-aiconnect] (PHP 8.3 / WordPress MCP HTML-to-text spacing fix, 12 PHP unit tests) · [dreamshiftdev/dreamshift#3158][pr-dreamshift] (co-authored from [#2530][pr-dreamshift-orig], Node.js RFC 2047 Gmail reply parser fix).
  - **Open (under review):** [elevenlabs/packages#1316][pr-elevenlabs] (TypeScript / Preact fix guarding blocked `localStorage` in `@elevenlabs/convai-widget-core`, 5 Playwright tests) · [open-finance-ai/financy#55][pr-financy] (`idempotencyKey` support on local MCP draft tools) · [crawl4ai-cloud/crawl4ai-sdk#13][pr-crawl4ai] (`Idempotency-Key` on `POST /tools/batch`).
- **Compact Customer-Ops JS Gemini Workers (Secondary Sandboxes):**
  - **[JPili/ecom-agent-orchestrator][repo-orch]** ([Live Sandbox][demo-orch]) - Multi-store supervisor with single-use `HMAC-SHA256` human write approvals and HTTP 429 retry recovery (`35/35` smoke checks).
  - **[JPili/ai-lead-ops-agent][repo-lead]** ([Live Sandbox][demo-lead]) - Lead qualification agent with pre-LLM TCPA opt-out/prompt-injection gates and Flash failover (`9/9` test suites).
  - **[JPili/ecom-ai-triage-agent][repo-triage]** ([Live Sandbox][demo-triage]) - Order triage desk with pre-LLM injection refusal, anti-leakage lookup, and webhook JSON (`11/11` test groups).

## Engineering Notes & Interactive Mirrors

| Document | Focus | Links |
| :--- | :--- | :--- |
| **Fail-Closed AI Governance, Audit & Chaos Suite** | `ActGuard` (lease fencing, four-eyes RBAC, WASI/Firecracker/Temporal), `VeriLedger` (SHA-256 Merkle, Kani/WASM, Peppol/ISO 20022/QR/USDC), `ActGuard-Infra-Chaos` (`chDB` `Q1..Q4`, RLVR, L4 GPU, `kind`/OpenTofu) | [Note][note-suite] · [ActGuard][demo-actguard] · [VeriLedger][demo-veriledger] · [Trace Console][demo-chaos] |
| **TurnBench RTC** | Browser `pc1 <-> pc2` WebRTC loopback, `AudioWorklet` barge-in, `Bounded maxsize=80 Drop-Oldest`, LiveKit 45s TTL gate, L4 Kokoro + faster-whisper | [Repo][repo-turnbench] · [Live Console][demo-turnbench] |
| **B2B Order-to-Cash ERP & Strangler** | 17-module PHP 8.3 / MySQL ERP (`1,350+` commits) + `0%->100%` PHP 8.3 -> Go 1.27 canary router with `$0.01` drift & serial-race auto-halt | [UI Mirror][demo-erp] · [Live Strangler][demo-strangler] · [Note][note-erp] |
| **Idempotent Payment Webhooks** | Raw-body `HMAC-SHA256`, replay windows, `UNIQUE(event_id)` dedup, integer-cent checks, timeout recovery | [Note][note-wh] · [Repo][repo-wh] |
| **Real-Time Python Streaming Client** | Dual-channel 16 kHz PipeWire audio + change-gated screen streaming on Gemini Live (`13` Pytest modules) | [Note][note-stream] |
| **Edge DNS & Email Auth Engine** | Wave-batched DoH Worker for SPF, MX, DMARC, and MTA-STS across 44 platforms (`71/71` + `4/4` E2E) | [Note][note-dns] |

## Repository Layout

- `index.html` - Systems-first portfolio landing page served directly by GitHub Pages.
- `resume.html` and `Joshua_Pili_Resume.pdf` - Web resume and matching ATS-clean 1-page PDFs.
- `notes/` - Engineering write-ups covering architecture, failure modes, and trade-offs.
- `demos/` - Anonymized 6-module ERP UI mirror and `1200x630` Open Graph PNG cards (`og-portfolio.png`, `og-actguard.png`, `og-veriledger.png`, `og-actguard-chaos.png`, `og-turnbench-rtc.png`, `og-erp-strangler.png`).
- `robots.txt`, `sitemap.xml`, and `404.html` - Crawler directives, canonical sitemap, and static 404 recovery page.
- `.nojekyll` - Disables Jekyll preprocessing so static HTML and assets serve unchanged.

[badge-pages]: https://github.com/JPili/jpili.github.io/actions/workflows/pages/pages-build-deployment/badge.svg
[ci-pages]: https://github.com/JPili/jpili.github.io/actions/workflows/pages/pages-build-deployment
[portfolio]: https://jpili.github.io/
[resume]: https://jpili.github.io/resume.html
[pdf]: https://jpili.github.io/Joshua_Pili_Resume.pdf
[profile]: https://github.com/JPili
[linkedin]: https://www.linkedin.com/in/joshua-pili

[note-suite]: https://jpili.github.io/notes/distributed-systems-suite.html
[note-suite-vl]: https://jpili.github.io/notes/distributed-systems-suite.html#veriledger
[note-suite-chaos]: https://jpili.github.io/notes/distributed-systems-suite.html#chaos-iac
[note-erp]: https://jpili.github.io/notes/b2b-erp.html
[demo-erp]: https://jpili.github.io/demos/ledgercore-erp-anonymized.html
[demo-strangler]: https://erp-strangler-demo.statutorytelemetry.workers.dev
[note-wh]: https://jpili.github.io/notes/idempotent-webhooks.html
[note-stream]: https://jpili.github.io/notes/python-realtime-streaming.html
[note-dns]: https://jpili.github.io/notes/edge-dns-engine.html

[repo-actguard]: https://github.com/JPili/actguard
[demo-actguard]: https://actguard-console.basespan.workers.dev
[repo-veriledger]: https://github.com/JPili/veriledger
[demo-veriledger]: https://veriledger-edge.basespan.workers.dev
[repo-chaos]: https://github.com/JPili/actguard-infra-chaos
[demo-chaos]: https://actguard-infra-chaos-edge.basespan.workers.dev
[repo-turnbench]: https://github.com/JPili/turnbench-rtc
[demo-turnbench]: https://turnbench-rtc.basespan.workers.dev

[repo-orch]: https://github.com/JPili/ecom-agent-orchestrator
[demo-orch]: https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev
[repo-wh]: https://github.com/JPili/idempotent-webhook-ledger
[repo-lead]: https://github.com/JPili/ai-lead-ops-agent
[demo-lead]: https://ai-lead-ops-demo.statutorytelemetry.workers.dev
[repo-triage]: https://github.com/JPili/ecom-ai-triage-agent
[demo-triage]: https://ecom-ai-triage-demo.statutorytelemetry.workers.dev

[pr-aiconnect]: https://github.com/tensorpass/aiconnect/pull/7
[pr-dreamshift]: https://github.com/dreamshiftdev/dreamshift/pull/3158
[pr-dreamshift-orig]: https://github.com/dreamshiftdev/dreamshift/pull/2530
[pr-elevenlabs]: https://github.com/elevenlabs/packages/pull/1316
[pr-financy]: https://github.com/open-finance-ai/financy/pull/55
[pr-crawl4ai]: https://github.com/crawl4ai-cloud/crawl4ai-sdk/pull/13
