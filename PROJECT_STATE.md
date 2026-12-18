# Project State

Updated: 2026-12-17

## Status
Phase 1 — guided Quarto learning website implemented, locally previewed and merged into main. No synthetic dataset, executable pipeline or deployment yet.

## Decisions
- Complete end-to-end lifecycle; DE and AE equally substantive.
- Five tracks, with agentic engineering (including SDD) and governance from day one.
- Canonical structured competency map: docs/knowledge_map.yml; revise from learner feedback.
- Primary goal: independent understanding and interview readiness; reusable public learning product secondary.
- Provisional first case: cybersecurity SaaS; alternatives e-commerce, energy/trading and insurance.
- Local-first Python, SQL, DuckDB, Parquet, dbt Core; Quarto-first learning website, Shiny later as needed.
- Synthetic data only; no arbitrary public server-side code execution.

## Recently completed
Foundational docs and approved curriculum design, including Lakehouse/Databricks coverage and SDD. Guided website MVP merged in PR #2 (c20ac9c); learner approved homepage preview.

## Next actions
1. Specify Case 01 business question, stakeholders, sources, grain, metric and acceptance tests.
2. Begin Session 01 with learner-led design and core SQL.
3. Confirm DuckDB/dbt compatibility and build a walking skeleton.
4. Add reusable case manifests and interactive exercises only when justified.

## References
[Architecture](docs/architecture.md), [curriculum](docs/curriculum.md), [knowledge map](docs/knowledge_map.yml), [methodology](docs/learning_methodology.md), [references](docs/references.md). Eye Security and Ostrom benchmarks remain in README.

## Limitations
No runtime, CI, hosting/isolation tests, enterprise cloud or production CDC. Competency objectives and assessment prompts require lesson-level refinement; references are a starting catalogue, not a systematic vacancy census.

## Branch / deployment
Default branch main; website PR #2 merged; no active website review required. Deployment: none.


Website: three primary navigation items, six learning paths with prerequisite closure, guided lesson reader, optional canonical explorer and shared browser-local mastery. First authored lesson DE.requirements; remaining competencies are explicitly previews. Path sequences are provisional pedagogical choices. See docs/website.md. Homepage locally previewed and approved by learner; comprehensive runtime/browser smoke tests remain pending.

## Session 01 educational batch (pending review)
Branch learning/session-01 authors DE.requirements, AE.stakeholders, AG.workflow and GOV.ownership around one MRR case. Guided navigation separates authored lessons from expandable planned competencies; canonical map, path sequences and mastery storage unchanged. Next: learner previews and attempts exercises, then approves requirements before synthetic fixture and SQL. Browser/render validation pending; no deployment.

Learner preview feedback incorporated on learning/session-01: red discrepancy, source bullets, grain/key/freshness examples and integrated Learn/Practice views with browser-local answer drafts and copy export. Next checkpoint: preview revised interface and attempt lesson 01; runtime and clipboard tests pending.
