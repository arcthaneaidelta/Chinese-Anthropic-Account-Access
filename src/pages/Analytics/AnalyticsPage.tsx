import React, { useMemo, useState } from 'react';
import { Download, Search, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ENVIRONMENT_USAGE_BREAKDOWN,
  MODEL_USAGE_DISTRIBUTION,
  SEEDED_USAGE_90D,
} from '../../data/demoData';
import { InteractiveAreaChart } from '../../components/charts/InteractiveAreaChart';
import { downloadCsv, formatCurrency, formatNumber } from '../../utils/export';
import { useDemo } from '../../context/DemoContext';

const PAGE_SIZE = 10;

export const AnalyticsPage: React.FC = () => {
  const { addToast } = useDemo();

  const [range, setRange] = useState<'7d' | '30d' | '90d' | 'custom'>('30d');
  const [customStart, setCustomStart] = useState('2026-11-23');
  const [customEnd, setCustomEnd] = useState('2026-12-22');
  const [providerFilter, setProviderFilter] = useState('All');
  const [envFilter, setEnvFilter] = useState('All');
  const [tableSearch, setTableSearch] = useState('');
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    let base = SEEDED_USAGE_90D;
    if (range === '7d') base = SEEDED_USAGE_90D.slice(-7);
    else if (range === '30d') base = SEEDED_USAGE_90D.slice(-30);
    else if (range === 'custom') {
      base = SEEDED_USAGE_90D.filter((d) => d.date >= customStart && d.date <= customEnd);
    }

    return base.filter((d) => {
      const okProv = providerFilter === 'All' || d.provider === providerFilter;
      const okEnv = envFilter === 'All' || d.environment === envFilter;
      return okProv && okEnv;
    });
  }, [range, customStart, customEnd, providerFilter, envFilter]);

  const metrics = useMemo(() => {
    const total = filteredData.reduce((s, d) => s + d.requests, 0);
    const successful = filteredData.reduce((s, d) => s + d.successful, 0);
    const failed = filteredData.reduce((s, d) => s + d.failed, 0);
    const cost = Number(filteredData.reduce((s, d) => s + d.cost, 0).toFixed(2));
    const avg = filteredData.length ? Math.round(total / filteredData.length) : 0;
    return { total, successful, failed, cost, avg };
  }, [filteredData]);

  const tableRows = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    const reversed = [...filteredData].reverse();
    if (!q) return reversed;
    return reversed.filter(
      (r) =>
        r.date.includes(q) ||
        r.model.toLowerCase().includes(q) ||
        r.environment.toLowerCase().includes(q) ||
        r.provider.toLowerCase().includes(q)
    );
  }, [filteredData, tableSearch]);

  const totalPages = Math.max(1, Math.ceil(tableRows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedRows = tableRows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleExportCsv = () => {
    downloadCsv(
      `aether-usage-analytics-demo-${range}.csv`,
      ['Date', 'Provider', 'Model', 'Environment', 'Total Requests', 'Successful', 'Failed', 'Estimated Cost (USD)'],
      tableRows.map((r) => [
        r.date,
        r.provider,
        r.model,
        r.environment,
        r.requests,
        r.successful,
        r.failed,
        r.cost.toFixed(2),
      ])
    );
    addToast({
      title: 'CSV exported',
      description: `Downloaded ${tableRows.length} seeded demonstration analytics rows.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Usage &amp; Performance
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Inspect request throughput, model utilization, and environment cost distribution.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
        >
          <Download className="h-4 w-4 text-[#536B7B]" />
          Export CSV
        </button>
      </div>

      {/* Required Illustrative Disclaimer */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3.5 flex items-start gap-3 text-[13px] text-[var(--text-secondary)]">
        <Info className="h-4 w-4 text-[#B78A72] mt-0.5 shrink-0" />
        <span>All usage figures are illustrative and are not retrieved from Anthropic.</span>
      </div>

      {/* Filters Bar */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-4 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-0.5 text-[12.5px]">
          {(
            [
              ['7d', '7 days'],
              ['30d', '30 days'],
              ['90d', '90 days'],
              ['custom', 'Custom'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setRange(val);
                setPage(1);
              }}
              className={`rounded-[7px] px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                range === val
                  ? 'bg-[#273641] text-[#F5F4F0]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {range === 'custom' && (
          <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
            <input
              type="date"
              value={customStart}
              min="2026-09-24"
              max="2026-12-22"
              onChange={(e) => setCustomStart(e.target.value)}
              className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[var(--text-primary)]"
            />
            <span className="text-[var(--text-secondary)]">to</span>
            <input
              type="date"
              value={customEnd}
              min="2026-09-24"
              max="2026-12-22"
              onChange={(e) => setCustomEnd(e.target.value)}
              className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[var(--text-primary)]"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 ml-auto">
          <select
            value={providerFilter}
            onChange={(e) => {
              setProviderFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by provider"
            className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px] text-[var(--text-primary)]"
          >
            <option value="All">All Providers</option>
            <option value="Anthropic Claude">Anthropic Claude</option>
            <option value="Secondary Sandbox">Secondary Sandbox</option>
          </select>

          <select
            value={envFilter}
            onChange={(e) => {
              setEnvFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by environment"
            className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px] text-[var(--text-primary)]"
          >
            <option value="All">All Environments</option>
            <option value="Production Research">Production Research</option>
            <option value="Research Sandbox">Research Sandbox</option>
            <option value="Evaluation Pipeline">Evaluation Pipeline</option>
          </select>
        </div>
      </div>

      {/* 5 Main Analytics KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Requests', value: formatNumber(metrics.total), sub: `${filteredData.length} day window` },
          {
            label: 'Successful Requests',
            value: formatNumber(metrics.successful),
            sub: `${metrics.total ? ((metrics.successful / metrics.total) * 100).toFixed(2) : '0.00'}% completion`,
          },
          {
            label: 'Failed Requests',
            value: formatNumber(metrics.failed),
            sub: 'Simulated rate-limit / timeout',
          },
          {
            label: 'Estimated Expenditure',
            value: formatCurrency(metrics.cost),
            sub: 'Illustrative token model',
          },
          {
            label: 'Average Daily Volume',
            value: formatNumber(metrics.avg),
            sub: 'Requests per active day',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
          >
            <div className="text-[12px] text-[var(--text-secondary)]">{kpi.label}</div>
            <div className="mt-2 text-[24px] font-medium text-[var(--text-primary)] tabular-nums">
              {kpi.value}
            </div>
            <div className="mt-1 text-[11.5px] text-[var(--text-secondary)]">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts 1 & 2: Daily Volume + Daily Cost */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)] mb-1">
            Daily Request Volume
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)] mb-4">
            Hover points to inspect daily requests and environment attribution
          </p>
          <InteractiveAreaChart data={filteredData} metric="requests" strokeColor="#536B7B" />
        </div>

        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)] mb-1">
            Estimated Daily API Expenditure
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)] mb-4">
            Illustrative daily spend curve across active demonstration windows
          </p>
          <InteractiveAreaChart data={filteredData} metric="cost" strokeColor="#B78A72" />
        </div>
      </div>

      {/* Charts 3 & 4: Model Distribution + Environment Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
              Model Usage Distribution
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)]">
              30-day illustrative share by Anthropic model family
            </p>
          </div>
          <div className="space-y-4">
            {MODEL_USAGE_DISTRIBUTION.map((item) => (
              <div key={item.model} className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[var(--text-primary)]">{item.model}</span>
                  <span className="tabular-nums text-[var(--text-secondary)]">
                    {formatNumber(item.requests)} req · {formatCurrency(item.cost)} ({item.share}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.share}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
              Environment Usage Breakdown
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)]">
              Allocation across isolated enterprise demonstration workspaces
            </p>
          </div>
          <div className="space-y-4">
            {ENVIRONMENT_USAGE_BREAKDOWN.map((item) => (
              <div key={item.environment} className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[var(--text-primary)]">{item.environment}</span>
                  <span className="tabular-nums text-[var(--text-secondary)]">
                    {formatNumber(item.requests)} req · {formatCurrency(item.cost)} ({item.share}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.share}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Paginated Usage Table */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-secondary)]" />
            <input
              type="search"
              value={tableSearch}
              onChange={(e) => {
                setTableSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search date, model, environment..."
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] pl-9 pr-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
            />
          </div>
          <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">
            {tableRows.length} daily records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[700px]">
            <thead className="bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium">Model</th>
                <th className="px-4 py-3 font-medium">Environment</th>
                <th className="px-4 py-3 font-medium text-right">Requests</th>
                <th className="px-5 py-3 font-medium text-right">Estimated Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] tabular-nums">
              {pagedRows.map((row) => (
                <tr key={row.date} className="compact-row hover:bg-[var(--surface-subtle)]/70">
                  <td className="px-5 py-3 font-medium text-[var(--text-primary)]">{row.date}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{row.provider}</td>
                  <td className="px-4 py-3 text-[var(--text-primary)]">{row.model}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{row.environment}</td>
                  <td className="px-4 py-3 text-right text-[var(--text-primary)]">
                    {formatNumber(row.requests)}
                  </td>
                  <td className="px-5 py-3 text-right font-medium text-[#536B7B] dark:text-[#A4BAC8]">
                    {formatCurrency(row.cost)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[12.5px] text-[var(--text-secondary)]">
          <span className="tabular-nums">
            Page {safePage} of {totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border-subtle)] px-2.5 py-1.5 text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border-subtle)] px-2.5 py-1.5 text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
