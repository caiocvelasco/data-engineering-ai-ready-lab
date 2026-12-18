# Learning Methodology

The author is the first student. Independent engineering understanding comes before platform development.

## Session protocol
1. Business problem: decision, stakeholder, success criterion.
2. Understand: shortest useful explanation.
3. Design: learner proposes schema, grain, trade-offs and failure handling.
4. Specify: record requirements, constraints, acceptance tests and technical plan.
5. Build: learner writes core SQL/Python/dbt; label AI assistance.
6. Validate: independent reconciliation, tests, failure injection and edge cases.
7. Defend: oral architecture explanation and follow-up questions.
8. Publish: validated lessons, exercises and reference implementation.

## Spec-Driven Development (SDD)
Investigate → specify → plan → human approval → bounded tasks → implement → test → review. Keep specifications proportional to complexity; update them when requirements change. Do not treat generated code or passing tests alone as proof. GitHub Spec Kit is an optional reference, not a mandatory dependency.

## Assessment
Use the competency map's four dimensions: understand, implement, troubleshoot, defend. Record evidence and gaps. Cover requirements, source systems, ingestion, CDC, storage, processing, orchestration, modeling, SQL/dbt, semantics, reliability, performance, cost, governance and safe AI use. Do not solve core exercises before the learner attempts them.

## MVP guardrail
Build one narrow vertical slice before rich interactive UI. Synthetic data only; separate public read-only learning experience from local executable exercises.
