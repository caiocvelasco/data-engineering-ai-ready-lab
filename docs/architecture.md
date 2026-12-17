# Architecture — Initial Proposal

**Status:** design proposal, not an implemented system.

## Educational reference flow
Business question → sources → ingestion → storage/processing → analytics models → semantic/context layer → governed consumption by people and AI.

Cross-cutting controls: quality, contracts, ownership, lineage, access, testing, orchestration, observability and auditability.

## Engineering-with-AI workflow
Investigate → Plan → Human approval → Implement → Test → Review & deploy. Human ownership of metric definitions, design trade-offs, code review and acceptance tests is mandatory.

## Two distinct architectures
1. **Learning website:** Quarto/Markdown + Shiny for Python. Use bundled read-only synthetic data, deterministic simulations and session-local state. Avoid accepting arbitrary executable code from anonymous visitors.
2. **Hands-on local lab:** Python, dbt Core/duckdb adapter, DuckDB, synthetic generators, tests and optional containerized sources. This is where students directly practice SQL and Python, deliberately break pipelines, and use agent-assisted development.

These are distinct; a hosted DuckDB database is not a collaborative multiuser transactional database. Concurrent public learners need isolation and a tested hosting plan.

## Reusability contract (proposed)
Each use case eventually supplies:
- `config.yml`: title, track coverage and case metadata.
- `business.md`: stakeholders, business decisions and questions.
- `sources/`: generated synthetic inputs with deterministic seeds.
- `pipeline/`: reference technical implementation.
- `lessons/`, `challenges/`, `solutions/`: learning materials and exercises.
- `tests/`: correctness and failure-mode checks.
- `governance/`: source contracts, ownership, policies, metric definitions.
- `agents/`: scoped agent instructions and evaluation tasks.

Don't over-engineer the case plugin interface before shipping a working vertical slice.

## Starting technology trade-offs
- **DuckDB:** excellent for reproducible analytical transformations, SQL modeling, Parquet and dbt-backed local practice.
- **PostgreSQL:** optional source simulator for transactional data and CDC behavior; later, real logical-replication exercises if pedagogically useful.
- **dbt Core:** models, lineage, tests, docs and engineering standards.
- **Semantic layer:** begin with explicit governed metric definitions and correct SQL; evaluate existing semantic tooling before claiming enterprise parity.
- **AI agents:** begin with repo instructions and a reviewed coding-agent workflow; later introduce read-only governed query interfaces, MCP and evaluated question answering.
- **Cloud/enterprise:** compare Snowflake and AWS workflows conceptually, with optional advanced labs. Don't assume DuckDB replaces them.

## First walking skeleton
One business question → one synthetic source → ingest → dbt transformation → tests → a defined KPI → simple visualization or query → document and defend the result.

**Candidate scenarios:**
- Cybersecurity customer analytics: monthly recurring revenue, customer/contract retention, claims/service operations, business definitions and cross-team metric governance.
- Energy retail/trading analytics: meter measurements, weather, price data, trade positions and revenue/margin/forecast-quality metrics.

Choose the scenario based on rapid delivery and transferable end-to-end engineering skills, not on maximum resemblance to employer proprietary systems.
