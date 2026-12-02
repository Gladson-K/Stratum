import { describe, it } from 'vitest';

describe('v6 reality-sync contracts (planned)', () => {
  it.todo('imports read-only AWS resources into graph nodes without write calls');
  it.todo('imports read-only GCP resources into graph nodes without write calls');
  it.todo('imports read-only Azure resources into graph nodes without write calls');
  it.todo('imports Kubernetes workloads, services and ingress into graph nodes');
  it.todo('refuses mutating API calls when given write-capable credentials');
  it.todo('classifies live-state drift as expected, benign or violation');
  it.todo('imports an OpenTelemetry service map with matching edges and latency');
  it.todo('replays traces at 1x, 3x and 10x with seeded, repeatable results');
  it.todo('imports the same environment twice without duplicate nodes');
  it.todo('keeps secrets out of graph and logs on a partial import failure');
});
