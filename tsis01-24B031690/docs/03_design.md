# Design

## Sitemap
Single page: Home, About, Work, Skills, Contact, Privacy (footer link).

## Low-fidelity wireframes
- Desktop: sticky header (brand, nav, language buttons) → hero → stacked sections → footer.
- Mobile (375 px): compact header (brand + menu/language) → sections stack → single-column form.
[you] Save real wireframe images in docs/diagrams/ (e.g. wireframe-desktop.png, wireframe-mobile.png).

## Diagrams (editable source)

### Use-case / sequence (Mermaid)
```mermaid
sequenceDiagram
    actor Visitor
    Visitor->>Browser: Open site
    Browser->>app.js: pickLang() (URL → saved → browser → en)
    app.js->>i18n: fetch xx.json
    i18n-->>app.js: dictionary (fallback en on error)
    app.js->>DOM: fill data-i18n, set <html lang>, title, meta
    Visitor->>Form: Submit contact
    app.js->>app.js: validate name/email/message (localized errors)
    app.js->>MailClient: mailto:
```

### Component (Mermaid)
```mermaid
graph TD
    HTML[index.html] --> CSS[styles.css]
    HTML --> JS[app.js]
    JS --> KK[i18n/kk.json]
    JS --> RU[i18n/ru.json]
    JS --> EN[i18n/en.json]
    JS --> LS[(localStorage: lang)]
    JS --> MAIL[mailto:]
```
Save these as `docs/diagrams/use-case.mmd` and `docs/diagrams/component.mmd` so they are editable.

## Architecture
Static, dependency-free single page, no backend. `index.html` = structure + English fallback;
`styles.css` = tokens + breakpoints (1180/900/640); `app.js` = language switching, validation,
contact; `i18n/*.json` = translations. Navigation uses section IDs. Storage = language in localStorage.

## Design decisions and trade-offs
1. Single page vs multi-page — simpler, switcher stays visible, no routing; less SEO-friendly, longer page.
2. JSON dictionaries vs hardcoded text — clean separation, easier translation; needs fetch (local server), missing keys fall back to English.
3. Vanilla JS vs framework — no build step, runs on InfinityFree as-is; state/DOM handled manually.
4. Reuse — fonts from Google Fonts (SIL OFL 1.1); code/illustrations original.

## Licences
[verify] List every reused component with its licence.