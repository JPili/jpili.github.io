# Joshua Pili - Portfolio, Resume & Engineering Notes

[![Pages][badge-pages]][ci-pages]

Source repository for **[jpili.github.io][portfolio]**, a zero-build static portfolio site hosted on GitHub Pages (`.nojekyll` + `index.html`).

**Full-Stack & Systems Engineer** · Open to **Full-Time Remote, Salaried EOR & B2B** · Manila, Philippines (UTC+8 · EU/EEA & PH citizen).

- **Live Portfolio:** [jpili.github.io][portfolio]
- **Resume (Web):** [jpili.github.io/resume.html][resume]
- **Resume (1-Page PDF):** [Joshua_Pili_Resume.pdf][pdf]
- **GitHub Profile:** [github.com/JPili][profile]
- **LinkedIn:** [linkedin.com/in/joshua-pili][linkedin]
- **Contact:** [joshua@statutorytelemetry.com](mailto:joshua@statutorytelemetry.com)

## Engineering Notes & Interactive Mirror

| Document | Focus | Links |
| :--- | :--- | :--- |
| **B2B Order-to-Cash ERP** | 17-module PHP 8.3 / MySQL ERP (Jul 2025 - Nov 2026, 1,350+ commits), row-locked supplier-scoped invoice/receipt serials, Date Order SOA with PDCs, chunked Graph sync, reversible JSON rollbacks, streaming keyset backups | [Note][note-erp] · [UI Mirror][demo-erp] |
| **Idempotent Payment Webhooks** | Raw-body `HMAC-SHA256`, signed-timestamp replay windows, transactional `UNIQUE(event_id)` dedup, integer-cent checks, timeout recovery | [Note][note-wh] · [Repo][repo-wh] |
| **Real-Time Python Streaming Client** | Dual-channel 16 kHz PipeWire PCM audio and change-gated screen client on Gemini Live (`Nov 2026 - Present`, `asyncio` queues, RMS hybrid VAD, failover, 13 Pytest modules) | [Note][note-stream] |
| **Edge DNS & Email Auth Engine** | Wave-batched recursive DoH Cloudflare Worker (`Nov 2026 - Present`, 300s cache) for SPF budgets, MX, DMARC alignment, and MTA-STS across 44 sender platforms with Playwright-gated 3-tier CI (94/94 tests) | [Note][note-dns] |

## Flagship Public Repositories

Workers sandboxes run on synthetic fixtures; the Python ledger is clean-room stdlib code.

- **[JPili/ecom-agent-orchestrator][repo-orch]** ([Live Sandbox][demo-orch]) - Cloudflare Workers multi-store AI supervisor sandbox (synthetic fixtures, single-use `HMAC-SHA256` write approvals, 35/35 smoke checks).
- **[JPili/idempotent-webhook-ledger][repo-wh]** ([Engineering Note][note-wh]) - Clean-room Python 3 stdlib payment webhook and integer-cent ledger engine (24/24 CI tests, Python 3.10-3.13).
- **[JPili/ai-lead-ops-agent][repo-lead]** ([Live Demo][demo-lead]) - Cloudflare Workers multi-channel lead qualification agent with pre-LLM TCPA and prompt-injection gates (9/9 tests).
- **[JPili/ecom-ai-triage-agent][repo-triage]** ([Live Demo][demo-triage]) - Cloudflare Workers e-commerce support triage desk with anti-leakage retrieval and structured webhook output (11/11 test groups).

## Open-Source Contributions

- **Merged:**
  - [tensorpass/aiconnect#7][pr-aiconnect] - PHP 8.3 / WordPress MCP HTML-to-text block-tag spacing fix (`plain_text()`), verified with 12 PHP unit tests.
  - [taskdeskdev/taskdesk#3158][pr-taskdesk] (co-authored from [#2530][pr-taskdesk-orig]) - Node.js Gmail reply fix keeping commas inside RFC 2047 encoded sender names as one recipient (`kit/lib/inboxsync.mjs`).
- **Open (under review):**
  - [open-finance-ai/financy#55][pr-financy] - Optional `idempotencyKey` support and header validation on local MCP draft tools.
  - [crawl4ai-cloud/crawl4ai-sdk#13][pr-crawl4ai] - Optional `Idempotency-Key` header support on `POST /tools/batch`.

## Repository Layout

- `index.html` - Portfolio landing page served directly by GitHub Pages.
- `resume.html` and `Joshua_Pili_Resume.pdf` - Web resume and matching ATS-clean 1-page PDF.
- `notes/` - Four engineering write-ups covering architecture, failure modes, and trade-offs.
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

[note-erp]: https://jpili.github.io/notes/b2b-erp.html
[demo-erp]: https://jpili.github.io/demos/ledgercore-erp-anonymized.html
[note-wh]: https://jpili.github.io/notes/idempotent-webhooks.html
[note-stream]: https://jpili.github.io/notes/python-realtime-streaming.html
[note-dns]: https://jpili.github.io/notes/edge-dns-engine.html

[repo-orch]: https://github.com/JPili/ecom-agent-orchestrator
[demo-orch]: https://ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev
[repo-wh]: https://github.com/JPili/idempotent-webhook-ledger
[repo-lead]: https://github.com/JPili/ai-lead-ops-agent
[demo-lead]: https://ai-lead-ops-demo.statutorytelemetry.workers.dev
[repo-triage]: https://github.com/JPili/ecom-ai-triage-agent
[demo-triage]: https://ecom-ai-triage-demo.statutorytelemetry.workers.dev

[pr-aiconnect]: https://github.com/tensorpass/aiconnect/pull/7
[pr-taskdesk]: https://github.com/taskdeskdev/taskdesk/pull/3158
[pr-taskdesk-orig]: https://github.com/taskdeskdev/taskdesk/pull/2530
[pr-financy]: https://github.com/open-finance-ai/financy/pull/55
[pr-crawl4ai]: https://github.com/crawl4ai-cloud/crawl4ai-sdk/pull/13
