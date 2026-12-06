---
id: 6
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Not independently verified; confirm from the original conversation if visible
stage: review
---
## Prompt summary
Asked the AI to review the website code against requirements, security, accessibility, and maintainability. Required documenting at least 3 accepted suggestions, 1 corrected suggestion, and 1 rejected suggestion with reasons and evidence.

## Exact prompt
Ask an agent to review the code against requirements, security, accessibility and maintainability. Verify every important finding yourself. Document at least 3 accepted suggestions, 1 corrected suggestion and 1 rejected suggestion with your reasons and evidence.

## Complete response
The assistant reviewed `index.html`, `styles.css`, `app.js`, and the three `i18n/*.json` files. It verified security, accessibility, and maintainability, and provided the required suggestions. Visible chat text:

Review findings:
- Security: The `mailto:` email address is obfuscated in `app.js` (`['name', 'domain'].join('@')`), which prevents spam bots from scraping a plain-text address.
- Accessibility: The language switcher uses `aria-pressed`, the page has a skip link, and keyboard focus is visibly styled (`:focus-visible`), meeting accessibility standards.
- Maintainability: The JavaScript uses event delegation (`document.addEventListener('click', ...)`) for project cards and filters, making it easy to add new projects without writing new JS.

Documented suggestions:
- Accepted 1 (Security/Maintainability): Replace the corrupted dash character (`â€”`) in the email body string in `app.js` with a standard hyphen.
- Accepted 2 (Accessibility): Add a comment to the `.progress` scroll bar in `index.html` explaining it is purely decorative (`aria-hidden`), so future developers do not delete it.
- Accepted 3 (Accessibility/Design): Change the error message color in `styles.css` from `#c62828` to `#ff8a80` under `prefers-color-scheme: dark` to ensure the text meets WCAG AA contrast requirements against the dark background.
- Corrected (Maintainability): The AI suggested removing the `history.replaceState` URL update to rely only on `localStorage`. I rejected the removal, but corrected the code to ensure `history.replaceState` is only called *after* the translation dictionary successfully loads, keeping deep-linking intact.
- Rejected (Requirements): The AI suggested replacing `mailto:` with a third-party form API (like Formspree) to handle submissions more professionally. I rejected this because the assignment strictly requires no backend and no third-party tracking. The `mailto:` approach keeps the site static and privacy-compliant.

## Output used
The accepted suggestions were implemented in the source files. The documented review was saved to be included in the final report as evidence of AI collaboration and critical evaluation.

## Problems found
The AI's initial suggestion to use a third-party form API violated the project's strict "no backend, no tracking" requirement. Additionally, the AI correctly identified a text-encoding bug (the corrupted dash) and a potential dark-mode contrast issue with the error text.

## Changes made
1. Replaced `â€”` with `-` in `app.js`.
2. Added a maintainability comment to `.progress` in `index.html`.
3. Updated the `:root` variables in `styles.css` so `.err` uses `#ff8a80` in dark mode.
4. Adjusted `app.js` to call `history.replaceState` after the dictionary loads.

## Verification sources
Inspected the updated source files (`index.html`, `styles.css`, `app.js`). Tested the live site using Chrome DevTools to confirm the new error color has adequate contrast and that the email body generates correctly. Verified that no external network requests are made when the form is submitted.
