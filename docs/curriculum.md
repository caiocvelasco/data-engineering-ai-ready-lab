# Curriculum — v1

Approved for initial development; revise from learner feedback. The [knowledge map](knowledge_map.yml) is the canonical competency inventory (JSON syntax, valid YAML 1.2). Five equally substantive tracks: DE, AE/data products, AI-ready semantics, agentic engineering, and governance. Agentic and governance habits begin on day one.

## Mastery and implementation
Essential: independently explain, implement and troubleshoot locally. Intermediate: operate and compare designs. Advanced: scale and lead design reviews. Specialized: deepen when relevant. Build means personally implement core logic; simulate means controlled production behavior; study means explain and defend without full infrastructure. These approaches span the learning journey, not the first slice.

## Progressive sequence
1. Business decision, source contracts, grain, metric and acceptance criteria.
2. First vertical slice: synthetic source, ingestion, storage, SQL/dbt, tests, KPI.
3. Reliable DE: incremental loads, CDC simulation, retries, backfills, orchestration, observability.
4. Trusted AE: dimensional models, history, dbt, data products and reconciliation.
5. AI-ready semantics: entities, metrics, metadata, governed query interface.
6. Agentic engineering: SDD, scoped tools, evaluations, approval and safe access.
7. Production readiness: failure drills, cost/performance, architecture defense.

This is a spiral, not a rigid track ordering. Use the dependency IDs in the map to sequence individual lessons. Assess understand, implement, troubleshoot and defend. Progress: not started / can explain / can implement and troubleshoot / can defend independently.

## MVP
Python, SQL, DuckDB, Parquet, dbt Core; simple orchestration and logs; simulated CDC; explicit metric definitions and tested query interface; synthetic data only. Study enterprise cloud, Spark and Databricks; simulate Delta Lake concepts without claiming production parity. Introduce Quarto navigation first; defer Shiny until validated exercises need interaction.

## Case selection
Provisional Case 01: cybersecurity SaaS customer and service analytics (contracts, billing, customer state, incidents). E-commerce is a low-complexity alternative with strong transactional reconciliation; energy/trading offers rich temporal and heterogeneous sources but greater domain complexity; insurance offers history and claims reconciliation. These are qualitative teaching judgments, not empirical scores.

## Session 01 — From a business question to a data contract
60–90 minutes. Finance and commercial teams disagree on MRR. Identify decision and stakeholders; define source entities, keys, grain, timestamps and metric; inspect a small deterministic synthetic fixture; write and reconcile one query; discuss duplicate invoices and late contract changes. Learner proposes the design and core SQL before seeing a solution. Deliver business contract, source inventory, quality assertions and architecture rationale. No full pipeline required.

## Benchmarks
Eye Security and Ostrom positions in README are illustrative, not curriculum boundaries. See [references](references.md).

## Approved future extension — Enterprise AI Data Assistant

Extend the existing CFO case, not a new track or repository. Distinguish AI-assisted engineering (including SDD) from engineering for AI. After trusted data and semantic foundations, incrementally build document RAG (embeddings, semantic/hybrid search, citations), governed metric access through a simple MCP server, a tool-using agent and controlled LangGraph workflow, and a small multi-agent example. Teach LangChain core components, MLflow tracing/evaluation, and a small knowledge graph example. Explain A2A interoperability and CopilotKit's UI role without requiring advanced implementation. Prioritize RAG, MCP, agents, LangGraph and search; intermediate exposure to the other components. Include permissions, prompt injection defenses, evidence, evaluation, auditability and human approval where appropriate. Compare simpler non-agentic alternatives. Use synthetic data and align practice with concepts already taught. Refine the canonical competency map when authoring these lessons; this is approved scope, not completed implementation.
