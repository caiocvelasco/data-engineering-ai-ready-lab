# Project State

Updated: 2026-12-17

## Status
**Phase 0 — foundational planning.** Repository initialized with project documentation; no application, synthetic dataset, executable pipeline, tests or deployment yet.

## Positioning and decisions
- **Complete end-to-end data lifecycle**, with neither DE nor AE subordinated to the other. Personal AE interview interests inform optional assessment emphasis, not platform scope.
- The primary goal is the author's independent understanding and AE interview readiness; a public reusable learning product is a secondary goal.
- Curriculum progresses across DE foundations, AE/data products, AI-ready semantic context, agentic workflows, and data/AI governance.
- Agentic development and governance habits are embedded from day one, while advanced topics are taught progressively.
- Keep the core learning platform separate from self-contained, synthetic business use cases.
- Candidate use cases: cybersecurity/business analytics (Eye Security-style) and energy/trading analytics (Ostrom-style). **First use case not yet selected.**
- Provisional stack: Quarto + Shiny for Python, DuckDB + Parquet, Python, dbt Core. Re-evaluate for specific exercises.
- Public app must not run arbitrary user-submitted Python/SQL on shared infrastructure.

## References
- [Eye Security AE vacancy](https://jobs.ashbyhq.com/eye-security/62a613a2-842e-4296-8ef6-71707110856e): business metrics, semantic layer, modeling, AI-enabled self-service and quality.
- [Ostrom AE vacancy](https://jobs.ashbyhq.com/ostrom/0e1820f2-157a-41d4-a168-131f0388e088): heterogeneous data, ETL, energy/trading analytics, modeling, dashboards, Python.
- [Architecture](docs/architecture.md), [Curriculum](docs/curriculum.md), [Learning methodology](docs/learning_methodology.md).

## Recently completed
- Established MVP goals, tracks, learning protocol and architecture documentation.
- Corrected platform positioning to cover the complete lifecycle; retained role-derived interview scenarios as illustrative benchmarks.

## Next actions
1. Select one **business question** for the first synthetic case, based on end-to-end learning value, interview relevance and implementation simplicity.
2. Create a concise case contract (stakeholders, sources, metrics, grain, acceptance tests).
3. Design a minimal walking-skeleton pipeline, asking the learner to make meaningful decisions and write core logic.
4. Confirm DuckDB/dbt compatibility and then build one vertical slice.
5. Add reusable lesson and case manifests only when the first slice demonstrates actual needs.

## Pending and limitations
- No deployed Shiny app, CI or runtime validation.
- No public-isolation or hosting-load tests.
- No real enterprise cloud warehouse, streaming CDC or production-grade governance.
- No initial case implementation or knowledge-map decomposition.
- No assertion that reference job listings remain open indefinitely.

## Branch / deployment
- Default GitHub branch: `main`. Documentation initialized directly on `main`.
- Deployment: none.
