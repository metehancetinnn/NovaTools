import assert from 'node:assert/strict';
import { parseAuditResult, policyBlockers } from '../scripts/audit-dependencies.mjs';

function report(entries = {}) {
  const totals = { info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: 0 };
  const vulnerabilities = Object.fromEntries(Object.entries(entries).map(([name, severity]) => {
    totals[severity] += 1;
    totals.total += 1;
    return [name, { name, severity }];
  }));
  return { auditReportVersion: 2, vulnerabilities, metadata: { vulnerabilities: totals } };
}
const result = (data, status = 0, extra = {}) => ({ status, signal: null, stdout: JSON.stringify(data), ...extra });

assert.deepEqual(parseAuditResult(result(report())), report());
assert.deepEqual(parseAuditResult(result(report({ warning: 'moderate' }), 1)), report({ warning: 'moderate' }));

assert.throws(() => parseAuditResult(result({ error: { code: 'EAUDITNOAUDIT' } }, 1)), /supported report/);
assert.throws(() => parseAuditResult(result({}, 0)), /supported report/);
assert.throws(() => parseAuditResult(result({ auditReportVersion: 2 }, 0)), /missing/);
assert.throws(() => parseAuditResult(result({ ...report(), vulnerabilities: [] })), /missing/);
assert.throws(() => parseAuditResult(result(report(), 1)), /without findings/);
assert.throws(() => parseAuditResult(result(report(), 2)), /report status/);
assert.throws(() => parseAuditResult(result(report(), null, { signal: 'SIGTERM' })), /report status/);
assert.throws(() => parseAuditResult(result(report(), null, { error: new Error('ENOENT') })), /could not run/);
assert.throws(() => parseAuditResult(result(report(), 0, { stdout: '', stderr: JSON.stringify(report()) })), /no JSON report/);
assert.throws(() => parseAuditResult(result(report(), 0, { stdout: 'not json' })), /invalid JSON/);
assert.throws(() => parseAuditResult(result(report({ test: 'unknown' }))), /invalid advisory/);

const inconsistent = report({ expected: 'high' });
delete inconsistent.vulnerabilities.expected;
assert.throws(() => parseAuditResult(result(inconsistent)), /totals do not match/);
const inconsistentSeverity = report({ a: 'critical' });
inconsistentSeverity.metadata.vulnerabilities.critical = 0;
inconsistentSeverity.metadata.vulnerabilities.moderate = 1;
assert.throws(() => parseAuditResult(result(inconsistentSeverity)), /totals do not match/);

const production = parseAuditResult(result(report({ prodCritical: 'critical', prodHigh: 'high', prodModerate: 'moderate' }), 1));
const full = parseAuditResult(result(report({ prodCritical: 'critical', prodHigh: 'high', prodModerate: 'moderate', devCritical: 'critical', devHigh: 'high' }), 1));
const { productionBlockers, devCritical } = policyBlockers(production, full);
assert.deepEqual(productionBlockers.map(({ name }) => name), ['prodCritical', 'prodHigh']);
assert.deepEqual(devCritical.map(({ name }) => name), ['devCritical']);

console.log('dependency audit contract: pass');
