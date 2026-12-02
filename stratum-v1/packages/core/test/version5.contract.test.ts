import { describe, it } from 'vitest';

describe('v5 design-meets-code contracts (planned)', () => {
  it.todo('round-trips components, edges and metadata through D2 without loss');
  it.todo('round-trips a design through PlantUML with an empty diff');
  it.todo('maps C4 context and container views to graph nodes');
  it.todo('imports OpenAPI services, endpoints and dependencies into the graph');
  it.todo('verifies a GitHub webhook signature before updating the check run');
  it.todo('verifies a GitLab webhook signature before updating the merge-request check');
  it.todo('fails a PR check that adds an unapproved synchronous dependency');
  it.todo('round-trips a repo architecture-as-code file without overwriting unrelated nodes');
  it.todo('generates an ADR with evidence and affected nodes for an approved change');
  it.todo('requests only minimum repository scopes when the app is installed');
});
