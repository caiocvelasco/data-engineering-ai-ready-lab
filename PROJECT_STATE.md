# Project State

Updated: 2026-12-17

## Status
Phase 0 — curriculum v1 approved for initial development. No application, synthetic dataset, executable pipeline, tests or deployment yet.

## Decisions
- Complete end-to-end lifecycle; DE and AE equally substantive.
- Five tracks, with agentic engineering (including SDD) and governance from day one.
- Canonical structured competency map: docs/knowledge_map.yml; revise from learner feedback.
- Primary goal: independent understanding and interview readiness; reusable public learning product secondary.
- Provisional first case: cybersecurity SaaS; alternatives e-commerce, energy/trading and insurance.
- Local-first Python, SQL, DuckDB, Parquet, dbt Core; Quarto-first learning website, Shiny later as needed.
- Synthetic data only; no arbitrary public server-side code execution.

## Recently completed
Foundational docs and approved curriculum design, including Lakehouse/Databricks coverage and SDD.

## Next actions
1. Build lightweight Quarto navigation and knowledge map explorer from canonical data.
2. Specify Case 01 business question, stakeholders, sources, grain, metric and acceptance tests.
3. Begin Session 01 with learner-led design and core SQL.
4. Confirm DuckDB/dbt compatibility and build a walking skeleton.
5. Add reusable case manifests and interactive exercises only when justified.

## References
[Architecture](docs/architecture.md), [curriculum](docs/curriculum.md), [knowledge map](docs/knowledge_map.yml), [methodology](docs/learning_methodology.md), [references](docs/references.md). Eye Security and Ostrom benchmarks remain in README.

## Limitations
No runtime, CI, hosting/isolation tests, enterprise cloud or production CDC. Competency objectives and assessment prompts require lesson-level refinement; references are a starting catalogue, not a systematic vacancy census.

## Branch / deployment
Default branch main; curriculum-v1 documentation PR for review. Deployment: none.

