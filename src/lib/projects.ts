export interface CaseStudySection {
  heading: string;
  body: string;
}

export interface Project {
  number: string;
  name: string;
  slug: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  processMap?: string;
  featured?: boolean;
  impact?: string;
  cardTags?: string[];
  screenshot?: string;
  role: string;
  status: string;
  techStack: string[];
  builtWith?: string;
  lastUpdated: string;
  techStackFooter?: string;
  fileTree?: string;
  wideLayout?: boolean;
  sections: CaseStudySection[];
}

export function toAnchorId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export const projects: Project[] = [
  {
    number: "01",
    name: "License Clean-Up Agent",
    slug: "license-cleanup-agent",
    description:
      "Full-stack tool automating license clean-up cycles — analysis, classification, and audit trail.",
    tags: ["TypeScript", "Express 5", "React 19", "PostgreSQL", "Claude API"],
    github: "https://github.com/mahdeen-reza/license-cleanup-agent",
    demo: "https://license-cleanup-agent.onrender.com",
    featured: true,
    impact: "Cut clean-up cycles from a full business day to under 2 hours — with a full audit trail",
    cardTags: ["Vibe-Coded", "Claude Code", "TypeScript", "React 19", "PostgreSQL"],
    screenshot: "/projects/license-cleanup-agent.png",
    builtWith: "Claude Code",
    techStackFooter: "Vibe-coded with Claude Code",
    role: "Solo builder — architecture through deployment",
    status: "Production — Phase 2 infrastructure ready",
    lastUpdated: "May 2026",
    techStack: [
      "TypeScript",
      "Node.js",
      "Express 5",
      "React 19",
      "Vite",
      "PostgreSQL 15",
      "Prisma ORM",
      "Anthropic Claude API",
      "Docker",
      "ESLint",
    ],
    fileTree: `src/
├── core/
│   ├── classifier.ts
│   ├── deltaComparison.ts
│   ├── emailNormalizer.ts
│   └── hrEnricher.ts
├── intelligence/
│   ├── foundationalKnowledge.ts
│   └── reasoningEngine.ts
├── routes/
├── middleware/
└── server.ts
frontend/
└── src/
    ├── components/
    └── App.tsx
prisma/
└── schema.prisma`,
    sections: [
      {
        heading: "The Problem",
        body: `When a SaaS instance runs out of available license seats, new hire onboarding stops. The only way to free capacity is a clean-up cycle -- identify inactive users, compile a removal list, and submit a support ticket. Before this tool existed, that meant exporting a usage report and an HR employee roster, loading both into a spreadsheet, manually joining them on email (which rarely matched cleanly), applying business rules from memory, and building the removal list row by row.

Each cycle took about two hours of focused analytical work — closer to a full business day once competing priorities were factored in. There was no audit trail -- no record of who was reviewed, what was decided, or why. Access criteria were undocumented. The entire process relied on tacit knowledge held by one person. And every clean-up started from scratch, with no memory of what happened in the previous cycle.

The operational cost wasn't just analyst time. It was the institutional risk of a process that couldn't be handed off, couldn't be audited, and couldn't learn from its own history.`,
      },
      {
        heading: "My Role",
        body: `I designed and built the entire system end to end -- sole architect, developer, domain expert, and product owner. This was not a delegated engineering task with requirements handed down. I authored the product requirements, defined all business rules and classification logic, designed the database schema and system architecture, built the full-stack application, and deployed it to production.

The domain knowledge -- how clean-ups actually work, what the edge cases are, which mistakes are expensive -- came from doing the manual process myself. The tool encodes that operational experience into a system that can be run by anyone with the right access.

The entire application was vibe-coded with Claude Code -- every component built through directed, iterative prompting grounded in the planning documents and domain logic I had already specified. Architecture, business rules, classification edge cases, and schema design were mine. Claude Code translated that specification into working code.`,
      },
      {
        heading: "Approach",
        body: `Before writing any code, I wrote four planning documents that lived in the repository throughout the build:

- **PRD** -- product requirements, user flows, success metrics, and explicit non-goals
- **Architecture doc** -- field schemas, database models, API routes, normalization logic, and intelligence layer design
- **Rules decision table** -- complete classification logic, the department classification framework, activity signal interpretation, and every edge case
- **CLAUDE.md** -- project context file auto-loaded by Claude Code every development session, ensuring the AI assistant never lost context between sessions

By the time I started building, every classification rule, edge case, and data flow was already specified. The documents evolved as the build progressed -- they were working references, not one-time planning artifacts.

The design philosophy was conservative throughout: when in doubt, route to Human Review. Incorrectly removing a user (disrupted work, re-provisioning, escalation) always costs more than leaving one extra license seat occupied for another cycle.

The planning documents doubled as persistent context for Claude Code. CLAUDE.md was auto-loaded at the start of every development session -- architecture decisions, schema definitions, classification rules, and implementation status carried forward automatically. Each build cycle followed the same loop: specify the requirement against the planning docs, review Claude Code's output, validate against known datasets, iterate.`,
      },
      {
        heading: "Architecture",
        body: `![Pipeline Architecture](/projects/license-cleanup-agent-architecture.svg)

The system is a single-container web application: a React SPA served by Express, with PostgreSQL handling all persistence. The analysis pipeline runs in 16 steps, from CSV parsing through AI reasoning to delta comparison.

### Input Layer

The analyst uploads two CSV files -- a usage platform export (user activity and license data) and an HR system export (employee roster). Files are parsed in memory and never written to disk. The HR system is treated as the authoritative source for all employee information.

### Email Normalization Cascade

A simple email join between the usage export and the HR roster fails in practice. Users appear with instance-specific suffixes, legacy domains from acquisitions, plus-alias variants, and name mismatches. The normalization cascade resolves these through a 5-tier sequence:

1. Direct email match against 5 candidate formats (as-is, plus-alias stripped, instance suffix stripped, domain swapped, domain swapped + plus-alias stripped)
2. Full name match from directory fields as a fallback
3. Failure classification for unresolved cases (ambiguous matches, legacy domains, no match at all)

Every Tier 3 (name-based) match is flagged for human verification -- the system never auto-actions on an ambiguous identity resolution.

### HR Enrichment

Every usage export user gets enriched with HR context: department, division, business title, product assignment, region, manager, worker type, leave status, employment status, and termination date. This context feeds directly into the classification engine.

### Classification Engine

A deterministic 10-step precedence chain classifies every user before AI sees them. The first matching rule wins:

1. Exclude new users (created within 30 days)
2. Exclude integration/service accounts (pattern matching)
3. Flag ex-employees (HR shows terminated but still in usage platform)
4. Route ambiguous/unresolved matches to Human Review
5. Check prior exception register
6. Route protected departments to Human Review
7. Apply 4-layer department classification framework (Division > Department > Business Title > Product alignment)
8. Flag discrepant activity signals
9. Exclude active users
10. Classify inactive users as Direct Remove or Notify First based on signal strength

The department classification framework protects revenue-facing users through four layers of increasingly specific checks, from broad division-level rules down to individual business title keyword matching and product alignment verification.

### AI Reasoning Engine

The Anthropic Claude API reviews the deterministic pre-classifications, assigns confidence levels (high, medium, low), and writes a 1-2 sentence plain-English reasoning for every user. Users are batched (50 per API call) with up to 8 batches running in parallel, reducing the AI step from ~8 minutes to ~1 minute for large datasets. The static system context -- foundational knowledge, instance-specific access criteria, and prior exception data -- is cached across all batches via Anthropic's prompt caching, so only the first batch pays full input cost.

When no API key is configured, the pipeline runs entirely on the deterministic classifier. Classification still works -- the AI layer adds nuance, not core functionality.

### Delta Analysis

Every run after the first automatically compares against the most recent previous run for the same instance. Each user is tagged with one of five delta categories: newly inactive, persistently inactive, recovered, reappeared, or net new. This means the analyst can prioritize newly inactive users for fresh review while quickly confirming persistently inactive users they've already seen.

### Persistence and Audit Trail

Fourteen Prisma models store the full history: analysis runs, per-user results, action decisions, user history events, sporadic access flags, prior exceptions, chat overrides, access criteria versions, and conversation history. Every run, every classification, and every analyst decision is recorded with identity and timestamp.

### Production Hardening

The initial synchronous pipeline timed out on large datasets -- 1700+ users generating 34+ sequential API batches took 8-10 minutes, exceeding reverse proxy timeouts. Three changes solved this.

The analysis endpoint now returns 202 immediately with a run ID. The pipeline runs in the background, updating a status field at each stage. The frontend polls for progress every 3 seconds, showing real-time updates ("AI reasoning: batch 5 of 34"). A concurrent run guard prevents overlapping analyses, and stale runs auto-expire after 20 minutes.

AI reasoning batches run 8 at a time through a worker-pool pattern instead of sequentially. Combined with prompt caching on the static system context -- where the first batch pays full input cost and subsequent batches pay roughly 10% for the cached portion -- the AI step dropped from ~8 minutes to under a minute.

The review workflow now persists checkbox state to the database in real time. Analysts can pause a review, close the browser, and resume later without losing progress. A submission modal pre-fills the support ticket content, opens the ticketing portal, and records the ticket number to finalize the run. Each run moves through a clear lifecycle: processing, review in progress, submitted.`,
      },
      {
        heading: "The Hard Problems",
        body: `### 1. Email Normalization -- Why a Simple Join Doesn't Work

The usage platform and the HR system store emails differently. Users appear with instance-specific suffixes, legacy domains from acquisitions, plus-alias variants, and sometimes no email match at all -- just a name in a directory field that might correspond to one of several HR records.

A naive LEFT JOIN ON email misses roughly 20-30% of users in a typical dataset. The normalization cascade generates up to 5 email candidates per user, tries each against the HR roster, then falls back to name matching. When name matching produces multiple candidates, the system classifies the match as ambiguous and routes to Human Review rather than guessing.

The edge cases compound: an acquired employee with a legacy email, whose name appears twice in the HR roster (two John Smiths), requires the cascade to try domain swapping, fail on ambiguity, and correctly route to manual investigation. The demo data includes these exact scenarios.

### 2. Conservative Classification -- The Cost of a Wrong Removal

Removing the wrong user is expensive. The employee loses access mid-workflow, files a support ticket, the license needs to be re-provisioned, and the clean-up process loses credibility. A missed removal, by contrast, costs one license seat until the next cycle.

This asymmetry drove every design decision in the classification engine. The 10-step precedence chain is ordered from most conservative to least -- new users and integration accounts are excluded before anything else. The department classification framework has four layers specifically to avoid accidentally removing a revenue-facing user. Protected departments always route to Human Review regardless of activity level. And when AI is unavailable, every user is classified as Human Review rather than relying on the deterministic rules alone.

The 9-category output isn't classification granularity for its own sake -- each category maps to a different action workflow with different risk profiles. Ex-employees get a priority ticket (offboarding failure). Revenue-facing users require manager consultation. Borderline cases get human review. The system's job is to sort users into the right workflow, not to make removal decisions.

### 3. Delta Analysis -- Inverting the Compound Review Burden

Without run-over-run comparison, every clean-up cycle is a fresh review of the same users. The analyst sees 200 users, reviews all 200, removes 30, and next month sees 190 users -- including 170 they reviewed last time. The review burden compounds because there's no memory.

Delta analysis inverts this. By comparing against the previous run, the system tags each user with context: "you reviewed this user last month and deferred them" or "this user was removed last month but reappeared" or "this user was active last month and is now inactive for the first time." The analyst can process persistently inactive users in seconds (they've seen the reasoning before) and focus attention on newly inactive users and unexpected reappearances.

The sporadic access register adds another layer: users with project-based access patterns (quarter-end reconciliation, annual audits) are flagged so that their removal and reappearance isn't surprising. The flag doesn't protect them from removal -- it provides context that prevents unnecessary investigation.

Over time, the review surface shrinks. The first run is a full review. By the third run, the analyst is spending most of their time on genuinely new findings.`,
      },
      {
        heading: "Impact",
        body: `| Metric | Before | After |
|---|---|---|
| Analysis time per clean-up | ~2 hours manual | Under 10 minutes |
| End-to-end (identify to ticket) | ~1 business day | Under 2 hours |
| Audit trail | None | Full -- every run, user, and decision recorded |
| Criteria documentation | None -- tacit knowledge | Fully encoded, versioned, editable |
| Cross-run institutional memory | None | Compounds automatically over time |

The time savings matter, but the bigger shift is structural. The process is now documented, auditable, and can be handed off. Access criteria are explicit and versioned. Clean-up decisions are defensible in escalations because every user has a written reasoning. And the system compounds -- delta analysis and sporadic registers mean each cycle is faster and more targeted than the last.`,
      },
      {
        heading: "What I'd Do Differently",
        body: `**Earlier investment in automated testing.** The classification engine has complex branching logic across multiple data sources. I validated it manually against known clean-up datasets, but a proper test suite with fixtures for each classification path would have caught regressions faster and made refactoring safer. The demo data exercises all 9 categories, but it's not a substitute for unit and integration tests.

**More modular business rule configuration from day one.** The department classification framework, protected department lists, and activity thresholds are currently encoded in the classification engine. Extracting these into per-instance configuration earlier would have simplified the path from Phase 1 (single platform) to Phase 2 (multiple systems). The self-serve onboarding flow partially addresses this, but the core classifier still has hardcoded assumptions that need refactoring.`,
      },
      {
        heading: "What's Next",
        body: `**Phase 2 is infrastructure-ready.** The self-serve system onboarding flow -- upload a sample CSV, provide a description, review the AI-generated reasoning table, confirm -- is already built. Expanding to additional SaaS systems requires no engineering work, just an analyst with a CSV and five minutes.

Since the initial build, three production bottlenecks have been resolved. The analysis pipeline now runs asynchronously with real-time progress tracking -- eliminating the timeout failures that occurred on large datasets. The ticket submission step is no longer a manual copy-paste -- a pre-filled modal generates the content and opens the ticketing portal directly. And review state persists across sessions, so analysts can pause and resume without losing progress.

Beyond that: automated data loading from platform APIs (removing the manual CSV export) and eventually a fully hands-off pipeline that a support team member can operate without analyst handover.`,
      },
    ],
  },
  {
    number: "02",
    name: "Intake Triage Workbench",
    slug: "intake-triage-workbench",
    description:
      "Request intake portal and PM triage workbench replacing a Google Form and spreadsheet.",
    tags: ["TypeScript", "Express 5", "React 19", "PostgreSQL", "Prisma"],
    github: "https://github.com/mahdeen-reza/intake-triage-workbench",
    featured: true,
    impact: "Replaced a Google Form and spreadsheet with one intake portal — ~280 legacy requests migrated, every PM decision audited",
    cardTags: ["Vibe-Coded", "Claude Code", "TypeScript", "React 19", "PostgreSQL"],
    screenshot: "/projects/intake-triage-workbench.png",
    builtWith: "Claude Code",
    techStackFooter: "Vibe-coded with Claude Code",
    role: "Hackathon team member — product spec through deployment",
    status: "Prototype — handed over for hardening",
    lastUpdated: "December 2026",
    techStack: [
      "TypeScript",
      "Node.js",
      "Express 5",
      "React 19",
      "Vite",
      "Tailwind CSS 4",
      "TanStack Query",
      "PostgreSQL 16",
      "Prisma ORM",
      "pg-boss",
      "Anthropic Claude API",
      "Vitest",
      "Docker",
    ],
    fileTree: `src/
├── server/
│   ├── auth/
│   ├── submit/
│   ├── board/
│   ├── triage/
│   ├── requests/
│   ├── ai/
│   ├── admin/
│   └── dashboard/
├── lib/
│   ├── ai/
│   └── schema/
├── web/
│   ├── routes/
│   └── components/
└── server.ts
prisma/
└── schema.prisma
tests/
├── unit/
└── api/`,
    sections: [
      {
        heading: "The Problem",
        body: `Requests for internal systems work came in through a Google Form and landed in a wide spreadsheet. Each submission spread its objective, business case, current and desired state, scope, risks and impacted teams across separate narrative columns. Product managers read and reconciled every row by hand before they could decide anything.

The data itself was inconsistent. Most rows had no preferred timing and no function, and the timing that did exist mixed dates, quarters and "ASAP." Titles were missing more often than not. Triage meant interpreting each row before judging it.

Employees had no visibility either. Once a request was submitted, it disappeared into the sheet. Nobody could see what had already been asked for, so the same idea arrived more than once, and the team had to spot overlap manually. There was no record of who changed what, or why a request moved.`,
      },
      {
        heading: "My Role",
        body: `This was a 48-hour hackathon project built by a four-person team, then carried phase by phase into a tested, documented prototype. I worked across the whole lifecycle -- from turning the product summary into a build spec and data standard, through building and testing the application, to getting it deployed on the internal platform.

The product decisions -- what PMs control, what employees can see, what AI is allowed to do -- came from the product managers who would use it. My job was to encode those rules precisely enough that the system enforced them on its own, rather than relying on people to remember them.

Like my other recent work, the application was vibe-coded with Claude Code. The specification, data model, business rules and privacy boundaries were defined up front in planning documents; Claude Code translated that specification into working code, phase by phase, with every phase gated on lint, typecheck and tests.`,
      },
      {
        heading: "Approach",
        body: `Before writing code, the team wrote down what the system had to be:

- **Product summary** -- the PMs' view of scope: submit, discover and upvote; triage from one workbench; PMs decide
- **Build spec** -- screens, status machine, roles, publishing rules, and an explicit list of what was out of scope
- **Data standard** -- every field, picklist and value, including how blank and ambiguous legacy values map to "Unknown" instead of a guess
- **Decisions log** -- every non-obvious choice recorded with context and consequences, so the next person could see why
- **CLAUDE.md** -- the non-negotiable rules (PMs decide, AI never guesses, privacy by allowlist, immutable originals), auto-loaded by Claude Code every session

The build ran in numbered phases: compliance and decisions, skeleton and deployment, data model and legacy import, submit flow, request board, PM review queue, AI layer, then reports and admin. Each phase started with a short plan and ended with an exit-gate checklist -- lint, format, typecheck, tests, updated docs -- before the next one began.

The guiding principle was the same one I use for governance tooling generally: the system should make the right thing the default and the wrong thing impossible, not just discouraged. Votes can't reorder the queue. AI can't set a field. An employee-facing endpoint can't return a private answer, because it never selects one.`,
      },
      {
        heading: "Architecture",
        body: `![Architecture](/projects/intake-triage-workbench-architecture.svg)

A single container serves a React SPA and an Express 5 API, with PostgreSQL behind it. There is no login screen: the app sits behind the company SSO proxy, which passes the signed-in email in a header. Users are created on first visit as Employees; admins grant PM access from the console.

### Three Audiences, One Data Model

Employees submit requests and browse the request board. PMs work the review queue. Admins manage access, picklists, planning cycles, AI settings and the audit log. Every route, server action and query goes through a single \`authorize(user, action, resource)\` check -- including the AI's related-request suggestions, so a suggestion can never surface a request the viewer isn't allowed to see.

### Submit

A new request starts with a search of existing ideas (Postgres full-text plus trigram similarity), so a matching request can be upvoted instead of duplicated. Only if nothing matches does the short structured form open. Problem, desired outcome and expected benefit can each be marked private. The submitter's answers are stored once in \`request_original\` and never overwritten.

### Request Board

Published requests appear on a board grouped by status, with search, filters and one active upvote per person per request (a unique key, written only for the signed-in user). Publishing is a separate flag from status, with a public summary of up to 280 characters; rejected and duplicate requests auto-unpublish.

### Review Queue

PMs see every request as a compact Kanban card with rule-based gap indicators: Function "Not sure", timing unknown, a missing reference to existing work, or an open question. A drawer shows the summary, the original answers, related requests and a full activity history. PMs move cards by drag, keyboard or menu; each transition enforces what it needs -- a question for needs-info, a reason for rejection, an original for duplicates, a confirmed Function for approval. Approving assigns the request to the approving PM's queue.

### Audit Trail

PM corrections go to \`field_changes\` and are shown beside the originals, never on top of them. Every status change writes \`status_events\`. Every role change, admin action and vote removal writes \`audit_log\`, which admins can filter and export.

### Optional AI

Summaries, gap hints, related-request suggestions and Function suggestions run as background jobs (pg-boss) through a provider interface -- a mock provider for development and demos, the Anthropic API, or AWS Bedrock. Output lives only in its own table and is labelled AI in the UI. The application works fully with AI switched off.`,
      },
      {
        heading: "The Hard Problems",
        body: `### 1. Privacy -- One Request, Three Views

A single request has to look different depending on who is reading it. The submitter sees everything they wrote. PMs and admins see everything. Employees browsing the board see only published requests, and only the answers that weren't marked private.

The risky way to build that is one serializer with conditional field removal -- every new column becomes a potential leak. Instead, the employee-facing view is an allowlist: a dedicated serializer that names the fields it returns and only runs for published requests. Search for employees covers published requests and non-private text only. And because AI related-request results pass through the same \`authorize\` check as everything else, the model can't become a side door into requests the viewer shouldn't see.

### 2. AI That Assists Without Deciding

The PMs' rule was absolute: AI never sets status, Function, priority or visibility, never marks duplicates, and never guesses. That shaped every AI feature.

Related-request suggestions are rules first: full-text and trigram search find candidates, and a shared ticket key is treated as a fact, matched without the model at all. The model only judges candidates it was given, and anything it returns that wasn't in the candidate list is dropped. Function suggestions for "Not sure" requests must quote both the request and the Function's definition; if either quote isn't found verbatim, the suggestion is discarded (with one retry) rather than shown. Everything lands in a separate insights table, labelled AI, for a PM to accept or ignore.

Hosting was its own lesson. The first proof of concept ran a small local model to keep request text in-house. It worked, but the trade-offs were stark: the most accurate model took minutes per call on the available CPUs, and one candidate's licence ruled it out for internal production use. Production moved to a hosted model, and the local model was removed entirely -- with the provider interface meaning no feature code had to change.

### 3. Messy Legacy Data Without Guessing

The spreadsheet history -- roughly 280 submissions -- had to come across, but much of it didn't fit the new structure: missing titles, free-text timing, business and region values that didn't match any picklist.

The import never fills a gap by inference. Requests without a title import as "Untitled" with a badge and a filter, not a generated title. Timing that can't be parsed becomes Unknown. Values outside the picklists are created as inactive items and flagged for review. The full original row is kept in a \`legacy_payload\` column so nothing is lost.

The importer runs as a dry run first, reporting exactly what a commit would create, update or flag, then commits. It upserts by legacy id, so it can be re-run safely -- and when a PM has already edited an imported request, a re-import keeps their edit instead of overwriting it. Everything imports unpublished, so nothing from the old sheet becomes visible to employees until a PM decides it should.`,
      },
      {
        heading: "Impact",
        body: `| Area | Before | After |
|---|---|---|
| Intake | Google Form into a wide spreadsheet | Search-first portal with a short structured form |
| Duplicates | Spotted manually, if at all | Search before submit; suggested matches PMs confirm or dismiss |
| Visibility for employees | None after submitting | Published request board with status and upvotes |
| PM review | Row-by-row reading in a spreadsheet | Kanban workbench with gap indicators and a review drawer |
| Audit trail | None | Every status change, PM edit, role change and admin action recorded |
| Legacy history | ~280 rows in a sheet | Imported with dry run, original rows preserved, unpublished by default |

The prototype was completed through reports and admin, and handed over for a hardening phase. The bigger shift is structural: intake data is structured at the source, gaps are visible rather than buried, and every decision a PM makes leaves a record. The rules the PMs cared most about -- they decide, AI assists, private stays private -- are enforced by the system rather than by convention.`,
      },
      {
        heading: "What I'd Do Differently",
        body: `**Settle the AI hosting question before building on it.** The local-model proof of concept answered a real question -- could request text stay in-house? -- but it pulled time into model licences, CPU limits and resource caps that a hosted provider made irrelevant. The provider interface limited the cost, but deciding the hosting constraint on day one would have saved a detour.

**Invented demo data from the first deploy.** Real legacy rows were useful for validating the importer, but they had no place in a shared prototype environment. Building the invented dataset first, and keeping real data on a local machine only, would have been the cleaner path from the start.`,
      },
      {
        heading: "What's Next",
        body: `**Hardening.** The remaining work is operational rather than functional: automated database backups, confirming the trust boundary on the SSO header, moving the per-container rate limit to something that holds across replicas, and the held major dependency upgrades.

**Issue-tracker integration.** Today, approving a request records a ticket key that a PM pastes in by hand. Creating the ticket on approval was deliberately left out of the prototype's scope and is the obvious next step, alongside keeping status in sync between the two systems.`,
      },
    ],
  },
  {
    number: "03",
    name: "SaaS License Monitor",
    slug: "saas-license-monitor",
    description:
      "BigQuery + Looker pipeline replacing manual tracking with automated capacity alerting.",
    tags: ["BigQuery", "Fivetran", "Looker", "GCP", "SQL", "LookML"],
    github: "https://github.com/mahdeen-reza/saas-license-monitor",
    demo: "https://mahdeen-reza.github.io/saas-license-monitor",
    impact: "Replaced manual per-system checks with a single dashboard and automated daily alerting",
    cardTags: ["SQL", "BigQuery", "Looker", "Fivetran"],
    screenshot: "/projects/saas-license-monitor.png",
    role: "Sole designer and builder end-to-end",
    status: "Phase 1 live · Phase 2 designed and documented",
    lastUpdated: "May 2026",
    techStack: [
      "SQL",
      "Google BigQuery",
      "Fivetran",
      "Looker",
      "LookML",
      "Google Cloud Platform",
    ],
    fileTree: `sql/
├── assembly_query.sql
└── stg_salesforce.sql
lookml/
├── is_license_model.model.lkml
└── license_inventory.view.lkml
architecture/
└── pipeline_architecture.svg
docs/
└── staging_contract.md`,
    sections: [
      {
        heading: "Problem",
        body: `The Information Systems team at a publicly traded SaaS company manages licenses across a growing portfolio of SaaS tools. Checking capacity meant logging into each system individually — different interface, different reporting format, no consistent cadence. Staying current required constant context switching with no central view to anchor it.

Without alerting, shortages only surfaced when a new hire couldn't be provisioned. At that point, the remediation path — identifying removable users, requesting additional licenses, waiting on vendor processing — added days of delay to onboarding. There was no utilization history, no trend data, and no data foundation for renewal conversations. Which systems were trending toward capacity? Which warranted a seat reduction at renewal? The team couldn't answer without manual research from scratch each time.

Every shortage was reactive. Every incident was avoidable.`,
      },
      {
        heading: "Role",
        body: `Built end-to-end as a solo project — no dedicated data engineering support, no handoff between design and implementation. Full scope ownership: identifying the problem, designing the architecture, authoring all business logic, writing every line of SQL and LookML, configuring the pipeline, and documenting the system for the team.

Domain expertise was as important as the technical build. Which user types count against license usage, which system admin accounts should be excluded, how different Salesforce instances expose their data differently through the same Fivetran connector — none of that is in a manual. All of it was encoded from scratch as documented, versioned logic.`,
      },
      {
        heading: "Approach",
        body: `The architecture question before writing any SQL: how do you build something that works for five Salesforce instances today but doesn't need to be rebuilt for the next ten systems?

The answer was a **staging contract** — a binding agreement on what every data source must output before it feeds the pipeline. Eight columns, always the same, regardless of source. The contract is fixed, so the serving layer never needs to know where data came from. Each source has its own isolated staging view, so a change in one system touches nothing else. The assembly query is a pure UNION ALL — adding a new system means writing one view and uncommenting one line.

Two other decisions shaped the build. **Pure SQL over dbt** — the team doesn't have dedicated data engineering capacity, and a framework with its own learning curve would have made this a system only one person could maintain. **Utilization pre-computed at assembly time** rather than in Looker — keeps dashboard performance predictable as the dataset grows and eliminates division-by-zero errors at the visualization layer.`,
      },
      {
        heading: "Architecture",
        body: `![Pipeline Architecture](https://raw.githubusercontent.com/mahdeen-reza/saas-license-monitor/main/architecture/pipeline_architecture.svg)

Four layers, each with exactly one job:

**Ingestion** — Fivetran syncs Salesforce data into BigQuery every 40 minutes. Data lands in raw datasets, untouched.

**Staging** — SQL views transform raw data per-source into the standard 8-column schema. All business logic lives here and nowhere else. All five Salesforce instances are combined into a single view via UNION ALL.

**Serving** — A scheduled query runs at 06:00 UTC, assembles all staging views, and appends a daily snapshot to license_inventory. An idempotency guard (DELETE WHERE snapshot_date = CURRENT_DATE()) runs before every insert, making reruns safe.

**Alerting** — Looker evaluates thresholds at 06:30 UTC and fires to Slack and email. Threshold logic lives in LookML, not SQL — updatable without touching the pipeline.`,
      },
      {
        heading: "Key Features",
        body: `**Three-section dashboard**, designed for three audiences:

- *Health summary* — total, used, and available licenses across all systems; count of systems at critical or warning; data quality issue count. Readable at a glance by anyone.
- *System detail* — utilization bar chart, full license breakdown with conditional formatting by alert status, available licenses by type. For IS admins managing day-to-day provisioning.
- *Trend view* — available licenses and utilization over time, per system. For renewal planning and management reporting.

**Tiered alerting**, evaluated daily before the business day starts:

- Critical (< 5 available seats) → Slack + email to all IS admins
- Warning (< 10 available seats) → Slack to IS team lead
- Weekly PDF digest → IT management and VP, Monday 08:00

**Extensible pipeline** — adding a new system requires one staging view and one uncommented line. The serving table, LookML model, and dashboard never change. Phase 2 covers REST API ingestion, Google Sheets manual intake, and Cloud Run scrapers for tools without accessible APIs.

**Data quality visibility** — data_quality_flag is part of the staging contract. Failed ingestion writes a descriptive flag ('api_failed', 'stale') rather than a zero or missing row. The health summary tile surfaces it directly — broken ingestion is visible without checking pipeline logs.

**Three years of daily history** retained via BigQuery partition expiry, enabling trend analysis and year-over-year renewal comparisons.`,
      },
      {
        heading: "Handling the Hard Cases",
        body: `One Salesforce instance doesn't expose a user_license table through Fivetran — the pre-aggregated source the other four rely on. License usage had to be reconstructed from the raw user table: filter active users, exclude system-level account types, map internal user_type codes to human-readable license categories, aggregate by category, and apply hardcoded contract totals — including a -2 adjustment for system/admin accounts that hold licenses but aren't real provisioned users. Instance-specific, fully documented in the staging view, invisible to everything downstream.

Phase 2 adds a different challenge: tools without a Fivetran connector and possibly no API. The solution was a decision tree for ingestion method selection — REST API where one exists, a Google Sheets External Table where a monthly manual intake is viable, and a Cloud Run scraper as a last resort. In all three cases, raw data lands in BigQuery, a staging view normalizes it to the contract, and one line is uncommented in the assembly query. The pipeline doesn't need to know how the data arrived.`,
      },
      {
        heading: "Impact",
        body: `| | Before | After |
|---|---|---|
| How shortages were discovered | User couldn't be provisioned | Slack alert at 06:30 UTC before anyone is affected |
| Capacity check process | Manual, per-system, no consistent cadence | Single dashboard, all systems, updated daily |
| Trend visibility | None | 3 years of daily snapshots retained |
| Renewal planning basis | Anecdotal | Data-driven utilization history per system |
| Alerting | None | Automated, threshold-based, tiered by severity |
| License logic documentation | Tacit knowledge | Encoded in SQL, versioned, editable |`,
      },
      {
        heading: "What I'd Do Differently — and What's Next",
        body: `**Thresholds.** Fixed thresholds (< 5 critical, < 10 warning) applied uniformly across all license types don't reflect how different pools behave. A pool of 500 Chatter seats and a pool of 1 Analytics Integration seat are not equivalent risks. Percentage-based or per-system configurable thresholds would be more meaningful — a known gap to address before Phase 2 ships.

**Scrapers.** In retrospect, I'd push back harder before recommending the scraper path. Scrapers break when admin UIs change, require credential management, and add monitoring overhead. A stronger case that no API or partner integration exists should be required before defaulting to one.

**Manual intake.** The Google Sheets External Table approach works but puts data freshness entirely in a human's hands. A staleness flag for rows not updated within 35 days and a proactive admin reminder would close that gap. The flag logic is in the design; the reminder system isn't built yet.

**What's next.** Phase 2 — extending the pipeline to the rest of the SaaS portfolio using the hybrid ingestion model already designed and documented. The natural next layer beyond that is cost attribution: correlating license spend against utilization to surface rationalization opportunities at renewal, not just shortage warnings.`,
      },
    ],
  },
  {
    number: "04",
    name: "SOX Access Review Controls",
    slug: "sox-access-review-controls",
    wideLayout: true,
    description:
      "Audit infrastructure for SOX ITGC compliance with cell-level edit tracking.",
    tags: ["Google Apps Script", "Google Sheets", "SOX", "Compliance"],
    github: "https://github.com/mahdeen-reza/systems-governance-toolkit",
    impact: "Live enforcement and cell-level audit trail — 100% ITGC pass rate since deployment",
    role: "Compliance Engineer",
    status: "Live — deployed across access review cycles",
    lastUpdated: "May 2026",
    techStack: [
      "JavaScript",
      "Google Apps Script",
      "Google Sheets",
      "Google Workspace",
    ],
    fileTree: `sox-access-review-controls/
├── scripts/
│   └── access_review.gs
└── docs/
    └── control_design.md`,
    sections: [
      {
        heading: "Background",
        body: `SOX ITGC access reviews require designated managers to periodically confirm whether their direct reports should retain system access. Reviews run in Google Sheets, are tested externally by auditors, and carry direct audit consequences if controls fail.`,
      },
      {
        heading: "The Problem",
        body: `The process had controls in place, but the approach was detection-heavy. Two gaps created audit risk.

**Enforcement was not live.** Nothing prevented a reviewer from editing a row assigned to someone else. The only catch mechanism was manual post-review validation — matching completed rows against HR data using spreadsheet formulas after the fact.

**Attribution was incomplete.** Sheet-level edit history existed but lacked per-cell resolution. Confirming who changed what required manual reconciliation, not automatic attribution.`,
      },
      {
        heading: "The Solution — Two Layers",
        body: `Built directly into Google Sheets using Google Apps Script — the audit evidence stays in the same environment auditors already review. No additional tooling to introduce or defend.

**Layer 1 — Row-Level Enforcement**
Editor identity is captured automatically from their Google Workspace login and checked against the assigned reviewer for that row. Unauthorized edits are reverted immediately and the editor is notified in real time. Authorized edits are timestamped with the reviewer's email and time of sign-off.

**Layer 2 — Cell-Level Audit Trail**
Runs before Layer 1's revert logic — so unauthorized attempts are captured before they are wiped. Every edit to the primary decision column is logged to a dedicated audit tab: timestamp, editor email, record ID, assigned reviewer email, value entered, match status, and edit type. A validation status (Match / No Match / No Owner Assigned) is written to a visible column in the main sheet.

No Match persists in the validation column even after a revert — the attempt is the compliance signal, not just the outcome.`,
      },
      {
        heading: "The Code",
        body: `The full script is a single Google Apps Script file (\`access_review.gs\`) deployed via an installable trigger on each review sheet. Source: [systems-governance-toolkit on GitHub](https://github.com/mahdeen-reza/systems-governance-toolkit)

The architecture separates configuration from logic. Two configuration blocks at the top of the script define every sheet-specific value — column indices, sheet names, audit log tab name. Deploying to a new review sheet means updating these blocks only. The logic blocks are never modified.

\`\`\`javascript
// LAYER 1 CONFIGURATION — update these values to match your sheet
const SHEET_NAME         = "Access Review";  // Exact name of the sheet tab to monitor
const COLUMNS_TO_WATCH   = [25, 26, 27];     // Columns to enforce (Y=25, Z=26, AA=27)
const OWNER_EMAIL_COLUMN = 23;               // Column containing the assigned reviewer's email (W=23)
const LOG_COLUMN_OFFSET  = 4;                // Reviewer timestamp: edited col + offset (e.g. Y+4 → col AC)

// LAYER 2 CONFIGURATION — update these values to match your sheet
const AUDIT_LOG_SHEET_NAME = "Audit Log";  // Exact name of the audit log tab
const HISTORY_TRACK_COLUMN = 25;           // Primary decision column to audit (Y=25)
const MATCH_STATUS_COLUMN  = 30;           // Column for Edit History Validation status (AD=30)
const AUDIT_RECORD_ID_COL  = 1;            // Column containing the system Record ID (A=1)
const AUDIT_USER_NAME_COL  = 2;            // Column containing the User Name (B=2)
\`\`\`

**Layer 1 — Row-Level Enforcement (\`onEdit\`)**

The \`onEdit\` function fires on every edit event. It first passes the event to the audit layer (Layer 2), then checks whether the edit falls within a watched column. If it does, the editor's email is compared against the assigned reviewer email for that row. Unauthorized edits are reverted immediately — single-cell edits restore the previous value via \`e.oldValue\`, while multi-cell edits (drag/paste) revert to blank as a safe fallback. Authorized edits containing "yes" or "no" trigger a reviewer timestamp written to a logging column.

\`\`\`javascript
function onEdit(e) {
  onEditAuditHistory(e); // Audit layer runs first — captures value before any revert

  if (!e || !e.range) return;

  const range     = e.range;
  const sheet     = range.getSheet();
  const userEmail = e.user ? e.user.getEmail() : null;

  if (sheet.getName() !== SHEET_NAME || !userEmail) return;

  for (let row = range.getRow(); row <= range.getLastRow(); row++) {
    for (let col = range.getColumn(); col <= range.getLastColumn(); col++) {

      if (COLUMNS_TO_WATCH.includes(col)) {
        const ownerEmail = sheet.getRange(row, OWNER_EMAIL_COLUMN)
                               .getValue().trim().toLowerCase();

        if (ownerEmail && userEmail.toLowerCase() !== ownerEmail) {
          // Revert unauthorized edit
          const oldValue = (range.getNumRows() === 1 && range.getNumColumns() === 1)
                           ? e.oldValue : "";
          sheet.getRange(row, col).setValue(oldValue);

          SpreadsheetApp.getActiveSpreadsheet().toast(
            \\\`Change reverted. You are not authorized to edit this row.\\\`,
            "Access Denied", 5
          );
        } else {
          // Log reviewer timestamp on authorized edits containing "yes" or "no"
          const newValue = sheet.getRange(row, col).getValue().toString().toLowerCase();
          if (newValue.includes("yes") || newValue.includes("no")) {
            const timestamp = new Date();
            const stampText = \\\`\\\${userEmail} reviewed on \\\${timestamp.toLocaleString()}\\\`;
            sheet.getRange(row, col + LOG_COLUMN_OFFSET).setValue(stampText);
          }
        }
      }
    }
  }
}
\`\`\`

**Layer 2 — Cell-Level Audit Trail (\`onEditAuditHistory\`)**

Called as the first action inside \`onEdit()\` — before the revert fires — so unauthorized values are captured in the audit log before they are wiped. For every edit to the primary decision column, the function reads the editor email, assigned reviewer email, record metadata, and new value. It derives a match status (\`Match\`, \`No Match\`, or \`No Owner Assigned\`) and appends a full record to the audit log tab. The validation status is also written to a visible column in the main sheet — including for unauthorized attempts, so the mismatch is surfaced even after the cell is reverted.

\`\`\`javascript
function onEditAuditHistory(e) {
  if (!e || !e.range) return;

  const range     = e.range;
  const sheet     = range.getSheet();
  const userEmail = e.user ? e.user.getEmail().toLowerCase() : null;

  if (sheet.getName() !== SHEET_NAME || !userEmail) return;

  const ss         = SpreadsheetApp.getActiveSpreadsheet();
  const auditSheet = ss.getSheetByName(AUDIT_LOG_SHEET_NAME);
  if (!auditSheet) return;

  for (let row = range.getRow(); row <= range.getLastRow(); row++) {
    for (let col = range.getColumn(); col <= range.getLastColumn(); col++) {

      if (col !== HISTORY_TRACK_COLUMN) continue;

      const recordId      = sheet.getRange(row, AUDIT_RECORD_ID_COL).getValue();
      const userName      = sheet.getRange(row, AUDIT_USER_NAME_COL).getValue();
      const reviewerEmail = sheet.getRange(row, OWNER_EMAIL_COLUMN)
                                 .getValue().trim().toLowerCase();
      const newValue      = sheet.getRange(row, col).getValue();
      const timestamp     = new Date();

      let matchStatus, editType;

      if (!reviewerEmail) {
        matchStatus = "No Owner Assigned";
        editType    = "Authorized";
      } else if (userEmail === reviewerEmail) {
        matchStatus = "Match";
        editType    = "Authorized";
      } else {
        matchStatus = "No Match";
        editType    = "Unauthorized Attempt";
      }

      // Append full record to audit log
      auditSheet.appendRow([
        timestamp, userEmail, recordId, userName,
        reviewerEmail, newValue, matchStatus, editType
      ]);

      // Write validation status to main sheet — all outcomes including unauthorized
      sheet.getRange(row, MATCH_STATUS_COLUMN).setValue(matchStatus);
    }
  }
}
\`\`\`

Key design decision: the audit function is called *before* the enforcement function's revert logic. This ordering guarantees that even unauthorized edits — which will be immediately reverted — are captured in the audit log with the actual value the editor attempted to write. The compliance record is complete regardless of whether the enforcement control succeeds or fails.`,
      },
      {
        heading: "Impact",
        body: `| Metric | Outcome |
|---|---|
| SOX ITGC pass rate | 100% — no discrepancies found since implementation |
| Manual post-review validation | Eliminated — attribution is live and automatic |
| Audit evidence | Generated by the process itself, not reconstructed after the fact |
| Coverage | Deployed across UARs and PARs |
| Reusability | New review sheets deployed via configuration block update only — no logic changes |`,
      },
      {
        heading: "What's Next",
        body: `**Centralized audit trail.** The audit log currently lives as a tab within each review sheet. Next access review season, the script will auto-generate a dedicated Google Sheet per review cycle, stored in a designated Drive folder — pulling the audit trail across all review sheets into one place.

**Trigger automation.** Deployment currently requires manually setting up an installable trigger per sheet. Looking into ways to automate this step.

**Approver view.** Right now the sheet surfaces all rows to all approvers — reviewers have to find their assigned rows manually. A better approach would be a view filtered to just the rows assigned to the logged-in reviewer based on their email. This is on the roadmap pending leadership assessment of effort versus ROI — the current implementation works and any change needs to justify the investment.`,
      },
    ],
  },
  {
    number: "05",
    name: "SaaS Renewal Operations",
    slug: "saas-renewal-operations",
    wideLayout: true,
    description:
      "Formalized a 60+ system renewal function from scratch — structured workflow, portal, and decision records replacing tribal knowledge.",
    tags: ["Process Design", "Operations", "Governance"],
    impact: "Renewals became delegable — documented process, portal, and decision records replaced tribal knowledge",
    role: "Sole Designer and Implementer",
    status: "Ongoing",
    lastUpdated: "May 2026",
    processMap: "/projects/saas-renewal-operations/workflow",
    techStack: [
      "Process Design",
      "Operations",
      "Governance",
    ],
    sections: [
      {
        heading: "The Problem",
        body: `Managing SaaS renewals without a documented process is manageable — until it isn't. Renewals get done, but they get done reactively, inconsistently, and without the analytical foundation that separates a transactional renewal from a strategic one.

The systems governance function at a SaaS company managed renewals for a portfolio of GTM tools without a formalized process, a defined operating cadence, or structured documentation standards. As the portfolio grew, the lack of standardized operating infrastructure became harder to ignore.

### Pain Points

**Absence of a standardized operating procedure**
There was no consistent framework governing how renewals were planned, sequenced, or documented. Without a defined standard, the approach varied across renewals — making it difficult to ensure consistent outcomes, maintain accountability, or build on prior cycles systematically.

**Compressed analysis windows**
A thorough utilization analysis — user-level reporting, business context documentation, use case collection, capacity assessment — requires time and dedicated focus. Without a defined lead time built into the process, structured analysis got deprioritized in favor of execution on several major renewals, particularly when competing priorities stacked up. Rationalization opportunities — right-sizing, descoping, feature license optimization — were structurally difficult to surface. Not because they didn't exist, but because there was rarely enough runway to find them.

**No consistent stakeholder loop**
Procurement, budget-owning departments, finance, and vendors were engaged reactively — not through any structured communication sequence. That created friction and misaligned expectations at multiple points in the cycle — particularly in the commercial and approval stages where timing and clarity matter most.

**No structured record of renewal decisions**
Renewal outcomes were executed without a documented record of the analysis, recommendations, and decisions that produced them. If a decision was later questioned — on scope, pricing, or vendor terms — there was no structured artifact to reference.

**Implicit process as a single point of failure**
The renewal process relied on institutional knowledge passed informally. It couldn't be meaningfully delegated, improved systematically, or transferred intact. The function depended on continuity of individuals, not a repeatable, documented system.

---

The cost wasn't dramatic — it was cumulative. Renewals got done. But strategic decisions were missed, friction accumulated, and the function stayed stuck on tribal knowledge instead of growing into something the team could operate and build on.

> **Key Points**
> - No standardized operating procedure across a 60+ system portfolio
> - Structured analysis consistently deprioritized under compressed timelines
> - Rationalization opportunities structurally invisible — not absent, just unfindable
> - Renewal process a single point of failure — lived in institutional knowledge, not a system`,
      },
      {
        heading: "Role and Scope",
        body: `I designed and operationalized the end-to-end SaaS renewal function within an internal technology operations team at a SaaS company — formalizing what had been an informal, undocumented process with no standardized framework to build from.

| | |
|---|---|
| **Scope** | Full GTM SaaS portfolio — 60+ systems across sales, marketing, revenue operations, and customer success |
| **Role** | Sole designer and implementer — process architecture, tooling, documentation, stakeholder communication standards, and adoption |
| **Approach** | Observed and ran 10–12 major renewals over 7–8 months before formalizing — the process was built from operational reality, not designed in a vacuum |

> **Key Points**
> - Greenfield mandate — no predecessor process, no template, no documentation to inherit
> - 10–12 live renewals observed before formalization — pattern recognition before standardization
> - Sole ownership across every layer: process, tooling, documentation, and adoption`,
      },
      {
        heading: "What I Built",
        body: `Four interconnected layers — each addressing a different gap in how the function planned, executed, and tracked renewals.

### Layer 1 — The Renewal Workflow

Two end-to-end process maps — one governing renewals, one governing seat and license expansions — designed and documented from scratch as the first standardized operating procedure the function had run against. Both workflows are orchestrated by Systems Governance across defined swim lanes: business owners, procurement, finance, and the vendor each own specific stages, with Systems Governance holding process ownership end-to-end.

The renewal cycle triggers at 70 days. The expansion cycle triggers when a product manager submits a request through the Systems Governance portal. Both share a mandatory finance validation gate and a structured analysis phase that protects the work needed to make informed, defensible decisions before any commercial or procurement action is taken.

**Tool Renewal Process Map**

![Tool Renewal Process Map](/projects/saas-renewal-process-map.svg)

**Tool Expansion Process Map**

![Tool Expansion Process Map](/projects/saas-expansion-process-map.svg)

[→ Full process map and workflow documentation](/projects/saas-renewal-operations/workflow)

### Layer 2 — The Tooling Layer

I built a Systems Governance portal as the operational home for the function. Every renewal is logged as a ticket at initiation. Every expansion request is submitted by product managers through the portal directly. The Renewal Brief is attached to every ticket — keeping all context collocated with the work item. The portal replaced ad-hoc tracking with a structured, auditable record of every active and historical renewal and expansion in one place.

### Layer 3 — The Analytical Output

The structured analysis phase — protected by the 70-day lead time — is where strategic decisions actually become possible. Several renewals run under this process produced rationalization and right-sizing outcomes that would have been hard to surface before, simply because there was now enough time and structure to do the analysis properly.

The Renewal Brief formalizes this output into a consistent artifact at the close of every cycle:

| Field | Description |
|---|---|
| Renewal decision | Renew / not renew |
| Scope change | Expand / descope / no change — with justification |
| License counts | Current and renewal figures |
| Pricing | Current and renewal terms |
| Cost savings | Where applicable |
| Linked documentation | Users analysis sheet, business context doc, PO reference |

Every renewal produces one — creating a documented record of every decision made, the analysis behind it, and the outcome it produced.

### Layer 4 — The Visibility Infrastructure

A three-layer data infrastructure provides continuous, portfolio-wide renewal visibility.

| Layer | What it is |
|---|---|
| **Contracts source of truth** | Structured model covering all 60+ systems: renewal dates, license counts, contract values, pricing, vendor contacts. Single input layer — one change propagates automatically throughout |
| **Connected data warehouse** | Derives from the contracts model automatically. No manual sync, no duplicate entry |
| **Looker dashboard** | Clean renewal-focused view: all systems sorted by renewal date, calculated days-to-renewal field, three-tier color-coded prioritization flag |

Dashboard summary tiles surface: total systems count, renewals due this month, and systems currently inside the 70-day process window. When the dashboard surfaces a system entering the window, the renewal process begins.

> **Key Points**
> - First standardized, documented renewal and expansion operating procedure for the function
> - 70-day lead time structurally protects the analysis window — not a guideline, a process gate
> - Finance validation is a mandatory gate in both workflows — no advancement without budget confirmation
> - Single input layer in the contracts source of truth — one entry point, everything else derives automatically
> - Renewal Brief produces a documented record of every renewal decision across the full portfolio`,
      },
      {
        heading: "Outcomes",
        body: `Outcomes across three dimensions.

| Dimension | Outcome |
|---|---|
| **Operational** | Renewals run against a defined 70-day process window, surfaced automatically through the dashboard. Ad-hoc start replaced by a visible, prioritized pipeline. Structured communication sequencing and early stakeholder mapping eliminated reactive engagement across procurement, finance, vendors, and business owners. |
| **Strategic** | The mandatory analysis phase created the conditions for strategic decisions that were structurally difficult to surface before. Several renewals produced rationalization and right-sizing outcomes identified through structured usage analysis done in advance — opportunities that existed before but were invisible without the time and structure to find them. |
| **Organizational** | The function is now delegable and repeatable. Process, tooling, documentation standards, and portal are all in place. A new team member onboards against a documented system — not against whoever held the institutional knowledge before. The function depends on a process, not on individuals. |

> **Key Points**
> - Defined 70-day renewal window replaced ad-hoc, as-needed start across 60+ systems
> - Strategic rationalization opportunities surfaced as a direct result of protected analysis time
> - Function is now fully delegable — documented system over institutional knowledge`,
      },
      {
        heading: "Design Decisions Worth Calling Out",
        body: `Three choices shaped how this process was built — and why it holds up under pressure.

**The analysis phase is mandatory, not optional**
In an ad-hoc renewal process, structured analysis is the first thing dropped when timelines compress. A proper utilization review — user-level usage data, business context documentation, use case collection — requires dedicated time that a reactive approach rarely protects. Mandating the analysis phase as a fixed, sequenced step inside a 70-day window was the key call: the only way to consistently produce it was to make skipping it structurally difficult.

**The portal as the operational home, not a tracking spreadsheet**
A shared spreadsheet could have tracked renewals. Building a structured portal went further — creating a formal intake system with defined workflows for both internal logging and external stakeholder requests. Every renewal and expansion has a ticket, a brief, and a documented record. The portal made the process auditable by default, not by effort.

**One input layer — everything else derives from it**
The contracts source of truth is built around a single input tab. One entry point for any change — the rest of the model, the connected data warehouse, and the Looker dashboard update automatically. The alternative — maintaining data in multiple places — produces version drift and erodes trust in the numbers over time. Centralizing input was an architectural decision, not a convenience.

> **Key Points**
> - Analysis phase is a fixed process gate — structurally protected, not effort-dependent
> - Portal makes the process auditable by default — every cycle has a ticket, a brief, and a record
> - Single input layer eliminates version drift across a 60+ system portfolio`,
      },
      {
        heading: "What's Next",
        body: `The process is established and operational — but the current implementation still relies on a distributed set of tools. The renewal brief lives in a document. The contracts source of truth lives in a spreadsheet. The dashboard lives in a BI tool. The portal lives in a project management platform. Each works well on its own; together, they require context switching and manual upkeep that compounds across 60+ systems.

### The Next Evolution — A Unified Renewal System

The goal is a single internal tool where every component of the renewal function lives in one place.

| Component | Current State | Target State |
|---|---|---|
| Contracts data | Manually maintained spreadsheet | Form-based data model — updated through structured input, not direct sheet edits |
| Renewal dashboard | Separate BI tool, derives from spreadsheet | Auto-generated from the contracts data model — always current |
| Renewal workspace | Google Doc brief + Jira ticket | Auto-generated renewal record per system when the 70-day window opens — full cycle worked through in one place |
| Documentation | Distributed across multiple tools | Centralized within the renewal record — brief, analysis, decisions, and close-out in one view |

When a system enters the renewal window, the tool surfaces it as an active record — a dedicated workspace where the full renewal cycle can be completed without leaving the system. No context switching. No manual propagation of data across tools.

### What That Unlocks

With the operational overhead removed, analytical capacity opens up. The focus shifts from keeping the process running to extracting more value from it — deeper SKU-level optimization, feature license rationalization, and sharper commercial positioning at renewal. That's where the next layer of impact is.

> **Key Points**
> - Current implementation is functional but distributed — context switching and manual upkeep across 60+ renewals is the remaining friction
> - Target state: a unified internal tool where contracts data, dashboard, renewal workspace, and documentation live in one place
> - Consolidation unlocks capacity for higher-value analytical work — SKU-level optimization and feature license rationalization`,
      },
    ],
  },
];
