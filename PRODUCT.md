# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Hiring managers, engineering leads, and staff/principal engineers evaluating Joshua Pili for full-time remote or salaried EOR engineering roles (across APAC, EU CET, UK GMT, and US EST overlap, including Switzerland and the EU where Spanish EU citizenship requires no sponsorship).
  - **Situation and job:** Reviewing a candidate link from an application, GitHub profile, LinkedIn profile, or technical referral in 2 to 5 minutes to verify engineering depth, inspect live running systems and source code, read architecture trade-offs, and download or print an ATS-clean 1-page resume.
- **Secondary users:** Technical founders and operations leaders evaluating Joshua Pili for scoped B2B engineering sprints or retainers.
  - **Situation and job:** Checking end-to-end delivery evidence (production ERP ownership, fail-closed AI guardrails, idempotent billing/audit systems) and initiating direct email contact.

## Product Purpose

`jpili.github.io` is the canonical public engineering portfolio, web resume, and technical note hub for Joshua Pili. It exists to let technical evaluators verify real, running systems and source code directly rather than relying on resume bullet claims alone.

Success means an evaluator can move quickly from top-level positioning to verifiable evidence (live verification consoles, GitHub repositories, engineering architecture notes, and the 1-page resume PDF) and reach out directly at `joshua@statutorytelemetry.com`.

## Positioning

- **Canonical role positioning:** `AI Systems, Solutions & Product Deployment Engineer` (unified canonical headline across portfolio and resume; `resume.html` currently uses `AI Systems, Distributed Backend & Product Deployment Engineer` and should align in a future copy pass).
- **Differentiating mechanism:** Proof-first systems verification rather than static project screenshots or marketing claims. Complex operational, compliance, and reconciliation rules are backed by fail-closed production patterns, live zero-PII verification consoles, formal proofs (`Kani CBMC`, `TLA+`, `Proptest`), signed benchmark runs (`c3-standard-4`, `k6`, Cloud Run Job `NVIDIA L4`), reversible rollbacks, and merged upstream open-source PRs.

## Operating Context

- **Evaluation environment:** Desktop and mobile web browsers, recruiter and hiring-manager ATS workflows (downloading `Joshua_Pili_Resume.pdf` or printing `resume.html` and `index.html`), and social/link-preview unfurling via `1200x630` Open Graph cards (`demos/og-*.png`) and JSON-LD (`ProfilePage` and `TechArticle`).
- **Hosting and deployment:** Zero-build static site served directly by GitHub Pages from the `main` branch of `github.com/JPili/jpili.github.io` with `.nojekyll` enabled (all committed repository files at the root are publicly readable on GitHub and served over HTTP).
- **Direct channels:** Web resume (`resume.html`), matching 1-page PDF (`Joshua_Pili_Resume.pdf`), GitHub (`https://github.com/JPili`), LinkedIn (`https://www.linkedin.com/in/joshua-pili`), and direct email (`mailto:joshua@statutorytelemetry.com`).

## Capabilities and Constraints

### Scope and Surface Boundaries
- **Governed surfaces:** Core portfolio and documentation pages only: `index.html`, `resume.html` (paired with `Joshua_Pili_Resume.pdf`), `404.html`, and the five canonical engineering notes in `notes/` (`distributed-systems-suite.html`, `b2b-erp.html`, `idempotent-webhooks.html`, `python-realtime-streaming.html`, `edge-dns-engine.html`).
- **Excluded boundaries:** `demos/ledgercore-erp-anonymized.html` (linked standalone 6-of-17 ERP UI mirror with its own product interface), `demos/cre-intelligence-ui-preview.html` (unlinked `noindex, nofollow` preview excluded from portfolio governance), and `notes/wholesale-erp.html` (`noindex, follow` redirect stub to `notes/b2b-erp.html`).

### Technical and Hosting Constraints
- Zero-build static HTML/CSS delivery on GitHub Pages (`.nojekyll`, no bundler or server-side runtime required).
- Print-ready `@media print` support on `index.html` and `resume.html`, preserving factual parity with the 1-page `Joshua_Pili_Resume.pdf`.
- No server-side state, authentication, or user tracking pixels/analytics scripts.
- `PRODUCT.md` and `.impeccable/` configuration files are intended to be committed to this public `.nojekyll` repository and must remain strictly public-safe at all times.

### Isolation and Public Truthfulness Constraints
- Live consoles on `basespan.workers.dev` (`ActGuard`, `VeriLedger`, `ActGuard-Infra-Chaos`, `TurnBench RTC`) remain neutral evaluation consoles and do not link back to `jpili.github.io` or freelance surfaces.
- Prior commercial ERP delivery (`Jul 2025 - Nov 2026`, `1,356` commits, 17-module PHP 8.3 and MySQL order-to-cash ERP) must remain strictly anonymized as `Confidential B2B Client` with zero client names, domains, or unverified revenue/record claims.
- State work authorization precisely: Spanish (EU) and Philippine citizen, work-authorized in Switzerland and the EU with no sponsorship required (avoid imprecise citizenship or visa shorthand).
- State language fluency honestly (native-fluent English; do not claim spoken Spanish or German fluency), and never add unverified degree claims, fabricated employment spans, unbenchmarked latency figures, or unbacked stack items.

## Brand Commitments

