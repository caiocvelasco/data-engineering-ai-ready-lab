# Learning Methodology

The first student is the author, preparing to work confidently across the modern data lifecycle, with a personal preference for Analytics Engineering roles. The platform is a second-order output of the learning journey.

## Session protocol
1. **Business problem:** name a real decision, user and success criterion.
2. **Understand:** shortest useful explanation of relevant concepts.
3. **Design:** student proposes schema, grain, models, failure handling and trade-offs.
4. **Build:** student writes core SQL/Python/dbt; AI is used transparently for assistance, mechanical work and feedback.
5. **Validate:** execute tests and independent reconciliation; include failure injection and edge cases.
6. **Defend:** practice a concise interview-style architecture explanation and follow-up questions.
7. **Publish:** turn validated concepts into reusable lessons, exercises and a reference implementation.

## Agentic development standard
Investigate → plan → human approval → implement → test → review. Keep changes understandable; record key decisions. Assess AI-generated code against tests and expected outputs.

## Interview dimensions
- Clarifying business and stakeholder requirements.
- Identifying grain, entities, metrics and semantic definitions.
- Writing and explaining robust SQL and dbt logic.
- Ensuring data quality, lineage and reproducibility.
- Designing source extraction, ingestion, CDC, storage, processing and orchestration; explaining reliability and recovery trade-offs.
- Debugging incidents and discussing performance/cost.
- Explaining safe AI use and governance.
- Communicating an architecture and negotiating trade-offs.

## Assessment
Use short oral prompts, code reviews, scenario questions and reproducible synthetic challenges. Don't reward running code alone: require explanations and evidence that outputs are correct.

## MVP guardrail
Build one narrow end-to-end case before investing in a rich interactive web interface. Preserve a path to additional independent synthetic use cases.
