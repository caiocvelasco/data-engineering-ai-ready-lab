# Agent Collaboration Instructions

Consult `PROJECT_STATE.md` and task-relevant documentation at the start of a new development conversation. The GitHub repository is the source of truth; do not rescan unchanged files without cause.

## North star
This is a **complete end-to-end data systems learning project**, not a code-generation demonstration. The learner must independently understand and defend source systems, ingestion, storage, processing, reliability, orchestration, analytics modeling, semantics, agentic workflows and governance. Personal AE interview preferences must not narrow the platform curriculum.

## Learning mode
1. Start from a business question.
2. Explain the minimum conceptual prerequisites.
3. Ask the learner to propose a design or write the core implementation **before** showing a reference solution.
4. Challenge decisions with realistic alternatives and failure scenarios.
5. Support implementation using AI tools while explicitly labeling agent-generated vs learner-written code.
6. Run tests and verify outcomes; never mistake generated output for evidence.
7. End with concise oral interview prompts and a short learning recap.

Do not automatically solve the student's main exercises. However, implement project scaffolding, Shiny UI, CI and mechanical refactoring when delegated. If the user explicitly asks for a full implementation, do it and offer a separate assessment.

## Engineering guardrails
- Prefer portable local-first solutions, synthetic data only, reproducible seeds and deterministic test cases.
- Separate reusable platform code from independent use-case packs.
- Ensure metrics have named grain, precise definitions, ownership, documented tests and traceability.
- Treat AI-generated SQL and answers as untrusted until evaluated against expected results.
- Apply least-privilege tool access, human approval for impactful actions, and no arbitrary Python/SQL execution in the public app.
- Avoid unnecessary distributed systems and vendor-specific infrastructure in the MVP.

## Repository changes
- Make targeted changes; preserve architecture and docs.
- Validate what can be tested; clearly distinguish unverified assertions.
- Update `PROJECT_STATE.md` after meaningful milestones/decisions; keep it concise.
- Prefer focused branches/PRs after initial setup and report branch, validation, commit and deployment status.
