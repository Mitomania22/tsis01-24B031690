---
id: 1
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Not independently verified; confirm from the original conversation if visible
stage: planning
---
## Prompt summary
Asked the assistant to write the requirements for the TSIS #01 personal portfolio project, following the format used for the other AI-evidence exchanges.

## Exact prompt
Prompt: "Act as a Senior Software Engineer. I need to build a static personal website for a university software engineering assignment. It must support English, Russian, and Kazakh. Generate 8 functional requirements, 6 non-functional requirements, and 3 user stories with Given/When/Then acceptance criteria. Format them with stable IDs (FR-01, NFR-01, US-01)."

## Complete response
The assistant produced a requirements draft for the project: a structured `requirements.csv` (functional and non-functional requirements with priority, acceptance criterion and test link) and a prose `01_requirements.md` (purpose, stakeholders, FR/NFR lists, out of scope, traceability), plus a `02_content_privacy.md` inventory skeleton. Visible chat text:

The requirements cover a single-page, dependency-free static portfolio in three languages (Kazakh, Russian, English) deployed on InfinityFree free hosting, with no backend and no tracking.

Functional requirements: one page with Home/About/Work/Skills/Contact sections reachable from a sticky header; all visible text present in kk/ru/en dictionaries; language chosen from URL then saved choice then browser then English; a language switcher visible from every section; a contact interaction that validates name (2+ characters), email (regex) and message (10+ characters) with localized errors and then opens `mailto:`; navigation links jumping to the correct section IDs.

Non-functional requirements: responsive layout at 375 px and on a phone; keyboard accessibility (skip link, `:focus-visible`, labelled inputs, `role="alert"`); dark mode via `prefers-color-scheme` with adequate contrast; reduced-motion support; privacy rules (no phone, address, grades or IDs; only the language choice in `localStorage`; no analytics, no cookies); HTTPS deployment on InfinityFree; third-party licences recorded.

Content/privacy inventory: published items (name, bio, projects, public email, photo) and explicitly excluded items (phone, address, grades, student ID, documents), plus a licence table for fonts and images.

The assistant noted that requirement IDs may need to match the assignment guide's T-numbers, that the "Related test" column must point at real rows in `tests.csv`, and that the content table needs the author's true values.

## Output used
The requirements draft was used as the basis for `docs/requirements.csv` and `docs/01_requirements.md` (final versions saved in the repo).

## Problems found
The draft used generic IDs (R1–R14) instead of the assignment's T-numbers; the "Related test" column could not be filled until `docs/tests.csv` was written; the content/privacy table contained empty "verified" cells that required the author's true personal facts.

## Changes made
IDs were mapped to the assignment T-numbers and the "Related test" column was linked to the real rows in `docs/tests.csv`. The content/privacy table was filled with true values. Acceptance criteria were tightened to match the tests actually run.

## Verification sources
Cross-checked against the TSIS #01 requirements slides; the finished `docs/requirements.csv` and `docs/01_requirements.md` were compared against the test rows in `docs/tests.csv`.
