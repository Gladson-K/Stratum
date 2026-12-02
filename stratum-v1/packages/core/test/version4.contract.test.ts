import { describe, it } from 'vitest';

describe('v4 agent-judgment contracts (planned)', () => {
  it.todo('rejects a finding with no citation and excludes it from the score');
  it.todo('records simulator, pricing and documentation tool calls and links them to findings');
  it.todo('runs up to three claim/rebuttal/test rounds for a contested finding');
  it.todo('assigns seats and writes a moderator verdict for a full council review');
  it.todo('resolves every per-finding citation to a stored graph, policy or twin artifact');
  it.todo('calibrates reported confidence against historical acceptance within tolerance');
  it.todo('keeps StratumBench precision and recall from regressing on prompt or model changes');
  it.todo('rejects findings that reference components missing from the graph');
  it.todo('requires a named human approver before applying a high-severity fix');
  it.todo('blocks release when acceptance is below 45% or false positives exceed 10%');
});
