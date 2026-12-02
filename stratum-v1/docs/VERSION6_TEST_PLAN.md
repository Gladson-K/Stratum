# Version 6 test plan (stub)

Status: planning only. No v6 product code is on this branch. The v1 suites and Docker harness in this tree are the executable baseline and must stay green.

Theme: **Reality sync** (H1 2029), from `../../STRATUM_V10_VISION.md`.

## Capabilities to add on this branch

- Read-only cloud import for AWS, GCP, Azure and Kubernetes.
- Drift detection between the approved design and live state.
- OpenTelemetry service-map import.
- Trace replay into the simulator at 1x, 3x and 10x.

## Test gates to implement

| Area | Test to add | Assertion |
|---|---|---|
| AWS import | A read-only AWS account is imported | Resources map to graph nodes without write calls |
| GCP import | A read-only GCP project is imported | Resources map to graph nodes without write calls |
| Azure import | A read-only Azure subscription is imported | Resources map to graph nodes without write calls |
| Kubernetes | A cluster is imported | Workloads, services and ingress map to graph nodes |
| Read-only | An importer is given write-capable credentials | Mutating API calls are refused |
| Drift | Live state differs from the approved design | Drift is classified as expected, benign or violation |
| OTel map | A trace set is imported | Service-map edges and latency match the source |
| Replay | Traces are replayed at 1x, 3x and 10x | Traffic scales correctly and results are seeded |
| Idempotence | The same environment is imported twice | No duplicate nodes and provenance is retained |
| Credentials | An import fails partway | No secrets reach the graph or logs and a partial report is returned |

The matching `it.todo` cases live in `packages/core/test/version6.contract.test.ts`. Replace each todo with a real test when its capability ships. Import is read-only; no cloud or cluster mutation is permitted.
