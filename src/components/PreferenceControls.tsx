import { Monitor, Moon, Sun } from 'lucide-react';
import type { CurrencyCode, ThemeMode } from '../types';
import { CURRENCY_ORDER } from '../utils/currency';

interface ThemeSwitchProps {
  value: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  compact?: boolean;
}

const THEME_OPTIONS: Array<{
  mode: ThemeMode;
  label: string;
  Icon: typeof Monitor;
}> = [
  { mode: 'system', label: 'System', Icon: Monitor },
  { mode: 'light', label: 'Light', Icon: Sun },
  { mode: 'dark', label: 'Dark', Icon: Moon },
];

export function ThemeSwitch({ value, onChange, compact = false }: ThemeSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Color theme mode"
      className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
    >
      {THEME_OPTIONS.map(({ mode, label, Icon }) => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            aria-label={`Use ${label.toLowerCase()} theme`}
            className={`inline-flex items-center gap-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compact ? 'px-2.5 py-1.5 min-h-[34px]' : 'px-3 py-1.5 min-h-[34px]'
            } ${
              active
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

interface CurrencySwitchProps {
  value: CurrencyCode;
  onChange: (code: CurrencyCode) => void;
  compact?: boolean;
}

export function CurrencySwitch({ value, onChange, compact = false }: CurrencySwitchProps) {
  return (
    <div
      role="group"
      aria-label="Display currency"
      className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
    >
      {CURRENCY_ORDER.map((code) => {
        const active = value === code;
        const displayLabel = code === 'RAW' ? 'Raw' : code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={active}
            aria-label={`Display prices in ${code === 'RAW' ? 'raw source units' : code}`}
            className={`rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compact ? 'px-2.5 py-1.5 min-h-[34px]' : 'px-3 py-1.5 min-h-[34px]'
            } ${
              active
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {displayLabel}
          </button>
        );
      })}
    </div>
  );
}
