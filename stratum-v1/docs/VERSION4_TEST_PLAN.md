# Version 4 test plan (stub)

Status: planning only. No v4 product code is on this branch. The v1 suites and Docker harness in this tree are the executable baseline and must stay green.

Theme: **Agents with judgment** (H1 2028), from `../../STRATUM_V10_VISION.md`.

## Capabilities to add on this branch

- LLM specialist seats with tool use: simulator, pricing and documentation lookups.
- Structured debate protocol: claim, rebuttal and test rounds with a moderator verdict.
- Calibrated confidence per seat, per organization.
- StratumBench evaluation suite and per-finding citations.

## Test gates to implement

| Area | Test to add | Assertion |
|---|---|---|
| Evidence gate | A finding with no citation | Rejected as a hypothesis and excluded from the score |
| Tool use | Simulator, pricing and docs tools are called | Every tool call is recorded and linked from the finding |
| Debate | A contested high-severity finding | Up to three claim/rebuttal/test rounds run before the verdict |
| Moderator | A full council review | Seats are assigned, debate is summarized and a verdict is written |
| Citations | A finding cites a graph node, policy or twin run | Every citation resolves to a stored artifact |
| Calibration | Confidence is compared with historical acceptance | Reported confidence matches observed accuracy within tolerance |
| Benchmark | A prompt or model change | StratumBench precision and recall do not regress |
| Unknown nodes | A finding references a component not in the graph | Rejected, extending v1's LLM guardrail |
| Human approval | A high-severity auto-fix is proposed | A named human approver is required |
| Release gate | Acceptance falls below 45% or false positives exceed 10% | The release gate blocks the build |

The matching `it.todo` cases live in `packages/core/test/version4.contract.test.ts`. Replace each todo with a real test when its capability ships. Human approval remains the rule; agents propose, humans decide.
