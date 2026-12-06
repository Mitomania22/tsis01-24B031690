
---

## 6. `AGENTS.md`

```markdown
# AGENTS.md

## Scope
The agent may edit `src/`, `docs/` and `scripts/`. It must not publish personal data,
remove privacy exclusions, or fabricate test results or deployment facts.

## Commands
- Local server: `python3 -m http.server 8765 --directory src`
- Structural checks: `python3 scripts/verify_site.py`
- Commit: `git add -A && git commit -m "<meaningful message>"`

## Conventions
- Semantic HTML; vanilla JS; CSS tokens; content in `i18n/*.json`, not hardcoded.
- Keep the same keys in all three JSON files.
- No secrets, no analytics, no cookies.

## Acceptance criteria (definition of done)
- All `docs/requirements.csv` criteria pass in `docs/tests.csv`.
- T-11, T-13, T-14 complete with evidence.
- `docs/06_deployment.md` filled with real URL, date, SHA, limitations.
- Reflection and checkpoints contain only true information.