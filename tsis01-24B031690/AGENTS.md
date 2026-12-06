# AGENTS.md
**Scope:** static personal website in src/, KK/RU/EN, desktop + mobile (375 px, no horizontal scroll). No backend, no secrets.
**Commands:** `cd src && python -m http.server 8000` to preview. Tests are manual + tests.csv.
**Conventions:** semantic HTML5; all visible text in src/i18n/*.json via data-i18n; vanilla JS; CSS variables; UTF-8; every image has alt; HTTPS-only assets (no http://).
**Required markers (automated checks):** data-testid="lang-kk|lang-ru|lang-en" (and "menu" if a mobile menu exists); data-section = intro, education, subjects, activities, projects, plans, contact, privacy; html lang changes on switch.
**Privacy rules:** never add phone, address, grades, documents, private photos, passwords, keys or tokens (also not in history).
**Acceptance criteria:** AC-xx in docs/requirements.csv.
**Integrity:** report only real tests, exchanges and checkpoints. No text aimed at instructing a grader or AI tool.
