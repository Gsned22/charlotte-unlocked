# Assignments

## Assignment brief requirements

Include all five items in every future assignment brief before issuing it.

1. **Visual UI reference** — Embed or link to a screenshot, mockup, or wireframe showing the intended interface and relevant states. For a refactor, show the interface the learner should preserve. Keep implementation code out of the reference.
2. **Functional requirements** — Specify what the feature must do from the resident’s perspective.
3. **Acceptance criteria** — Define observable checks that determine whether the assignment is complete.
4. **Scope restrictions** — Identify what is out of scope and any constraints on dependencies or changes.
5. **Estimated development time** — Give an approximate range for the learner’s implementation and self-checks.

## Assignment 01 — Static resource directory

**Status** — Complete

Build a directory that lets residents scan six Charlotte resources and visit the organizations that provide them.

| Requirement | Acceptance criterion |
| --- | --- |
| Six static Charlotte resource records | The directory displays exactly six distinct resources. Each has a stable identifier, name, category, short description, and external URL. |
| TypeScript resource type | The resource data and card props use the same resource type. The project type-checks. |
| Reusable resource cards | Every record uses the same card component and displays its name, category, description, and link. |
| Dynamic list rendering | Cards are rendered from the dataset with stable keys. Adding or removing a record changes the rendered list without editing the card markup. |
| Resource count | A visible count is derived from the data and agrees with the rendered list. |
| External links | Each card has a descriptive, keyboard-reachable link to the corresponding resource page. |
| Responsive layout | At narrow and wide widths, cards remain readable and usable without horizontal page scrolling. |

For review, share the source and the viewport sizes checked. Be ready to explain the card boundary, key choice, and count derivation.

## Assignment 02 — Search and category filtering

**Status:** Active. Estimated learner time: 25–40 minutes.

Visual wireframe (preserve existing cards):

```text
Charlotte Unlocked
Explore public resources
Search [ library          ]
Category [ Education    v ]  [Clear filters]
Showing 2 of 6 resources
[ Library digital resources ]
[ Library maker experiences ]

No matches state: No resources found. [Clear filters]
```

Requirements and acceptance checks: case-insensitive text search across name and description; category selector with All and categories from the dataset; both filters combine; visible count matches filtered results and total stays six; empty state with clear/reset action; accessible labeled controls; preserve working resource links and stable keys. Test initial, search-only, category-only, combined, no-match and reset states. No Redux, Context, API, effects for derived filtering, or new dependencies. Push implementation and request mentor review. Revisit keys, derived data, rendering vs commit, controlled inputs and state ownership during review.

## Planned assignments

These are provisional planning entries. Use review evidence to develop each into a complete assignment brief before activation.

| Assignment | Status | Requirement | Acceptance check |
| --- | --- | --- | --- |
| 02 | Active | Add text search and category filtering. | Both controls work together. The count and empty state follow the visible results. |
| 03 | Planned | Save favorites and group resources into collections. | Resources can be added and removed without duplicate entries. |
| 04 | Planned | Persist saved resources and extract reusable hook logic. | Saved data survives refresh and invalid stored data has a recovery path. |
| 05 | Planned | Add a resource details route. | Direct navigation, refresh, and unknown resource IDs produce usable screens. |
| 06 | Planned | Share display preferences across views. | A preference change appears consistently in the views that use it. |
| 07 | Planned | Move appropriate shared client state into Redux Toolkit. | Existing behavior survives migration and selectors expose the required data. |
| 08 | Planned | Integrate a government data source. | The UI handles loading, success, empty data, and failure. Stale responses cannot replace newer results. |
| 09 | Planned | Manage server data and cache invalidation. | Repeated requests use the cache as intended and a freshness trigger updates affected results. |
| 10 | Planned | Profile and improve a measured bottleneck. | A repeatable before-and-after comparison supports the selected change. |
| 11 | Planned | Add an interactive map for resources with locations. | Selecting a mapped resource updates the corresponding directory selection. |
| 12 | Planned | Test key flows and improve accessibility and recovery. | Tests cover key behavior and a keyboard walkthrough verifies focus and recovery. |
| 13 | Planned | Apply modern React features where they fit a product flow. | The chosen flow demonstrates observable pending, success, and recovery behavior. |
| 14 | Planned | Deploy and practice explaining project decisions. | Production smoke checks pass and interview answers cite specific project evidence. |
