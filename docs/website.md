# Learning website MVP

Run from repository root with Quarto CLI installed:

```sh
quarto preview
```

For a static build: `quarto render`. Output: `_site/`. Serve over HTTP rather than opening files directly.

The six root QMD pages are the only render targets. The canonical map uses JSON syntax valid as YAML 1.2; the browser reads it directly as JSON, so preserve that serialization format when editing it. Quarto copies the source as a resource. No duplicated curriculum data, backend, Shiny or database.

Progress uses browser localStorage keyed by stable competency ID. No account, sync or persistent server state. If storage is unavailable, changes are temporary.

Manual smoke test: open each navigation item; verify 86 competencies across five tracks; filter and search; follow a prerequisite link; change mastery, reload and verify My Progress; check narrow viewport. Session 01 is a preparation page, not an implemented fixture or pipeline.
