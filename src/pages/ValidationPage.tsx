import { AlertTriangle, CheckCircle2, Database, FileWarning } from 'lucide-react';
import type {
  DatasetScenario,
  PageRoute,
  ProcessedDataset,
  ThemeMode,
} from '../types';
import { ThemeSwitch } from '../components/PreferenceControls';

interface ValidationPageProps {
  dataset: ProcessedDataset;
  scenario: DatasetScenario;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onScenarioChange: (scenario: DatasetScenario) => void;
  onNavigate: (page: PageRoute) => void;
}

const SCENARIO_OPTIONS: Array<{
  id: DatasetScenario;
  title: string;
  description: string;
  expected: string;
}> = [
  {
    id: 'normal',
    title: 'Test 01 · Normal Input',
    description: '24 valid synthetic practice records with all 5 required fields.',
    expected: '24 accepted, 0 rejected, full catalogue search & booking active.',
  },
  {
    id: 'empty',
    title: 'Test 02 · Empty Input',
    description: '0 service records supplied to verify graceful empty-state behavior.',
    expected: 'No crash, no fabricated services, navigation remains usable.',
  },
  {
    id: 'invalid',
    title: 'Test 03 · Invalid Input',
    description: '6 valid records mixed with 5 malformed records (negative duration, duplicate ID, non-numeric price, blank slot, blank name).',
    expected: '5 faulty records flagged & rejected; 6 valid records remain accessible.',
  },
];

export function ValidationPage({
  dataset,
  scenario,
  themeMode,
  onThemeChange,
  onScenarioChange,
  onNavigate,
}: ValidationPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-6 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Data Validation Lab
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Switch between the three SWYNEX Task 01 validation scenarios to verify live how the portal processes normal, empty, and invalid datasets without silently modifying bad records.
          </p>
        </div>

        <ThemeSwitch value={themeMode} onChange={onThemeChange} compact />
      </div>

      {/* Scenario Selector */}
      <section aria-label="Dataset validation scenarios" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SCENARIO_OPTIONS.map((opt) => {
          const active = scenario === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onScenarioChange(opt.id)}
              aria-pressed={active}
              className={`text-left rounded-xl p-5 border transition-colors cursor-pointer space-y-2 ${
                active
                  ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-700 dark:border-blue-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-50">
                  {opt.title}
                </span>
                {active && (
                  <span className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                    Active
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {opt.description}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500 pt-1">
                Expected: {opt.expected}
              </p>
            </button>
          );
        })}
      </section>

      {/* Pipeline Summary */}
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Records Received</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
            {dataset.totalReceived}
          </dd>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Valid &amp; Loaded</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">
            {dataset.validRecords.length}
          </dd>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Rejected</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-red-700 dark:text-red-400 mt-1">
            {dataset.rejectedRecords.length}
          </dd>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <dt className="text-xs text-slate-500 dark:text-slate-400">Issues Flagged</dt>
          <dd className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
            {dataset.issues.length}
          </dd>
        </div>
      </dl>

      {/* Active Dataset Log */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
            Validation Output Log
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer self-start"
          >
            Inspect Live Catalogue
          </button>
        </div>

        {dataset.issues.length === 0 ? (
          <div className="flex items-start gap-3 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                All {dataset.validRecords.length} practice records passed validation checks
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Verified unique service_id values, non-empty names, positive integer duration_min, numeric non-negative price, and valid available_slot time formatting.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Row</th>
                    <th className="py-3 px-4 font-semibold">Service ID</th>
                    <th className="py-3 px-4 font-semibold">Field</th>
                    <th className="py-3 px-4 font-semibold">Code</th>
                    <th className="py-3 px-4 font-semibold">Message</th>
                    <th className="py-3 px-4 font-semibold">Raw Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {dataset.issues.map((issue, idx) => (
                    <tr key={`${issue.rowIndex}-${issue.code}-${idx}`} className="align-top">
                      <td className="py-3 px-4 font-mono tabular-nums text-xs text-slate-700 dark:text-slate-300">
                        {issue.rowIndex || '—'}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {issue.service_id}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {issue.field}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-mono font-semibold ${
                            issue.severity === 'error'
                              ? 'text-red-700 dark:text-red-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {issue.severity === 'error' ? (
                            <FileWarning className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {issue.code}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 dark:text-slate-300 max-w-sm">
                        {issue.message}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {issue.rawValue || '(blank)'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Schema Reference */}
      <section className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            Enforced 5-Field Schema Rules
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
          {[
            { field: 'service_id', rule: 'Required, unique non-empty identifier (e.g. SRV-001).' },
            { field: 'name', rule: 'Required, non-empty descriptive service label.' },
            { field: 'duration_min', rule: 'Required positive integer in minutes (> 0).' },
            { field: 'price', rule: 'Required finite number ≥ 0 (no currency assumed in raw source).' },
            { field: 'available_slot', rule: 'Required valid appointment time (e.g. 09:30 AM).' },
          ].map((item) => (
            <div
              key={item.field}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-1.5"
            >
              <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                {item.field}
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.rule}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
