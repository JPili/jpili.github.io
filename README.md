# Joshua Pili - Portfolio, Resume & Engineering Notes

[![Pages][badge-pages]][ci-pages]

Source repository for **[jpili.github.io][portfolio]**, a zero-build static portfolio site hosted on GitHub Pages (`.nojekyll` + `index.html`).

**AI Systems, Solutions & Product Deployment Engineer** · Open to **Full-Time Remote, Salaried EOR & B2B** · Manila, Philippines (UTC+8 · EU & PH Citizen · CH FMPA & EU, No Sponsorship).

Turns complex operational, compliance, and reconciliation rules into fail-closed production systems verified by automated tests, ledger checks, and reversible rollbacks.

- **Live Portfolio:** [jpili.github.io][portfolio]
- **Resume (Web):** [jpili.github.io/resume.html][resume]
- **Resume (1-Page PDF):** [Joshua_Pili_Resume.pdf][pdf]
- **GitHub Profile:** [github.com/JPili][profile]
- **LinkedIn:** [linkedin.com/in/joshua-pili][linkedin]
- **Contact:** [joshua@statutorytelemetry.com](mailto:joshua@statutorytelemetry.com)

## Production Systems, AI Guardrails & Live Sandboxes

### Commercial Production ERP (Private Client Repo)

- **17-Module B2B Order-to-Cash & Invoicing ERP** ([Anonymized 6-Module UI Mirror][demo-erp] · [Engineering Note][note-erp]) - Sole commercial owner (Jul 2025 - Nov 2026, 1,350+ commits) across PHP 8.3, MySQL, JavaScript, and Microsoft Graph API: row-locked supplier-scoped booklet serials, order-date 30/60/90-day AR/SOA aging with post-dated checks, automated X.509 OAuth 2.0 SharePoint archiving (8 MiB resumable chunks), flat-memory streaming keyset backups, 4-role RBAC, reversible JSON audit rollbacks, and PHPUnit/Jest/Playwright CI.

### AI Action Control Plane & Live Customer-Ops Sandboxes

Live consoles and sandboxes run on synthetic zero-PII fixtures behind Cloudflare Workers.

- **[JPili/actguard][repo-actguard]** ([Live Console][demo-actguard] · [Architecture Note][note-suite]) - Fail-closed approval gateway governing AI tool calls, MCP requests, and test-mode Stripe webhooks (`whsec_test_*`, +/-300s replay window) via SQL four-eyes RBAC, `ON CONFLICT` idempotency, `SKIP LOCKED` lease fencing, `NEEDS_RECONCILIATION` crash quarantine, `@jpili/actguard` TypeScript 5.7 SDK/CLI/GH Action, OIDC JWKS, Next.js 15.2 console, Cloudflare Workers edge gate, and 5/5 CI (Go 1.27, PostgreSQL 16 `-race`, Vitest, Playwright).

- **[JPili/ecom-agent-orchestrator][repo-orch]** ([Live Sandbox][demo-orch]) - Multi-store e-commerce AI supervisor enforcing single-use `HMAC-SHA256` human write approvals, HTTP 429 retry recovery, and server-clamped specialist policies (35/35 smoke checks).

- **[JPili/ai-lead-ops-agent][repo-lead]** ([Live Sandbox][demo-lead]) - Multi-channel lead qualification agent enforcing deterministic pre-LLM TCPA opt-out and prompt-injection gates, automatic Gemini Flash failover, and verified-vs-inferred fact separation (9/9 test suites).

- **[JPili/ecom-ai-triage-agent][repo-triage]** ([Live Sandbox][demo-triage]) - E-commerce support and order triage desk pairing pre-LLM prompt-injection refusals, anti-leakage order retrieval, post-LLM policy enforcement, and structured webhook JSON output (11/11 test groups).

## Verifiable Systems, Audit Controls & Engineering Depth

Live consoles run on synthetic zero-PII fixtures behind Cloudflare Workers; Kubernetes (`kind` pod-kill), OpenTofu (`tofu test` / `tflint` / `checkov`), and `k6` suites are CI/IaC-verified in GitHub Actions.

- **[JPili/veriledger][repo-veriledger]** ([Live Console][demo-veriledger] · [Architecture Note][note-suite-vl]) - Tamper-evident double-entry audit ledger and synthetic Peppol BIS 3.0 / EU ViDA / JP-PINT validator in static-musl Rust (non-root distroless, Axum REST, Tonic 0.14 HTTP/2 gRPC, PostgreSQL 16 deferred triggers, SHA-256 Merkle chain with 10k-case Proptest, Kafka/Redpanda outbox tail re-hydrator; Criterion: `27.9 us` append, `7.53 ms` 1k-chain verify; in-memory/mock-Kafka: `459.9 req/s`, `12.3 ms` p50, `11.2-20.3 MB` RSS; 3/3 CI).

