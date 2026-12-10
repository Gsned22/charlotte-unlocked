# Assignments

## Assignment 01 — Static resource directory

**Status** — Active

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

## Planned assignments

These requirements and acceptance checks are provisional. Refine them using review evidence before activating each assignment.

| Assignment | Status | Requirement | Acceptance check |
| --- | --- | --- | --- |
| 02 | Planned | Add text search and category filtering. | Both controls work together. The count and empty state follow the visible results. |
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
