# Curriculum — Master Map v0

**Scope:** the complete modern data lifecycle, with substantive DE and AE coverage and no preference between them at platform level. Sequence is didactic, not a rigid prerequisite chain. Governance and agentic practices appear in each track from day one.

| Track | What to master | Working outcome |
|---|---|---|
| 1. DE foundations | Business/source contracts, relational/files/API data, batch vs incremental, CDC concept, idempotency, backfill, validation, storage, orchestration | Reliable input to analytics |
| 2. AE & data products | Stakeholder questions, SQL/CTEs/windows, grain, facts/dimensions, SCDs, dbt models/tests/docs/macros, performance, KPI definitions, dashboards | Trusted business data product |
| 3. AI-ready data & semantics | Shared metrics, dimensions/entities, glossary, catalog/metadata, lineage, contracts, context/semantic interfaces | Governed analytical context |
| 4. Agentic engineering & consumption | Repo instructions, plans and approvals, coding agents, tool permissions, read-only analytical access, prompt/answer evals, MCP foundations | Reviewable agent workflow and safely grounded answers |
| 5. Data & AI governance | Quality SLOs, ownership, policy, access, privacy, audit, change management, incident response, evaluation/assurance | Defensible governance controls |

## Competence levels
- **Essential:** independently explain, implement, verify and troubleshoot on a modest local stack.
- **Intermediate:** make sound architectural trade-offs, operate multi-step pipelines, review others' work.
- **Advanced:** scale, establish standards, coordinate stakeholders, guide design reviews.
- **Specialized:** distributed Spark, large-scale event streaming, vendor-specific configurations, advanced cloud infrastructure; learn only when job/case requires it.

## Reference job-to-skill map
**Eye Security, Senior AE:** semantic layer; shared metric governance; stakeholder-driven data products; SQL/dbt; grain/SCD; data quality tracing; Snowflake/BI concepts; validated AI analytics; review/mentoring.

**Ostrom, AE Power Trading:** heterogeneous ingestion (meters, weather, trading); SQL/Python; dbt or similar; pipelines and monitoring; energy-market analytics; Python dashboards; Git/tests/CI/CD; AI-assisted workflows.

These are reference job descriptions, not proprietary internal architectures. Use separate realistic synthetic cases if needed.

## Early sequence (proposed)
1. State the business decision and agree a KPI definition/grain.
2. Inspect synthetic source systems, contracts and quality risks.
3. Implement a minimal ingestion and storage flow with reproducibility and validation.
4. Write initial SQL and a dbt model, then tests; trace the output back to the source.
5. Revisit ingestion for incremental processing, CDC, idempotency, backfills and orchestration.
6. Introduce semantic metadata, ownership and agent-assisted changes.
7. Practice explaining alternatives and failure handling.

Each lesson: understand → decide → implement → validate → defend. Pair practical tasks with short interview prompts.
