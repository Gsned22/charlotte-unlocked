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

## R05 — 2026-12-11 — Assignment 01 educational review

- Source reviewed: main tree 8f44b905452a26a70f939d4ce03b3245a6ff1134; App.tsx, components/resourceCard.tsx, types/resource.ts, data/resources.ts and CSS. No independent runtime or lint execution in this review; R04 reports passing checks.
- Learner answers: props and parent-triggered rendering correct; keys/reconciliation, derived values, render versus commit partially correct. Key is not a forwarded prop; redundant state risks inconsistency and extra updates; unmount means removal from the React tree. Explained these distinctions and rest/destructuring/spread trade-offs. No independent mastery inferred.
- Recommendations: destructure named props or accept props directly; prefer a narrow card interface when ID is unused; spread only when the interface intentionally matches data. Keep derived counts out of state. Starter CSS cleanup deferred.
- Outcome: educational review complete; advance to Assignment 02 with spaced retesting of keys, identity, derived values and render/commit. Props and parent-triggered rendering reach level 2; partial topics need further learning.

## Entry template

- **Review ID, date, and assignment**
- **Revision and source inspected**
- **Acceptance criteria checked and verification results**
- **Findings and follow-up actions**
- **Demonstrated knowledge and supporting evidence**
- **Tracker changes and assignment outcome**

## R06 — 2026-12-14 — Assignment 02 in-progress review

- Working tree over 65612b7, SHA-1 snapshots src/App.tsx b4e41730 and src/test/App.test.tsx 4e77aac5. Checked src/data/resources.ts and src/types/resource.ts. tsc -b reported six diagnostics. Focused Vitest count test failed before typing at the named searchbox query, with a controlled input warning and cleanup failure. Other criteria untested.
- App.tsx lines 9–15 type the entire hook pair as an array, losing element inference. Derive matches from the original typed data during render instead of duplicating state and returning a method as effect cleanup. Use matches for cards and visible count, preserving the original total (line 34). Remove unused setter and test describe import to clear unused declarations.
- Lines 39–43 mix controlled and uncontrolled props. Keep value/onChange, use placeholder for hints and a labeled search input for accessible role/name discovery.
- Search state wiring and assisted interaction test visible. Explanation pending about clearing a narrowed search. No mastery changes or advancement. Retry focused test after fixes.

## R07 — 2026-12-14 — Assignment 02 search follow-up

- Working tree over 65612b7, SHA-1 snapshots src/App.tsx 2303aab0 and src/test/App.test.tsx 4e77aac5. tsc -b reports implicit any (App line 10, receives a string) and unused describe (test line 3, remove). Focused Vitest count test still stops before typing. Use a labeled search input and placeholder to resolve role/name lookup and controlled input warning.
- Effect removed. App lines 8–19 discard the predicate result, read the prior render’s query and narrow previous results. Return a boolean for name or description and derive matches from original data each render so clearing restores cards. Use matches for visible count and original length for total (line 38).
- Next validate typing and clearing, explain state snapshots. Other criteria unverified. No new explanation evidence, mastery changes or advancement.

## R08 — 2026-12-14 — Assignment 02 search query

- Working tree over 65612b7, SHA-1 snapshots src/App.tsx 36ce5fad and src/test/App.test.tsx a5e07f98. tsc -b passed. Vitest App file reported 13 passes and one failure at line 15 before typing. Result count after typing remains unverified.
- App lines 42–48 expose an unnamed textbox. Use HTML type search for the implicit searchbox role and associate a visible label for the accessible name. HTML name identifies submitted form data.
- Lines 7–18 and 37 now derive cards and count from the same filtered array after coaching. Retry test and explain role versus accessible name. No independent explanation or mastery change. Assignment remains active.

## R09 — 2026-12-14 — Combined filter test design

- Static check over 65612b7, src/test/App.test.tsx a6844cd4 line 90 and src/data/resources.ts ef854a27 lines 15 and 31. Explore matches two descriptions, so expect two before choosing Education and only Maker Experiences afterward. Checking identity and count distinguishes the intersection from either filter alone.
- Observed use of awaited typing. Next exercise the separate category selector and explain why both constraints matter. No runtime check, mastery change or advancement.

## R10 — 2026-12-14 — Category work in progress

- Working tree over 65612b7, src/App.tsx 93c32ed0 and src/test/App.test.tsx cf0c5a52. tsc -b reports seven errors including unused test variables. Focused Vitest filtered-by-category case fails during render at App line 17 before selection.
- Lines 10–26 call a standalone function as an array method and restart from all resources. Chain filter predicates to preserve the intersection, treating All as unrestricted. Use unique category strings as option labels, keys and JSX values. Lines 68–78 send option elements to string state. A controlled single select matches the combobox test and yields one string.
- Test expectations need two links for Education or Explore alone and one for both. Verify initial options without a click. Next explain why All preserves text matches and retry. No independent explanation or mastery change. Assignment remains active.

## R11 — 2026-12-14 — Guided category correction

- Static read over 65612b7, src/App.tsx 3e9f5fd3 and src/test/App.test.tsx cf0c5a52. Invalid method call removed, but the standalone category function never affects the mapped array. Combine both predicates so count and cards agree. Select a single string from unique category options to match state and combobox semantics.
- Provided direct guidance for Explore plus Education. Learner implementation, runtime checks and explanation pending. No mastery change or advancement.

## R12 — 2026-12-14 — Assisted category implementation

