# Data Engineering & AI-Ready Data Lab

A hands-on learning lab for the complete modern data lifecycle: Data Engineering, Analytics Engineering, AI-ready data systems, agentic workflows, and data and AI governance.

## Mission
Learn to design, build, test, explain and govern an end-to-end data product through realistic synthetic cases, using AI as an engineering assistant rather than a substitute for understanding.

**First user:** the project's author, preparing for Analytics Engineering interviews. **Future users:** learners using a safe public Shiny application and optional local hands-on lab.

## Focus
1. Business requirements, source systems, ingestion, incremental pipelines, CDC, idempotency, storage, processing, orchestration and observability.
2. Analytics engineering: SQL, dimensional modeling, dbt, tests, business metrics and data products.
3. AI-ready data: semantic layers, metadata and governed consumption.
4. Agentic workflow: investigate → plan → human approval → implement → test → review.
5. Data and AI readiness: definitions, lineage, ownership, contracts, permissions and auditable AI access.

The platform should be reusable across independent synthetic use cases without changing core application code. Each case defines business requirements, synthetic data, lessons, exercises, tests, and a reference implementation.

## Initial reference job descriptions
- [Eye Security — Senior Analytics Engineer](https://jobs.ashbyhq.com/eye-security/62a613a2-842e-4296-8ef6-71707110856e): stakeholder-facing analytics products, semantic layer, dbt, model standards, metrics governance, Snowflake/Metabase, AI-assisted analytics.
- [Ostrom — Analytics Engineer, Power Trading](https://jobs.ashbyhq.com/ostrom/0e1820f2-157a-41d4-a168-131f0388e088): heterogeneous energy and trading data, pipelines, analytics models, quality, Python dashboards and ML-ready data.

Job requirements are reference targets, not claims of endorsement or current vacancy status.

## Initial technical direction (provisional)
- Learning experience: Quarto content + Shiny for Python.
- Synthetic local lab: Python, SQL, DuckDB, Parquet, dbt Core (with DuckDB adapter).
- Public site: read-only datasets and safe predefined interactions, with user/session isolation for temporary state; no arbitrary server-side code execution.
- Optional source simulator: PostgreSQL or mocked APIs for ingestion and change events.
- Advanced subjects (Snowflake, AWS, Airflow, catalog platforms, enterprise security) taught by comparison and optional future labs; DuckDB does not simulate all their operational characteristics.

## Learning method
**Understand → design yourself → discuss trade-offs → implement yourself with AI assistance → validate → defend in an interview → publish.** The assistant may accelerate UI and supporting infrastructure, but must not quietly solve the core hands-on exercise for the learner.

## Project organization
- 01 - Admin & System Development
- 02 - Curriculum & Learning Strategy
- 03 - Hands-on Engineering Lab
- 04 - Interview Preparation & Assessment

See [PROJECT_STATE.md](PROJECT_STATE.md), [architecture](docs/architecture.md), [curriculum](docs/curriculum.md), [learning methodology](docs/learning_methodology.md), and [agent instructions](AGENTS.md).

## First milestone
Agree the first business question and a *walking skeleton*: one synthetic source → simple ingestion → a tested dbt model → one governed metric → a human-readable output. Prefer the analytics/business question before selecting infrastructure. No public app or pipeline is implemented yet.