- **Identity:** Joshua Pili (`JPili`, `jpili.github.io`, `joshua@statutorytelemetry.com`).
- **Voice:** Direct, precise, peer-level engineering prose grounded in verifiable implementation facts, explicit boundaries (live console vs CI/IaC verification), and concrete numbers. Zero hype, zero filler, and zero fabricated social proof.
- **Availability framing:** Full-time remote, salaried EOR, and scoped B2B engagements; Manila, Philippines (`UTC+8`) with stated overlap across APAC (`UTC+8`), EU CET (`08:00-17:00`), UK GMT (`09:00-16:00`), and US EST (`08:00-12:00`).

## Evidence on Hand

### Live Verification Consoles (Synthetic Zero-PII Fixtures)
- `ActGuard` (`https://github.com/JPili/actguard`, `https://actguard-console.basespan.workers.dev`) - Go 1.27 / PostgreSQL 16 / Next.js 15 fail-closed AI action approval gateway, `wazero` WASI vs Firecracker KVM benchmarks, Temporal replay, and `k6` load run.
- `VeriLedger` (`https://github.com/JPili/veriledger`, `https://veriledger-edge.basespan.workers.dev`) - static-musl Rust SHA-256 Merkle double-entry audit ledger, Kani CBMC formal proofs, WASM browser verifier, and Peppol / EU ViDA / JP-PINT / ISO 20022 / Swiss QR-bill / Base-Sepolia USDC checks.
- `ActGuard-Infra-Chaos` (`https://github.com/JPili/actguard-infra-chaos`, `https://actguard-infra-chaos-edge.basespan.workers.dev`) - Python 3.12 fault verification, `chDB` OTel Parquet analytics, Hypothesis RLVR, Cloud Run Job `NVIDIA L4` inference benchmarks, W3C Trace Waterfall console, plus CI/IaC-verified `kind` Helm v3 and OpenTofu suites.

- `TurnBench RTC` (`https://github.com/JPili/turnbench-rtc`, `https://turnbench-rtc.basespan.workers.dev`) - WebRTC `pc1 <-> pc2` loopback, `AudioWorklet` barge-in probe, bounded drop-oldest queue lab, LiveKit Cloud Build Free SFU gate, and `NVIDIA L4` `Kokoro-82M` + `faster-whisper` voice latency benchmarks.
- `ERP Strangler-Fig Canary Router` (`https://erp-strangler-demo.statutorytelemetry.workers.dev`) - live `0%->100%` PHP 8.3 to Go 1.27 traffic split with `$0.01` float-drift and serial-race auto-halt and 1-click rollback.

### Commercial ERP, Secondary Repos, OSS, and Assets
- 17-module B2B Order-to-Cash ERP (`Jul 2025 - Nov 2026`, `1,356` commits, Confidential B2B Client), paired with the anonymized 6-module static UI mirror (`demos/ledgercore-erp-anonymized.html`) and engineering note (`notes/b2b-erp.html`).
- `JPili/idempotent-webhook-ledger` (`notes/idempotent-webhooks.html`, 24/24 CI tests), Real-Time Python Streaming Client (`notes/python-realtime-streaming.html`, 13 Pytest modules), and Edge DNS & Email Auth Diagnostics (`notes/edge-dns-engine.html`, 71/71 local + 4/4 live E2E).
- Open-source contributions: merged `tensorpass/aiconnect#7` and `dreamshiftdev/dreamshift#3158` (co-authored from `#2530`); open under review `open-finance-ai/financy#55` and `crawl4ai-cloud/crawl4ai-sdk#13`.
- Compact Cloudflare Workers customer-ops sandboxes (`JPili/ecom-agent-orchestrator`, `JPili/ai-lead-ops-agent`, `JPili/ecom-ai-triage-agent`), plus `resume.html`, `Joshua_Pili_Resume.pdf`, `README.md`, `notes/*.html`, `demos/og-*.png`, `robots.txt`, `sitemap.xml`, and `.github/SECURITY.md`.

### Explicit Absences (Do Not Fabricate)
- No public client testimonials, quotes, endorsements, or client company logos.
- No third-party press mentions, awards, external case-study PDFs, public pricing tiers, SLA tables, or salaried employment certificates.
- No personal portrait photography or studio headshots on hand.
- No public source repository for the private 17-module B2B ERP (only the anonymized mirror, live strangler router, and engineering note).

## Product Principles

1. **Verifiable artifacts first:** Every major capability claim must trace directly to a live console, public repository, engineering note, benchmark record, or merged PR.
2. **Explicit scope honesty:** Clearly distinguish live runtime surfaces from CI/IaC-verified checks and synthetic zero-PII fixtures from private client production systems.
3. **Zero-friction evaluation:** Keep every core page fast, static, readable without login walls, and cleanly printable alongside the 1-page PDF resume.
4. **Clean boundary isolation:** Keep the core portfolio, standalone demo mirrors, and neutral `basespan.workers.dev` consoles cleanly separated so evaluation contexts never bleed into each other.

## Accessibility & Inclusion

- **Target standard:** WCAG 2.1 AA across all governed portfolio, resume, and engineering-note pages.
- **Required baseline behaviors:** Full keyboard navigability with visible focus indicators and skip-to-content links, semantic landmark and heading hierarchy, descriptive `alt` text on preview cards, `prefers-reduced-motion` compliance, responsive touch targets on coarse pointers, and clean `@media print` output.
