# Version 7 test plan (stub)

Status: planning only. No v7 product code is on this branch. The v1 suites and Docker harness in this tree are the executable baseline and must stay green.

Theme: **Governance** (H2 2029), from `../../STRATUM_V10_VISION.md`.

## Capabilities to add on this branch

- Policy-as-code engine for CEL and Rego.
- Compliance packs for SOC 2, ISO 27001, HIPAA, PCI DSS, GDPR and India DPDP.
- Approval workflows with required approvers by risk tier.
- Immutable audit log of design changes, agent actions, approvals and exports.
- Searchable architecture inventory with owners and dependencies.

## Test gates to implement

| Area | Test to add | Assertion |
|---|---|---|
| CEL policy | A graph is evaluated against a CEL rule | Pass/fail includes the matched evidence |
| Rego policy | A graph is evaluated against a Rego rule | Pass/fail includes the matched evidence |
| Fail closed | A policy has a syntax error or unknown function | Evaluation is denied, not silently allowed |
| Compliance packs | Each pack is run against a sample graph | Controls map to checks for SOC 2, ISO 27001, HIPAA, PCI DSS, GDPR and DPDP |
| Evidence export | An audit export is requested | The bundle is reproducible and auditor-ready |
| Risk tiers | A high-risk change is submitted | The configured named approvers are required |
| Approval gate | A high-risk change lacks an approver | Merge and export are blocked |
| Audit log | A design, agent action, approval and export occur | Each is appended with actor, time and evidence |
| Tamper evidence | An audit entry is altered | Verification detects the change |
| Inventory | A service is searched by owner or dependency | Results include owner, dependencies and data flows |

The matching `it.todo` cases live in `packages/core/test/version7.contract.test.ts`. Replace each todo with a real test when its capability ships. Governance is deny-by-default; agents cannot approve their own changes.
