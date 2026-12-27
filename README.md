# Intent Watch

**Describe a buying signal in plain English. Wake up to the companies that just showed it, with the campaign already drafted — and every claim footnoted to the field, page and minute it came from.**

Intent Watch reads the earliest public evidence of where a company is headed — the pricing page, the job post, the compliance badge — before the rest of the market notices.

## Contents

- [What it does](#the-idea)
- [Signal definition](#one-string-three-jobs)
- [Architecture](#architecture)
- [Self-healing and safety](#self-healing-is-a-product-requirement-not-a-demo)
- [Quickstart](#quickstart)
- [Demo data and live operation](#demo-data-and-live-operation)
- [Deployment](#deployment-model)
- [Project structure](#repo-layout)
- [Compliance](#compliance-enforced-in-code)

---

## The idea

GTM teams buy the same intent data as everyone else, from the same three vendors, and act on it a week late. The signals that actually matter are sitting on companies' own public pages — a new Enterprise tier, a SOC 2 badge, the first RevOps job posting — and nobody is watching them, because watching them means maintaining scrapers that break silently every time a site is redesigned.

Intent Watch does both halves: it watches the long tail, and it repairs itself when the long tail changes shape.

## One string, three jobs

This is the whole design. A GTM user writes one plain-language sentence, and it lives in exactly one place — `watch` in [`config/signals.yaml`](config/signals.yaml):

```mermaid
flowchart LR
    W["signals.yaml: watch"] --> UI["Signal Studio displays it"]
    W --> CREATE["Collector provisioning"]
    W --> HEAL["Repair request when extraction drifts"]
```

```yaml
- id: moving_upmarket
  name: Moving Upmarket
  watch: >
    the pricing tiers on this page - for each tier, its name, its price,
    and the exact text of its call-to-action button
  fields:
    required: ["tiers[].name"]
  fire_when:
    any:
      - { field: "tiers[].name", op: appears_matching, value: "(?i)enterprise|custom" }
  evidence_template: 'New {{tier.name}} tier appeared with "{{tier.cta}}" on {{observed_at}}'
```

The same sentence is displayed in the UI, sent verbatim to `bdata scraper create`, and replayed into `bdata scraper heal` with the observed failure appended. Nothing paraphrases it in transit — [`assertWatchIntegrity()`](src/core/config/load.ts) throws if anything tries, and Signal Studio prints the actual argv so a non-technical user can see their own words reach the scraper.

To be precise about the division of labour: `watch` says **what to extract**, `fire_when` says **when it counts**, `evidence_template` says **how to phrase it**. Only `watch` reaches Bright Data.

## Self-healing is a product requirement, not a demo

`bdata scraper heal` stops at an approval gate by design and hands back a `preview_result`. There is also a `--auto-approve` flag. **We never use it.**

```mermaid
flowchart TD
    A["New observation"] --> B["Compare row counts and field null rates to baseline"]
    B --> C{"Drift detected?"}
    C -- "No" --> H["Keep collector healthy"]
    C -- "Yes" --> D["Build repair request from watch + observed failure"]
    D --> E["Bright Data returns a repair preview"]
    E --> F{"Preview meets required-field contract?"}
    F -- "No" --> G["Reject preview and refine request"]
    G --> R{"Repair attempts remain?"}
    R -- "Yes" --> D
    R -- "No" --> Q["Quarantine collector"]
    F -- "Yes" --> P["Approve repair"]
    P --> V["Run collector against production source"]
    V --> X{"Production output passes contract?"}
    X -- "Yes" --> S["Mark healthy and refresh baseline"]
    X -- "No" --> Q
    E -- "Repair error" --> Q
    Q --> BLOCK["Block campaigns that cite this collector"]
```

In `VERIFYING`, Intent Watch scores the preview against the signal's own `fields.required` contract and only then approves—or actively rejects, sharpens the request to state the contract explicitly, and retries. Two failed attempts quarantine the collector. A successful preview is still not enough: a production run must pass the contract too.

And a quarantined collector **blocks campaign approval downstream**:

> **Blocked** — source collector `c_8f2a91` is QUARANTINED. Manual review is required.

Sending a prospect a claim sourced from a broken scraper is worse than sending nothing at all: it is confidently wrong, in writing, to someone you want to sell to. That is why [`canApprove()`](src/core/campaign/gate.ts) is a hard precondition in campaign approval checks rather than a dashboard widget—and why healing is load-bearing.

The catch a scraper platform exists for: **a broken scraper does not return an error.** It returns 200, and rows, and every field inside them is null. [`detectDrift()`](src/core/anneal/health.ts) watches per-field null rates and row counts against a rolling baseline, because that silent failure is the only one that matters.

See [ADR 003](docs/adr/003-verify-before-approve.md).

## Quickstart

Requires **Node 22+**. No external database service or native modules are required; the local engine uses Node's built-in SQLite.

```bash
npm install
npm run demo          # seed the scenario, export, and serve on :3000
```

Then open <http://localhost:3000>.

```bash
npm run check                           # typecheck + test suite
npm run probe                           # check configured public source URLs
npm run iw -- status                    # inspect config and collector health
npm run iw -- run                       # collect, diff, match, and check health
npm run iw -- heal <collectorId>        # run a repair for one collector
npm run iw -- export                    # refresh the JSON read by the web app
```

`npm run dev` only starts the Next.js app. It does not seed data or collect from websites; use `npm run demo` for the ready-to-view sample.

For live collection, configure the sources and Bright Data credentials first. Copy `.env.example` to `.env`, set `BRIGHTDATA_API_KEY` or authenticate with `bdata login`, then run `npm run iw:provision`. Live collection and repair can contact external services and may incur Bright Data usage.

On Vercel, canonical metadata and the sitemap use the project's production domain by default. For a custom domain or non-Vercel deployment, set `SITE_URL` to the public HTTPS origin; workspace routes remain `noindex`.

## Demo data and live operation

`npm run demo` creates a reproducible sample database at `data/demo.db`, runs the normal export step, and starts the web app. The demo snapshots are authored and use a fixed date so the same scenario can be replayed. Signal matching, scoring, brief generation, campaign drafting, and approval checks still run through the project's actual code.

The Next.js app reads the latest JSON snapshots in `data/export`; it does not call Bright Data, run the CLI, or write to SQLite. Consequently, `npm run dev` serves whatever was last exported, and a Vercel deployment is a read-only snapshot until new exports are generated and deployed.

For a live run, configure verified sources, provision the required collectors, and run the CLI with Bright Data credentials available. Export the resulting data before starting or building the web app. Do not present the seeded demo snapshots as live monitoring results.

### Environment variables

| Variable | Purpose |
|---|---|
| `SITE_URL` | Optional public HTTPS origin for canonical metadata and sitemap URLs; defaults to the Vercel production domain |
| `BRIGHTDATA_API_KEY` | Bright Data API access for live collection and collector operations; alternatively authenticate the `bdata` CLI |
| `INTENT_WATCH_DRY_RUN=1` | Exercise the pipeline against fixtures without spending Bright Data credits |
| `INTENT_WATCH_WEBHOOK_URL` | Optional campaign-publish webhook |
| `INTENT_WATCH_SLACK_WEBHOOK_URL` | Optional Slack notification destination |

Keep secrets in an ignored `.env` file locally or in the worker's secret manager. Do not put Bright Data credentials in the Vercel frontend environment.

## Architecture

Intent Watch has two cooperating parts: a **CLI engine** that collects and processes data, and a **read-only Next.js app** that presents the latest exported snapshot.

```mermaid
flowchart LR
    subgraph Inputs["Configuration"]
        SIG["signals.yaml<br/>what to watch + field contract"]
        TARGETS["targets.yaml<br/>accounts + source bindings"]
        ICP["icp.yaml<br/>fit criteria + threshold"]
    end

    subgraph Engine["CLI engine or scheduled job"]
        LOAD["Validate configuration"]
        PAIRS["Build signal / target pairs"]
        PREFLIGHT{"Compliance preflight"}
        REFUSED["Refuse fetch"]
        ADAPTER["Select source adapter"]
        OBS["Fetch and normalize observation"]
        DB[("SQLite observations + events")]
        DIFF["Compare with prior observation"]
        MATCH{"Does fire_when match?"}
        NOEVENT["No signal event"]
        EVENT["Create evidence-backed signal"]
        SCORE["Score account against ICP"]
        BRIEF["Build brief and campaign drafts"]
        HASCOLLECTOR{"Has a Bright Data collector?"}
        HEALTH["Check collector health"]
        NOHEALTH["No collector health check needed"]
        GATE{"Are cited sources safe?"}
        READY["Campaign is eligible for human review"]
        BLOCKED["Campaign is blocked"]
        EXPORT["Export JSON snapshots"]
    end

    subgraph Web["Read-only web app"]
        FILES["data/export/*.json"]
        UI["Next.js pages"]
        USER["GTM user"]
    end

    SIG --> LOAD
    TARGETS --> LOAD
    ICP --> LOAD
    LOAD --> PAIRS --> PREFLIGHT
    PREFLIGHT -- "Refused" --> REFUSED
    PREFLIGHT -- "Allowed" --> ADAPTER --> OBS --> DB
    DB --> DIFF --> MATCH
    MATCH -- "No" --> NOEVENT
    MATCH -- "Yes" --> EVENT --> SCORE --> BRIEF --> GATE
    OBS --> HASCOLLECTOR
    HASCOLLECTOR -- "Yes" --> HEALTH
    HASCOLLECTOR -- "No" --> NOHEALTH
    HEALTH --> GATE
    GATE -- "Yes" --> READY
    GATE -- "No" --> BLOCKED
    DB --> EXPORT --> FILES --> UI --> USER
```

Every adapter performs the same compliance preflight before fetching. Observations are stored, compared with the previous observation for the same source, and evaluated against the signal's `fire_when` rules. Matching events carry source URLs and timestamps, which are then used for scoring, briefs, and campaign assets.

The CLI is the writer: it talks to sources and SQLite. The web app is the reader: it loads JSON exports and does not run collection or repair work. This separation makes the UI deployable to Vercel while keeping the data pipeline in a local or scheduled environment.

### Scraper types

Six adapter kinds are registered. Three use Bright Data for pages that need extraction; three read public structured feeds or APIs directly.

| Adapter | Route | Reason |
|---|---|---|
| `web` | Bright Data — **PDP** | Bespoke, JavaScript-rendered company pages |
| `docs` | Bright Data — **Sitemap** | Documentation content |
| `search` | Bright Data — **Search** | Keyword discovery |
| `jobs` | Direct HTTP | Greenhouse, Lever, and Ashby publish public JSON APIs |
| `rss` | Direct HTTP | RSS and Atom feeds are already structured |
| `sitemap` | Direct HTTP | Public sitemap XML is already structured |

Structured sources do not need a scraper; using one would add cost and another failure mode. See [ADR 002](docs/adr/002-adapter-boundary.md).

Bright Data collectors can run through the CLI or the HTTP trigger endpoint. Both paths use the same Collector ID, which the heal process preserves during repair.

### Deployment model

```mermaid
flowchart LR
    RUN["CLI or CI job"] --> SOURCES["Public sources"]
    RUN --> DB[("SQLite")]
    DB --> EXPORT["intent-watch export"]
    EXPORT --> JSON["data/export/*.json"]
    JSON --> COMMIT["Commit and push snapshot"]
    COMMIT --> VERCEL["Vercel builds Next.js app"]
    VERCEL --> SITE["Read-only portfolio/demo site"]
```

Vercel can host the Next.js app and the JSON snapshot included in the deployment. It does not run the CLI as a persistent worker or provide durable storage for this project's local SQLite database. For live operation, run collection and export in a separate worker or CI job, then publish the new JSON snapshot. Keep Bright Data credentials in the worker's environment—never in browser code or exported JSON.

For a portfolio/demo deployment, import the repository root into Vercel and use the default Next.js build (`npm run build`). Vercel uses the project's production domain for canonical metadata and the sitemap; set `SITE_URL` if you use a custom domain. Commit the desired `data/export/*.json` snapshot before deploying; Vercel does not run `npm run demo` or refresh the data automatically.

## Compliance, enforced in code

The rule is *public data only — no login-walled sites, no paywalled content, no personal data.* Intent Watch enforces it rather than asserting it:

- [`compliance.ts`](src/core/adapters/compliance.ts) carries a host denylist (LinkedIn, X, Facebook, Glassdoor, ZoomInfo…) and a robots.txt preflight that every adapter passes through before every fetch.
- [`tests/compliance.test.ts`](tests/compliance.test.ts) fails the build if any denylisted host becomes reachable, or if a target on the watchlist is one.
- Extracted rows are recursively stripped of contact fields, so Intent Watch watches role **shapes** — "this company is standing up a RevOps function" — and never people. That is both compliant and better account-based practice.

> The connector interface accepts any source. We ship public-web adapters only, by design.

## Repo layout

```
config/          signals.yaml · icp.yaml · targets.yaml · sources.json · collectors.json
src/core/
  adapters/      SourceAdapter registry · public-source adapters · compliance
  brightdata/    CLI and HTTP trigger integration
  signals/       fieldpath · diff · match · score
  anneal/        baselines · drift detection · repair state machine
  campaign/      evidence-backed asset generation · approval gate
  enrich/        brand kits · account profiles
  store/         SQLite persistence · JSON export
src/app/         (marketing) landing page
                 (app) brief · discover · studio · accounts · integrations · heal · dashboard
                 (microsite) generated campaign pages
                 (fixture) test pages for extraction drift
src/components/  shared interface components
src/lib/         readers for data/export JSON
cli/             collection engine · collector provisioning · demo seed
data/export/     JSON snapshots consumed by the Next.js app
tests/           unit and compliance tests
docs/adr/        architecture decision records
```

### Main routes

| Route | Purpose |
|---|---|
| `/` | Product landing page |
| `/brief` | Ranked account signals with source evidence |
| `/discover` | Find accounts from public job-board signals |
| `/studio` | Define and inspect signal templates |
| `/accounts` and `/accounts/[id]` | Account scores, evidence, and campaign drafts |
| `/integrations` | Configured data-source and integration status |
| `/heal` | Collector repair history and verification outcomes |
| `/dashboard` | Pipeline, source health, and repair metrics |
| `/m/[slug]` | Generated campaign microsite |

The workspace routes are marked `noindex`; only the public landing page is intended for search indexing.

## Notable engineering

Six bugs found by running the thing rather than reasoning about it — each one would have surfaced in front of a judge:

| Bug | Consequence if shipped |
|---|---|
| JavaScript has no inline `(?i)` regex flag | **Every case-insensitive signal silently never fires** while the platform looks healthy |
| Diffs weren't scoped to a source URL | "Documentation grew 128650%" — in the exact format a rep pastes into an email |
| `lever/neon` is a Brazilian fintech, not neon.tech | Portuguese job ads in a Postgres company's brief |
| Matches carried only the matched string | Literal `{{tier.cta}}` sent to a prospect |
| `{{match}}` quoted the whole field | A full paragraph cited where "Snowflake" belonged |
| Duplicate `any` conditions | The same claim cited twice in one email |

The probe that caught the third one exists for exactly that reason: **nothing is provisioned against a URL that has not returned 200**, because a `scraper create` against a 404 costs minutes and real money. It found 8 wrong job-board tokens out of 20 before a cent was spent.

### What the live collectors taught us

Two findings only came from running against real sites, and both changed the architecture. See [ADR 004](docs/adr/004-collector-granularity.md).

**A collector is bound to the page it was seeded from.** Measured:

| Collector | Page | Result |
|---|---|---|
| `security`, seeded on `cal.com/security` | its seed page | ISO 27001, SOC 2, CCPA, GDPR |
| the same collector | `vanta.com/security` | `certification_badges: []` |

A second collector said it outright: `waiting for selector "li.pricing-card" failed`. It had hardcoded a class from its seed page. So the original model — one collector per signal, run across 20 accounts — was wrong in a way that fails silently on 19 of them. The unit of provisioning is now **(signal × account)**, and coverage is a costed decision rather than a default.

**The seed page determines template quality.** Our first pricing collector was seeded on `posthog.com/pricing` — usage-based pricing, no tier cards anywhere. The template it produced returned empty on every site, including, after a repair, the page that repair had previewed successfully against. A full heal cycle went into fixing a collector that was mis-seeded from birth.

That collector is still in `config/collectors.json`. Keeping a genuinely broken source is what lets the approval gate be demonstrated honestly rather than with a mock.

**The two failure modes are not equally easy.** The mis-seeded collector returned `200 OK` with empty arrays — silent. The other returned an explicit `wait_element_timeout` — loud. A monitor that only catches the loud one is not worth paying for, which is why [`detectDrift()`](src/core/anneal/health.ts) watches per-field null rates rather than HTTP status.

## License

MIT
