#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const severityLevels = ['info', 'low', 'moderate', 'high', 'critical'];
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export function parseAuditResult(result) {
  if (result.error) throw new Error('npm audit could not run');
  if (result.signal || ![0, 1].includes(result.status)) {
    throw new Error('npm audit did not finish with a report status (0 or 1)');
  }
  const raw = result.stdout?.trim();
  if (!raw) throw new Error('npm audit returned no JSON report on stdout');

  let report;
  try {
    report = JSON.parse(raw);
  } catch {
    throw new Error('npm audit returned invalid JSON output');
  }
  if (!isRecord(report) || Object.hasOwn(report, 'error') || report.auditReportVersion !== 2) {
    throw new Error('npm audit did not return a supported report');
  }

  const counts = report.metadata?.vulnerabilities;
  if (!isRecord(report.vulnerabilities) || !isRecord(counts)) {
    throw new Error('npm audit report is missing its vulnerabilities or totals');
  }
  const actual = Object.fromEntries(severityLevels.map((severity) => [severity, 0]));
  const entries = Object.entries(report.vulnerabilities);
  for (const [name, item] of entries) {
    if (!name || !isRecord(item) || !severityLevels.includes(item.severity)) {
      throw new Error('npm audit report contains an invalid advisory entry');
    }
    actual[item.severity] += 1;
  }
  if (counts.total !== entries.length || severityLevels.some((severity) => counts[severity] !== actual[severity])) {
    throw new Error('npm audit report totals do not match its advisory entries');
  }
  // npm uses status 1 for findings. A status of 1 with no findings is instead
  // an unsuccessful audit and cannot be interpreted as a clean report.
  if (result.status === 1 && entries.length === 0) {
    throw new Error('npm audit returned a failure status without findings');
  }
  return report;
}

function runAudit(extraArgs = []) {
  const npmCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  const command = existsSync(npmCli)
    ? process.execPath
    : (process.platform === 'win32' ? 'cmd.exe' : 'npm');
  const args = existsSync(npmCli)
    ? [npmCli, 'audit', '--json', ...extraArgs]
    : (process.platform === 'win32'
      ? ['/d', '/s', '/c', 'npm.cmd', 'audit', '--json', ...extraArgs]
      : ['audit', '--json', ...extraArgs]);

  const result = spawnSync(command, args, {
    cwd: process.cwd(),
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
    timeout: 120_000
  });

  return parseAuditResult(result);
}

function severityRank(severity) {
  return { low: 1, moderate: 2, high: 3, critical: 4 }[String(severity || '').toLowerCase()] || 0;
}

function collect(report, minimumSeverity) {
  const minimum = severityRank(minimumSeverity);
  return Object.entries(report?.vulnerabilities || {})
    .map(([name, details]) => ({ ...details, name }))
    .filter((item) => severityRank(item.severity) >= minimum)
    .sort((a, b) => severityRank(b.severity) - severityRank(a.severity) || a.name.localeCompare(b.name));
}

function fixDescription(fixAvailable) {
  if (fixAvailable === true) return 'available';
  if (!fixAvailable) return 'none';
  if (typeof fixAvailable === 'object') {
    const target = [fixAvailable.name, fixAvailable.version].filter(Boolean).join('@');
    return `${target || 'available'}${fixAvailable.isSemVerMajor ? ' (major)' : ''}`;
  }
  return String(fixAvailable);
}

function annotation(scope, item) {
  const message = [
    `scope=${scope}`,
    `package=${item.name}`,
    `severity=${item.severity}`,
    `direct=${Boolean(item.isDirect)}`,
    `range=${item.range || 'unknown'}`,
    `fix=${fixDescription(item.fixAvailable)}`
  ].join(', ');
  console.error(`::error title=Dependency audit::${message}`);
}

export function policyBlockers(productionReport, fullReport) {
  const productionBlockers = collect(productionReport, 'high');
  const allCritical = collect(fullReport, 'critical');
  const productionNames = new Set(productionBlockers.map((item) => item.name));
  return { productionBlockers, devCritical: allCritical.filter((item) => !productionNames.has(item.name)) };
}

function main() {
  let productionReport;
  let fullReport;
  try {
    productionReport = runAudit(['--omit=dev']);
    fullReport = runAudit();
  } catch (error) {
    console.error('Dependency audit: FAIL (could not verify npm advisory data: ' + error.message + ')');
    return 1;
  }
  const { productionBlockers, devCritical } = policyBlockers(productionReport, fullReport);

  for (const item of productionBlockers) annotation('production', item);
  for (const item of devCritical) annotation('dev-or-build', item);

  if (productionBlockers.length || devCritical.length) {
    console.error(`Dependency audit: FAIL (${productionBlockers.length} production high/critical, ${devCritical.length} dev/build critical)`);
    return 1;
  }

  const totals = fullReport.metadata.vulnerabilities;
  console.log(`Dependency audit: PASS (production high/critical=0, all critical=0; npm totals=${JSON.stringify(totals)})`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  process.exitCode = main();
}
