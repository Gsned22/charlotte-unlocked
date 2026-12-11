# Review log

Append a dated entry for each review, including follow-ups.

## R01 — 2026-12-10 — Assignment 01 progress review

- **Snapshot** — Working tree based on `f87dc82`. Inspected `src/App.tsx`, `src/components/resourceCard.tsx`, `src/types/resource.ts`, and the app styles.
- **Verification** — Lint passed. The app TypeScript check reported TS6133 for the unused `Resource` import. Viewport and keyboard behavior remain unverified.
- **Findings** — Six hand-written card instances pass distinct IDs and descriptions. The shared card displays category, description, cost, and placeholder website text. Remaining work includes named resource records with real URLs, one shared data and props type, list rendering with keys on the mapped cards, a derived visible count, descriptive links, and responsive verification.
- **Evidence** — `src/App.tsx:13` shows JSX composition and props passed to a reusable component. `src/components/resourceCard.tsx:10` shows the component consuming typed props. The learner’s explanation and independent implementation were not assessed. Evidence recorded in the tracker with levels unchanged.
- **Outcome** — Assignment 01 remains active. Next, consolidate the type and move the six entries into a typed dataset.

## R02 — 2026-12-10 — Assignment 01 follow-up

- **Snapshot** — Working tree based on `f87dc82`. Inspected the page, card, resource type, dataset, and styles.
- **Verification** — TypeScript passed. Lint reported a setter reference before declaration and an unnecessary effect dependency in the count logic. Viewport and keyboard behavior were not checked in a browser.
- **Progress** — The learner wired the assistant-prepared dataset into `App.tsx:13` and renders a reusable card for each record. A visible count and anchor elements are present.
- **Remaining** — Put stable keys on mapped cards, derive the count during render, share the resource type with card props, add names and real URLs, use descriptive link text, and verify narrow and wide layouts and keyboard access.
- **Outcome** — Assignment 01 remains active. Tracker evidence updated without changing mastery levels.

## R03 — 2026-12-10 — Assignment 01 follow-up

- **Snapshot** — Working tree based on `f87dc82`. Inspected the saved page and card.
- **Verification** — TypeScript passed. Lint still reports one count effect error and one dependency warning. Browser viewport and keyboard checks are pending.
- **Evidence** — The learner placed the stable ID on each mapped card in `src/App.tsx:17` and reused the dataset's `Resource` type in `src/components/resourceCard.tsx:3`. The card renders assistant-supplied resource names as descriptive external links.
- **Outcome** — Assignment 01 remains active. Derive the count directly and verify responsive layout and keyboard access. Tracker evidence updated with levels unchanged.

## R04 — 2026-12-10 — Assignment 01 completion review

- **Verification** — The saved page reads the resource count from the same data it maps into cards. TypeScript and lint pass. The learner reported keyboard focus and link activation working. Source inspection shows a fluid page container and cards in normal flow without fixed widths. Exact viewport sizes and browser layout were not independently verified.
- **Outcome** — Assignment 01 marked complete based on the source and learner checks. Assignment 02 remains planned. Updated count evidence without changing mastery levels.

## Entry template

- **Review ID, date, and assignment**
- **Revision and source inspected**
- **Acceptance criteria checked and verification results**
- **Findings and follow-up actions**
- **Demonstrated knowledge and supporting evidence**
- **Tracker changes and assignment outcome**
