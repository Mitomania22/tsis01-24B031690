---
id: 4
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Not independently verified; confirm from the original conversation if visible
stage: debugging
---
## Prompt summary
Asked the assistant to set up a repository with meaningful commits, a README.md and AGENTS.md describing scope/commands/conventions/acceptance criteria, to inspect generated files and dependencies and remove unused code, placeholder text, fabricated claims, exposed secrets and unnecessary packages, to save the exact initial prompt and first usable output, and to keep semantic HTML, maintainable CSS and separate content from presentation.

## Exact prompt
Use a repository with meaningful commits. Include README.md and AGENTS.md or an equivalent instruction file describing scope, commands, conventions and acceptance criteria. Repository can be in GitHub or in a Vibe Coding platform. Inspect generated files and dependencies. Remove unused code, placeholder text, fabricated claims, exposed secrets and unnecessary packages. Use an AI coding assistant to generate a first version from your requirements and design. Save the exact initial prompt and the first usable output. Build semantic HTML, maintainable CSS and appropriate JavaScript or PHP. Keep content separate from presentation where practical.

## Complete response
The assistant set up the repository documentation, cleaned the generated files, saved the first-output evidence, and reviewed the HTML/CSS/JS for structure and separation of content from presentation. Visible chat text:

Repository: initialise a repo and commit in meaningful steps (template → requirements → design → implementation → testing → deployment) rather than one large commit. README.md should describe scope, how to run locally, folder structure, conventions and acceptance criteria. AGENTS.md should describe the agent's working rules: what it may change, how to run checks, coding conventions and the definition of done.

File and dependency inspection: no build step and no package manager were needed for a static site, so there were no `node_modules` or lockfile to trim. The inspection removed unused CSS rules, leftover `[placeholder]` text, any fabricated claim that could not be verified, and any exposed secret (there were none committed; the public email was assembled in `app.js` from two pieces rather than stored as a plain string).

First version and evidence: the exact initial prompt (requesting a template that follows every TSIS #01 requirement, with an explanation of the code) and the first usable output (the three-language static template) were saved under `docs/evidence/first_output/`, with the AI-evidence exchange recorded separately.

Code quality: `index.html` uses semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a skip link, labelled form inputs and `data-i18n` keys instead of hardcoded text; `styles.css` uses design tokens and responsive breakpoints; `app.js` keeps language switching, validation and the contact interaction in separate functions. Content lives in `i18n/*.json`, separate from presentation. The assistant noted the author must still review translations, remove any remaining placeholders and verify every claim before submission.

## Output used
README.md, AGENTS.md and the repository structure were used as the basis for the final repo; `docs/evidence/first_output/` holds the saved initial prompt and first usable output; the cleaned HTML/CSS/JS were carried into the implementation.

## Problems found
The generated template contained `[placeholder]` text in the three JSON files, a referenced but missing `img/photo.jpg`, and unused CSS rules; a README/AGENTS.md describing scope, commands, conventions and acceptance criteria did not exist yet; the first-output evidence had not been saved in a dedicated folder.

## Changes made
README.md and AGENTS.md were written with scope, run commands, conventions and acceptance criteria. Placeholder text was replaced with true content, the missing photo was added or the reference removed, and unused CSS was deleted. The exact initial prompt and first usable output were saved under `docs/evidence/first_output/`. Commits were split into meaningful steps. No exposed secrets were found; the public email remains assembled in `app.js` from two pieces.

## Verification sources
Inspected the repository file listing and the three JSON files for leftover placeholders; compared `index.html`/`styles.css`/`app.js` against the separation-of-content and semantic-HTML requirements; confirmed `docs/evidence/first_output/` contains the initial prompt and first usable output; checked the commit history for meaningful steps.
