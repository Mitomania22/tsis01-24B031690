# Requirements — TSIS #01 Personal Portfolio

## 1. Purpose and scope
A single-page, dependency-free personal portfolio in three languages (kk/ru/en),
deployed as static files on InfinityFree free hosting. No backend, no analytics,
no cookies.

## 2. Stakeholders
- Author/student — owns content, code and evidence
- Grader — checks requirements, tests, deployment, AI evidence
- Visitors — read the portfolio on desktop and phone, in three languages

## 3. Functional requirements
FR1 Single page with sections Home/About/Work/Skills/Contact, reachable from a sticky header. (T4-1)
FR2 All visible text in kk/ru/en dictionaries; missing keys fall back to English. (T5-1)
FR3 Language selection order: URL → saved → browser → English. (T5-2)
FR4 Switcher visible from every section; active language marked with aria-pressed. (T5-3)
FR5 Contact form validates name (2+), email (regex), message (10+) with localized errors, then opens mailto:. (T6-1)
FR6 Navigation links jump to the correct section IDs. (T6-2)

## 4. Non-functional requirements
NFR1 Responsive at 375 px and on a phone. (NFR-1)
NFR2 Keyboard accessibility: skip link, :focus-visible, labelled inputs, role="alert". (NFR-2)
NFR3 Dark mode via prefers-color-scheme with AA contrast. (NFR-3)
NFR4 Reduced-motion support. (NFR-4)
NFR5 Privacy: no phone/address/grades/IDs; only language in localStorage; no analytics/cookies. (NFR-5)
NFR6 HTTPS deployment on InfinityFree. (NFR-6)
NFR7 Privacy of content inventory. (NFR-7)
NFR8 Third-party licences recorded. (NFR-8)

## 5. Out of scope
Backend, accounts, database, analytics, payments.

## 6. Traceability
Every requirement in requirements.csv maps to at least one test in tests.csv.