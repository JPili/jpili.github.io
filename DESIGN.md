---
name: jpili.github.io
description: Precision metrology specification plate design system for Joshua Pili's engineering portfolio, web resume, and technical notes.
colors:
  signal-orange: "#b83808"
  signal-orange-deep: "#942a03"
  rail-signal-amber: "#ea7040"
  verified-bg: "#e7f2ec"
  verified-ink: "#125b3a"
  verified-rule: "#9fc7b1"
  open-review-bg: "#f9f1df"
  open-review-ink: "#6b4506"
  open-review-rule: "#d9be83"
  pebble-chassis: "#e4e4e2"
  calibration-well: "#f3f2ee"
  recessed-well: "#ecebe6"
  anodized-graphite: "#1b1d1f"
  rail-muted: "#c8c5bc"
  carbon-ink: "#151719"
  slate-muted: "#474b4f"
  hairline-rule: "#b9b7af"
  hairline-soft: "#cbc9c1"
  signal-ink: "#ffffff"
typography:
  display:
    fontFamily: '"Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: "clamp(2.1rem, 4.2vw, 2.85rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: '"Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: "clamp(1.85rem, 4vw, 2.35rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: '"Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: "1.32rem"
    fontWeight: 700
    lineHeight: 1.24
    letterSpacing: "-0.02em"
  body:
    fontFamily: '"Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: "0em"
  label:
    fontFamily: '"Chivo Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.03em"
rounded:
  plate: "2px"
  indicator: "50%"
spacing:
  xs: "6px"
  sm: "12px"
  md: "18px"
  lg: "22px"
  xl: "28px"
  2xl: "42px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.plate}"
    padding: "9px 14px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-deep}"
    textColor: "{colors.signal-ink}"
  button-secondary:
    backgroundColor: "{colors.calibration-well}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.plate}"
    padding: "9px 14px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.pebble-chassis}"
    textColor: "{colors.carbon-ink}"
  filter-chip:
    backgroundColor: "{colors.calibration-well}"
    textColor: "{colors.carbon-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "6px 11px"
    height: "36px"
  filter-chip-active:
    backgroundColor: "{colors.anodized-graphite}"
    textColor: "{colors.calibration-well}"
  instrument-bay:
    backgroundColor: "{colors.calibration-well}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.plate}"
    padding: "18px 22px"
  address-rail:
    backgroundColor: "{colors.anodized-graphite}"
    textColor: "{colors.calibration-well}"
    typography: "{typography.label}"
    height: "46px"
  provenance-tag:
    backgroundColor: "{colors.recessed-well}"
    textColor: "{colors.carbon-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "2px 7px"
  provenance-tag-live:
    backgroundColor: "{colors.verified-bg}"
    textColor: "{colors.verified-ink}"
  badge-open:
    backgroundColor: "{colors.open-review-bg}"
    textColor: "{colors.open-review-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "2px 8px"
  document-sheet:
    backgroundColor: "{colors.calibration-well}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.plate}"
    padding: "36px 40px 40px"
---

# Design System: jpili.github.io Metrology Specification Plate

## Overview

**Creative North Star: "The Precision Metrology Plate"**

This system treats an engineer's public portfolio, resume, and technical notes as calibrated test equipment rather than marketing slides. A matte aluminum chassis grounds recessed instrument wells, hairline metric strips, and an anodized graphite address rail so evaluators scan runtime provenance, benchmark tables, and source links in seconds.

Surfaces rely on tonal step changes and crisp structural hairlines instead of soft card blurs, decorative gradients, or floating drop shadows. In the shipped implementation, the outer chassis settled on a slightly cooler gray (`colors.pebble-chassis`) paired with the compact top address rail (`components.address-rail`) so the split specification header and opening verification bays fit cleanly above the fold. Every page compiles zero-build HTML and CSS with full keyboard focus rings and high-contrast monochrome print stylesheets.

**Key Characteristics:**
- Industrial geometric sans headings paired with strictly tabular monospace indices and metrics.
- Matte aluminum chassis separating bright calibration wells from recessed specification strips.
- International safety orange reserved exclusively for primary actions, bay codes, active role titles, and focus detents.
- Explicit provenance tags separating live runtime consoles from CI/IaC verification and open-source review state.
- Print-first document parity collapsing screen chrome into clean white paper sheets on demand.

## Colors

A disciplined warm-neutral instrument palette anchors high-contrast carbon typography, reserving saturated hues strictly for action detents and verification state badges.

### Primary
- **Signal Orange** (`colors.signal-orange`): Primary action button fill, hero role title, numbered bay codes, inline text links, skip-to-content background, focus outlines, and the top rail's bottom accent border.
- **Signal Orange Deep** (`colors.signal-orange-deep`): Hover state fill for primary action buttons and hover underline state for inline prose and bay links.
- **Rail Signal Amber** (`colors.rail-signal-amber`): High-luminance status indicator dot, hover underline rule, and keyboard focus outline inside the dark anodized address rail where darker orange would lose contrast.

### Secondary
- **Verified Mint Surface** (`colors.verified-bg`): Background fill for live console provenance tags and merged open-source pull request badges.
- **Verified Forest Ink** (`colors.verified-ink`): High-contrast text color inside live runtime tags and merged PR badges.
- **Verified Mint Rule** (`colors.verified-rule`): Crisp hairline border enclosing live runtime tags and merged PR badges.

### Tertiary
- **Open Review Amber Surface** (`colors.open-review-bg`): Background fill for open pull request status badges awaiting maintainer review.
- **Open Review Umber Ink** (`colors.open-review-ink`): High-contrast text color inside open pull request badges.
- **Open Review Amber Rule** (`colors.open-review-rule`): Crisp hairline border enclosing open pull request badges.

### Neutral
- **Pebble Chassis** (`colors.pebble-chassis`): Full-bleed outer page canvas and hover background for secondary outline buttons.
- **Calibration Well** (`colors.calibration-well`): Primary elevated plate surface for hero frames, verification bays, open-source ledgers, capability matrices, and document sheets, plus primary text inside the dark address rail.
- **Recessed Well** (`colors.recessed-well`): Subtle inset tonal well for hero metadata ledgers, tabular metric strips, table headers, inline code spans, preformatted blocks, and neutral CI/IaC provenance tags.
- **Anodized Graphite** (`colors.anodized-graphite`): Full-width top address rail surface, active scope-filter chip fill, secondary button borders, and heavy section divider rules.
- **Rail Muted Silver** (`colors.rail-muted`): Resting link and status readout ink inside the dark address rail.
- **Carbon Ink** (`colors.carbon-ink`): Primary headings, emphasized specification labels, metric readouts, and high-contrast body text.
- **Slate Muted** (`colors.slate-muted`): Supporting prose, narrative paragraphs, technical stack summaries, and ledger keys.
- **Hairline Rule** (`colors.hairline-rule`): Primary structural borders around bays, sheets, preview frames, code blocks, and horizontal metric strips.
- **Hairline Soft** (`colors.hairline-soft`): Secondary internal dividers between ledger rows, vertical metric columns, specification headers, and inline code borders.
- **Signal Ink** (`colors.signal-ink`): Text on solid signal-orange primary buttons and skip-to-content links, plus the paper background in print mode.

### Named Rules
**The Reserved Signal Rule.** Safety orange appears only on primary actions, active role titles, bay identifiers, text links, focus rings, and the rail accent edge, keeping total chromatic coverage tight so interactive detents never compete with benchmark data.

**The Monochrome Print Parity Rule.** When `@media print` engages, chassis tints, status badges, and signal accents collapse onto `colors.signal-ink` paper with dark monochrome ink so printed portfolios and resumes stay crisp in any grayscale ATS parser.

## Typography

**Display Font:** Archivo (system sans fallback)
**Body Font:** Archivo (system sans fallback)
**Label/Mono Font:** Chivo Mono (system monospace fallback)

**Character:** Compact, square-shouldered industrial grotesk proportions paired with clean tabular monospace figures create immediate parity between architectural narrative and benchmark telemetry.

### Hierarchy
- **Display** (`typography.display`): Hero name plate on the portfolio opening header, using `text-wrap: balance` to keep multi-word names compact.
- **Headline** (`typography.headline`): Page-level `h1` titles on the web resume, engineering notes, and 404 recovery sheet.
- **Title** (`typography.title`): Section headers, verification bay headings (`1.1875rem`), open-source ledger headings (`1.125rem`), and article subheadings (`1.18rem`).
- **Body** (`typography.body`): Narrative prose and technical summaries, constrained between `66ch` and `74ch` in reading sheets and bay cards for rapid scanning (`0.905rem` in bays, `0.975rem` in engineering notes).
- **Label** (`typography.label`): Address rail links, bay indices, provenance tags, uppercase metric keys (`0.6875rem`), table column headers, and filter chips, enforced globally with `font-variant-numeric: tabular-nums`.

### Named Rules
**The Tabular Calibration Rule.** Numeric benchmarks, dates, commit counts, and ledger readouts always inherit `tabular-nums` so vertical columns and inline figures align without horizontal jitter; code blocks and printed resume text disable typographic ligatures (`font-variant-ligatures: none`) to preserve exact symbol fidelity.

## Layout

Two width containers organize the site by reading mode: a `1320px` wide chassis container (`spacing.xl` horizontal padding) for the multi-column portfolio grid, and an `880px` narrow reading container for the resume sheet, engineering notes, and 404 recovery card. Across the top of every page sits a flush full-bleed anodized address rail (`components.address-rail`) capped by a `3px` bottom signal border.

The portfolio hero splits asynchronously at `minmax(0, 1.38fr) minmax(0, 1fr)`, placing identity, thesis, and fast-read summary strip beside a 4-row metadata ledger and action buttons. Below, verification bays arrange in a 2-column grid (`spacing.md` gap) with full-span wide bays splitting `minmax(0, 1.16fr) minmax(0, 0.94fr)` between specification prose and `1200 / 630` preview imagery. Secondary customer-ops sandboxes and the core technical stack share unified 3-column divided strips rather than disconnected card grids.

At `58em` (`928px`), the hero split, 2-column bay grid, 3-column strips, and 404 recovery grid collapse to single columns while the right-hand rail status indicator hides to keep navigation uncluttered. At `47.5em` (`760px`), rail links wrap cleanly, 3-up and 4-up metric strips stack into 2-column grids, and all interactive links and buttons enforce a `44px` minimum height (also enforced globally for `(pointer: coarse)` inputs). In `@media print`, navigation chrome hides while the portfolio switches to a compact 2-column print grid (`0.45in` margins) and the resume locks to a single letter portrait sheet (`0.44in 0.45in` margins).

### Named Rules
**The Divided Plate Rule.** Related multi-part comparisons such as metric strips, customer-ops sandboxes, and the 3-column stack matrix live inside one shared outer frame divided by internal vertical `1px` rules instead of stacking nested cards inside cards.

## Elevation & Depth

This system uses tonal surface stepping and crisp `1px` borders as its primary depth model, keeping ambient shadows minimal so surfaces read like machined hardware plates seated inside an aluminum frame. Resting instrument bays, hero plates, ledgers, and document sheets carry only a whisper-thin `1px` bottom contact shadow, reserving stronger lift strictly for interactive hover states, deep-linked target anchors, and the floating accessibility skip link. In `@media print`, all shadows strip to `none`.

### Shadow Vocabulary
- **Well Resting** (`box-shadow: 0 1px 2px rgba(21, 23, 25, 0.05)`): Subtle ambient seating under `colors.calibration-well` plates against `colors.pebble-chassis`.
- **Preview Frame Hover** (`box-shadow: 0 3px 10px rgba(21, 23, 25, 0.1)`): Crisp tactile lift when hovering clickable `1200 / 630` console preview frames.
- **Skip Link Overlay** (`box-shadow: 0 4px 12px rgba(21, 23, 25, 0.22)`): High-elevation floating anchor shown when keyboard focus activates the skip-to-content link.
- **Target Bay Ring** (`box-shadow: 0 0 0 1px var(--signal)`): Instant registration highlight applied alongside a signal border when jumping directly to a bay anchor.

### Named Rules
**The Tonal Well Rule.** Depth comes primarily from stepping between `colors.pebble-chassis`, `colors.calibration-well`, and `colors.recessed-well` separated by hairline borders rather than heavy elevation blurs.

## Shapes

Every structural container, interactive button, provenance tag, preview frame, and code block shares a single crisp `rounded.plate` micro-chamfer so the entire interface reads as precision sheet metal rather than soft rounded cards. Circular geometry (`rounded.indicator`) appears exclusively on the `8px` live status dot in the top address rail and `3px` inline list separator dots.

Border weights signal structural rank: `1px` soft rules divide internal metric cells and ledger rows, `1px` medium rules enclose resting bays and frames, `1.5px` strong rules anchor section headers and page footers, `2px` strong rules terminate the resume header and focus outlines, and a `3px` signal rule grounds the anodized top address rail. Preview frames enforce strict `aspect-ratio: 1200 / 630` `object-fit: cover` clipping (`contain` in print).

### Named Rules
**The Crisp Chamfer Rule.** All rectangular plates and interactive controls retain `rounded.plate` corners; never introduce pill buttons, large card radii, or unclipped variable-aspect preview thumbnails.

## Components

Every component pairs sharp geometric borders with crisp `140ms cubic-bezier(0.2, 0, 0, 1)` detent transitions (`transition: none` under `prefers-reduced-motion: reduce`) and `2px` solid signal focus outlines offset by `2px`.

### Buttons
- **Primary Action** (`components.button-primary`, `components.button-primary-hover`): Solid signal fill with white text and matching border, shifting to deep orange on hover. Used once per header (`Resume (Web)` on the portfolio, `Download 1-Page PDF` on the resume, `Back to Portfolio` on 404).
- **Secondary Action** (`components.button-secondary`, `components.button-secondary-hover`): Calibration-well fill framed by a strong graphite border; darkens to the chassis tone on hover. Pairs `15px` inline stroke SVGs (`1.75` or `2` stroke width) with `7px` icon-label gaps for PDF downloads, print triggers, and email links.
- **Skip-to-Content Link**: Fixed top-left accessibility anchor clipped off-screen until `:focus` or `:focus-visible`, revealing a signal-orange pill with overlay shadow.

### Chips
- **Scope Filter Chips** (`components.filter-chip`, `components.filter-chip-active`): Compact monospace toggle buttons (`All Bays`, `Live Consoles`, `Commercial & Secondary`) paired with an `aria-live="polite"` status counter; pressing switches the active chip to inverted graphite (`[aria-pressed="true"]`).
- **Provenance Tags** (`components.provenance-tag`, `components.provenance-tag-live`): Monospace specification tickets separating neutral `CI/IAC VERIFIED` or confidential project markers from green-tinted `LIVE CONSOLE` indicators.
- **Open-Source Status Badges** (`components.badge-open`, `components.provenance-tag-live`): Uppercase fixed-width (`5.5rem` column) pull-request state badges distinguishing `Merged` (emerald) from `Open` (amber).

### Cards / Containers
- **Instrument Bay** (`components.instrument-bay`): Core verification container holding a title, split monospace specification row (bay code paired with a provenance tag), concise architecture summary, optional 3-up or 4-up tabular metric strip, clickable `1200 / 630` preview frame, bold-keyed stack summary, and bottom link bar with `14px` animated right-arrow inline SVGs (`translateX(2px)` on hover).
- **Metadata Ledger**: Recessed right-hand hero panel holding 4 hairline-separated key-value rows (`7rem` uppercase mono keys beside wrapped specification values).
- **Benchmark & Stack Strips**: Full-width 3-column divided plates separating sibling sandboxes or skill pillars with vertical `1px` borders.
- **Document Sheet** (`components.document-sheet`): Narrow reading plate with generous internal padding used across the web resume, engineering notes, and 404 recovery card.

### Navigation
- **Anodized Address Rail** (`components.address-rail`): Top dark header featuring the monospace brand index (`JPILI // SYS-INDEX`), direct jump links (`D1`-`D5`, `OSS + NOTES`, `STACK`, `R1 RESUME`) with `2px` bottom hover/focus underlines, and a right-aligned live status readout.
- **Sub-Page Top Bar & Plate Footer**: Lightweight back-navigation bar with `16px` left-arrow inline SVG above the document sheet, balanced by a `1.5px` top-ruled footer holding sibling note links and direct email.

### Tables & Code Blocks
- **Scope Verification Table**: Full-width scrollable table wrapper (`tabindex="0"`) with recessed uppercase monospace headers and compact cell padding separating live runtime surfaces from CI/IaC verification checks.
- **Monospace Specification Blocks**: `colors.recessed-well` inline code (`0.835em`) and bordered preformatted code blocks (`0.8125rem`, ligatures disabled, keyboard-focusable scrollable regions).

## Do's and Don'ts

### Do:
- **Do** keep `colors.signal-orange` strictly limited to primary actions, active role titles, bay codes, text links, focus rings, and the rail accent rule.
- **Do** pair every claimed capability bay with an explicit provenance tag (`LIVE CONSOLE` vs `CI/IAC VERIFIED` or `MERGED` vs `OPEN`) and `tabular-nums` alignment on all numeric metrics.
- **Do** use `rounded.plate` uniformly across rectangular containers, controls, and frames, and enforce `aspect-ratio: 1200 / 630` on all preview thumbnails.
- **Do** verify every interactive control maintains a `44px` minimum height below `47.5em` and on coarse pointers, with `2px` solid signal `:focus-visible` outlines.
- **Do** preserve clean `@media print` monochrome behavior on both the portfolio grid and the 1-page letter-portrait resume sheet.

### Don't:
- **Don't** introduce nested cards inside cards; use unified divided containers (metric strips, benchmark strips, stack matrices) with `1px` internal rules.
- **Don't** add unrequested eyebrow kickers, decorative gradients, marketing hero illustrations, or floating ambient blur shadows to resting containers.
- **Don't** substitute system fonts, icon-font libraries, or external SVG sprite sheets for local `Archivo` / `Chivo Mono` font faces and inline SVGs.
- **Don't** ship unverified metrics, client names, tracking pixels, or status badges without clear contrast against their background surface.