- **[JPili/actguard-infra-chaos][repo-chaos]** ([Live Console][demo-chaos] · [Architecture Note][note-suite-chaos]) - Pre-release fault verification engine and live Next.js 15.1.6 W3C Trace Waterfall console in Python 3.12 FastAPI (pure-HTTP OTLP) and a 512 MB consolidated Render container, paired with CI/IaC-verified 3-node `kind` Helm v3 pod-kill checks, dual-cloud GCP/AWS OpenTofu validation, and `k6` load scripts (8/8 CI).

- **[JPili/idempotent-webhook-ledger][repo-wh]** ([Engineering Note][note-wh]) - Clean-room Python 3 stdlib payment webhook and integer-cent ledger reference with raw-body `HMAC-SHA256`, replay windows, transactional `UNIQUE(event_id)` deduplication, and timeout reconciliation (24/24 CI tests, Python 3.10-3.13).

## Engineering Notes & Interactive Mirror

| Document | Focus | Links |
| :--- | :--- | :--- |
| **B2B Order-to-Cash ERP** | 17-module PHP 8.3 / MySQL ERP (Jul 2025 - Nov 2026, 1,350+ commits): row-locked serials, AR/SOA aging, chunked Graph sync, JSON rollbacks, keyset backups | [UI Mirror][demo-erp] · [Note][note-erp] |
| **Fail-Closed AI Governance & Audit Suite** | `ActGuard` (approvals, four-eyes RBAC, lease fencing, MCP), `VeriLedger` (SHA-256 Merkle ledger, Peppol/ViDA/JP-PINT), `ActGuard-Infra-Chaos` (FastAPI fault harness, W3C Trace Waterfall, CI-verified IaC) | [Note][note-suite] · [ActGuard][demo-actguard] · [VeriLedger][demo-veriledger] · [Trace Console][demo-chaos] |
| **Idempotent Payment Webhooks** | Raw-body `HMAC-SHA256`, replay windows, transactional `UNIQUE(event_id)` dedup, integer-cent checks, timeout recovery | [Note][note-wh] · [Repo][repo-wh] |
| **Real-Time Python Streaming Client** | Dual-channel 16 kHz PipeWire audio + change-gated screen client on Gemini Live (`Nov 2026 - Present`, `asyncio` queues, RMS VAD, failover, 13 Pytest modules) | [Note][note-stream] |
| **Edge DNS & Email Auth Engine** | Wave-batched DoH Worker (`Nov 2026 - Present`, 300s cache) for SPF, MX, DMARC, and MTA-STS across 44 platforms (71/71 local + 4/4 live E2E) | [Note][note-dns] |

## Open-Source Contributions

- **Merged:**
  - [tensorpass/aiconnect#7][pr-aiconnect] - PHP 8.3 / WordPress MCP HTML-to-text block-tag spacing fix (`plain_text()`), verified with 12 PHP unit tests.
  - [dreamshiftdev/dreamshift#3158][pr-dreamshift] (co-authored from [#2530][pr-dreamshift-orig]) - Node.js Gmail reply fix keeping commas inside RFC 2047 encoded sender names as one recipient (`kit/lib/inboxsync.mjs`).
- **Open (under review):**
  - [open-finance-ai/financy#55][pr-financy] - Optional `idempotencyKey` support and header validation on local MCP draft tools.
  - [crawl4ai-cloud/crawl4ai-sdk#13][pr-crawl4ai] - Optional `Idempotency-Key` header support on `POST /tools/batch`.

## Repository Layout

- `index.html` - Portfolio landing page served directly by GitHub Pages.
- `resume.html` and `Joshua_Pili_Resume.pdf` - Web resume and matching ATS-clean 1-page PDF.
- `notes/` - Five engineering write-ups covering architecture, failure modes, and trade-offs.
- `demos/` - Anonymized 6-module ERP UI mirror and Open Graph preview assets.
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
[note-wh]: https://jpili.github.io/notes/idempotent-webhooks.html
[note-stream]: https://jpili.github.io/notes/python-realtime-streaming.html
[note-dns]: https://jpili.github.io/notes/edge-dns-engine.html

[repo-actguard]: https://github.com/JPili/actguard
[demo-actguard]: https://actguard-console.basespan.workers.dev
[repo-veriledger]: https://github.com/JPili/veriledger
[demo-veriledger]: https://veriledger-edge.basespan.workers.dev
[repo-chaos]: https://github.com/JPili/actguard-infra-chaos
[demo-chaos]: https://actguard-infra-chaos-edge.basespan.workers.dev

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
[pr-financy]: https://github.com/open-finance-ai/financy/pull/55
[pr-crawl4ai]: https://github.com/crawl4ai-cloud/crawl4ai-sdk/pull/13
