# Version 5 test plan (stub)

Status: planning only. No v5 product code is on this branch. The v1 suites and Docker harness in this tree are the executable baseline and must stay green.

Theme: **Design meets code** (H2 2028), from `../../STRATUM_V10_VISION.md`.

## Capabilities to add on this branch

- D2, PlantUML, C4 and OpenAPI dialects with round-trip-safe import and export.
- A GitHub/GitLab app for repository connection and pull-request checks.
- Architecture-as-code stored in repositories.
- CI checks that flag pull requests violating the approved design.
- ADR generation for approved change requests.

## Test gates to implement

| Area | Test to add | Assertion |
|---|---|---|
| D2 | A design round-trips through D2 | Components, edges and metadata survive unchanged |
| PlantUML | A design round-trips through PlantUML | Round-trip diff is empty |
| C4 | A C4 context and container view is imported | People, systems and containers map to graph nodes |
| OpenAPI | An OpenAPI document is imported | Services, endpoints and dependencies appear in the graph |
| GitHub app | A signed webhook is delivered | Signature is verified and the check run is updated |
| GitLab app | A merge-request webhook is delivered | Signature is verified and the check is updated |
| CI check | A PR adds an unapproved synchronous dependency | The check fails with a semantic design diff |
| Architecture-as-code | A repo file is the source of truth | Edits round-trip without overwriting unrelated nodes |
| ADR | An approved change request is merged | An ADR links evidence, decision and affected nodes |
| Permissions | The app is installed on a repository | Only the minimum requested scopes are used |

The matching `it.todo` cases live in `packages/core/test/version5.contract.test.ts`. Replace each todo with a real test when its capability ships. Repository connections are read/write only for design files and checks; no code is pushed directly.
