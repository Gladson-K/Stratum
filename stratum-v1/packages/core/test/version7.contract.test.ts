import { describe, it } from 'vitest';

describe('v7 governance contracts (planned)', () => {
  it.todo('evaluates a CEL policy against the graph with matched evidence');
  it.todo('evaluates a Rego policy against the graph with matched evidence');
  it.todo('denies evaluation when a policy has a syntax error or unknown function');
  it.todo('maps SOC 2, ISO 27001, HIPAA, PCI DSS, GDPR and DPDP controls to checks');
  it.todo('exports a reproducible, auditor-ready evidence bundle');
  it.todo('requires configured named approvers for a high-risk change');
  it.todo('blocks merge and export when a high-risk change lacks an approver');
  it.todo('appends design, agent, approval and export events to the audit log');
  it.todo('detects tampering with an audit-log entry');
  it.todo('searches architecture inventory by owner or dependency with data flows');
});
