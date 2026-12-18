# Learning website MVP

Run from repository root with Quarto CLI installed:

```sh
quarto preview
```

For a static build: `quarto render`. Output: `_site/`. Serve over HTTP rather than opening files directly.

Seven root QMD pages are render targets; only Home, Learn and My Progress appear in primary navigation. The canonical map uses JSON syntax valid as YAML 1.2; the browser reads it directly as JSON, so preserve that serialization format when editing it. Quarto copies the source as a resource. No duplicated curriculum data, backend, Shiny or database.

Progress uses browser localStorage keyed by stable competency ID. No account, sync or persistent server state. If storage is unavailable, changes are temporary.

Manual smoke test: open each navigation item; verify 86 competencies across five tracks; filter and search; follow a prerequisite link; change mastery, reload and verify My Progress; check narrow viewport. Session 01 is a preparation page, not an implemented fixture or pipeline.

## Guided learning
`docs/learning_paths.yml` defines ordered competency IDs, including transitive prerequisites. `docs/lesson_content.json` holds authored lesson content keyed by competency ID; missing content is explicitly a preview. Both are JSON-compatible data. The canonical map remains unchanged. Paths are provisional, not empirically validated job-role requirements. The first authored lesson is DE.requirements. Test path selection, previous/next, cross-path mastery, prerequisites, and mobile layout. Design inspiration: https://r4ds.hadley.nz/intro.html (motivating examples and practice), book-like reading and restrained typography.

### Lesson practice and examples
Authored lessons may define scenario figures with a negative tone, section items, sample tables, takeaways and practice prompts. Practice uses the same journey URL with view=practice; answers are stored locally by competency and prompt, separately from mastery, with clipboard export for instructor review. No backend or executable code input. Teach new foundational terms with definition, concrete example and engineering implication. Browser smoke test: switch Learn/Practice, reload answers, copy answers, check mobile tables and verify roadmap and mastery remain intact.