- At learner request, assistant implemented filtering and tests over 65612b7 (src/App.tsx 079be45f, src/test/App.test.tsx 7a0adcfb). Replaced disconnected category logic with one intersection and a controlled single select so All preserves the query.
- Three category cases failed before implementation. TypeScript, lint and full Vitest passed after changes. Of 14 passing cases, four empty callbacks provide no unmatched or reset evidence. Those behaviors and learner explanation remain pending. No independent mastery change or advancement.

## R13 — 2026-12-14 — Assisted multiword search

- Working tree over 65612b7, src/App.tsx a96df154 and src/test/App.test.tsx ced9e94a. Assistant replaced contiguous phrase matching with every whitespace-separated term matching within the same resource across name, description and category. This allows reordered terms while preserving the category constraint.
- Focused test failed before changes. Afterward TypeScript, lint and all 15 Vitest cases passed, including reordered mixed-case terms, extra spaces, an incompatible term and clearing input. Four existing callbacks remain empty. No independent explanation or mastery change. Assignment remains active.

## R14 — 2026-12-14 — Multiword test coverage

- Working tree over 65612b7, src/App.tsx a96df154 and src/test/App.test.tsx 54bf6c96. Assistant added parameterized order and cross-field examples, whitespace, category retention and a zero-result count. Separate cases identify failing inputs. Empty callbacks counted as passing, so three pending message and reset cases now use test.todo.
- Vitest 17 passed, 3 todo. TypeScript, lint and diff checks passed. No application changes. Explain why every accepts an empty array and rejects terms spread across cards. No new learner evidence or advancement.

## R15 — 2026-12-15 — Assisted empty state and reset

- Working tree over 65612b7, src/App.tsx 39936c43 and src/test/App.test.tsx a8e92af1. Assistant replaced three TODOs and implemented the missing behavior at learner request. Resetting both controlled values restores the derived list and count without separate result state. Removed unnecessary form submission for live search.
- npm run test:run went from 17 passing and three new failures to 20 passing. Tests verify the message appears and disappears, search-only reset, and combined reset from zero to six. TypeScript, lint and diff checks passed. No browser layout or external link checks in this pass.
- No independent learner explanation or mastery change. Assignment 02 remains active pending explanation of controlled inputs, derived results, render/commit and stable keys. No advancement.

## R16 — 2026-12-15 — Assignment 03 filter extraction

- Waymark React base 6 records Assignment 02 complete with assistance and 03 active. Working tree over 8ee4bac. Inspected src/App.tsx (79aa1a3d, lines 11–29 and 57–63), src/components/searchBar.tsx (f0f55c43, lines 14–15) and categoryFilter.tsx (ae5a14fa, lines 12–13). Learner chose parent ownership and directed the test split. Assistant implemented it. Prior verification on this refactor passed 22 Vitest tests across three files, TypeScript and lint.
- Learner identified synchronization as a goal. The two filters vary independently. Keep one source of truth per value in App so each displayed control and the results agree after reset. Duplicating state in children would require coordinating updates. Next ask the learner to trace a reset through props. Partial explanation only, no mastery change or advancement.

## R17 — 2026-12-15 — Controlled search reset

- Rechecked R16 working-tree blobs src/App.tsx 79aa1a3d (14–17, 57) and src/components/searchBar.tsx f0f55c43 (14–15). Learner correctly connected the parent rerender to the new empty value. Make the value prop explicit in the explanation because a rerender with the same value preserves the text.
- Controlled inputs 0 to 1 for partial explanation after prompting. Ready to continue Assignment 03. Check the reverse path from typing to parent state before crediting a full explanation. No independent implementation assessed.

## R18 — 2026-12-15 — Search callback

- Rechecked src/App.tsx 79aa1a3d (11, 57) and src/components/searchBar.tsx f0f55c43 (14–15). Learner called the update “prop bubbling.” Use “callback prop” because SearchBar explicitly calls the setter supplied by App with the input text. Event bubbling describes how an event reaches ancestor handlers.
- Controlled inputs remains at 1. Check whether the learner can predict what happens if the callback is never called. Continue Assignment 03.

## R19 — 2026-12-15 — Input without a change handler

- Verified by source inspection against R18 blobs src/App.tsx (11, 15, 57) and src/components/searchBar.tsx (14–15). Learner correctly predicted that typing would stop updating parent state, but classified the field as uncontrolled. Its string value prop still controls the text. Keep the callback for editable search so typing updates the same state used for filtering.
- Controlled inputs stays at 1. Uncontrolled inputs moves from 0 (untested) to 1 (needs learning). Next check who owns the displayed text when only defaultValue is supplied. Continue Assignment 03.

## R20 — 2026-12-15 — Reset with defaultValue

- Inspected unchanged R19 blobs src/App.tsx (11–20, 57–63) and src/components/searchBar.tsx (14–15). Learner correctly predicted the uncontrolled field would retain typed text. The effect on results was unspecified. With defaultValue and the existing callback, App still resets both filters and restores all six results. Keep value so the field reflects the same state as the results.
- No level change. Continue Assignment 03 and revisit ownership when a filtered card unmounts.

## R21 — 2026-12-15 — Assignment 03 design review

- Inspected working tree over 8ee4bac, src/App.tsx d668967d, src/components/resourceCard.tsx 73741a1e and src/components/reusable/categoryFilter.tsx 1039d90b against Waymark cu-03 revision 1. Design only. No feature tests run.
- Learner proposed reusable summaries and buttons, App ownership, a possible hash and per-filter checks. Reuse the existing configurable select for the four views. Derive totals from all memberships to include hidden resources. Recommend sets of stable IDs for unique, independent membership. Add interaction scenarios because isolated filters cannot establish preservation across unmounts.
- Ready to refine design. Ask learner to trace hiding and restoring a saved resource and specify expected counts. No mastery change pending explanation and implementation evidence.
