import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Layers,
  Activity,
  DollarSign,
  KeyRound,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { MODEL_USAGE_DISTRIBUTION, SEEDED_USAGE_90D } from '../../data/demoData';
import { InteractiveAreaChart } from '../../components/charts/InteractiveAreaChart';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Drawer } from '../../components/modals/Drawer';
import type { AuditLogEntry } from '../../types';
import { formatCurrency, formatNumber } from '../../utils/export';

export const DashboardOverviewPage: React.FC = () => {
  const {
    providers,
    credentials,
    securityEvents,
    securityControls,
    auditLogs,
    hasLoadedDashboardOnce,
    markDashboardLoaded,
    settings,
  } = useDemo();

  const [loading, setLoading] = useState(!hasLoadedDashboardOnce);
  const [range, setRange] = useState<'7d' | '30d' | '90d'>(settings.preferences.analyticsPeriod);
  const [chartMetric, setChartMetric] = useState<'requests' | 'cost'>('requests');
  const [selectedActivity, setSelectedActivity] = useState<AuditLogEntry | null>(null);

  useEffect(() => {
    if (hasLoadedDashboardOnce) return;
    const t = setTimeout(() => {
      setLoading(false);
      markDashboardLoaded();
    }, 360);
    return () => clearTimeout(t);
  }, [hasLoadedDashboardOnce, markDashboardLoaded]);

  const anthropic = providers.find((p) => p.id === 'anthropic-claude') ?? providers[0];
  const activeCredsCount = credentials.filter((c) => c.status !== 'Revoked').length;
  const openSecEvents = securityEvents.filter((e) => e.severity !== 'Informational').length;

  const chartData = useMemo(() => {
    const count = range === '7d' ? 7 : range === '90d' ? 90 : 30;
    return SEEDED_USAGE_90D.slice(-count);
  }, [range]);

  const periodRequests = useMemo(
    () => chartData.reduce((sum, p) => sum + p.requests, 0),
    [chartData]
  );
  const periodCost = useMemo(
    () => Number(chartData.reduce((sum, p) => sum + p.cost, 0).toFixed(2)),
    [chartData]
  );

  // 30d default matches PRD exact figures: 128,450 and $1,284.60
  const summaryMetrics = [
    {
      title: 'Configured Providers',
      value: '01',
      delta: 'Anthropic Claude pathway',
      context: 'Primary integration target (demo)',
      icon: Layers,
      to: '/app/integrations',
    },
    {
      title: 'API Requests',
      value: formatNumber(periodRequests),
      delta: range === '30d' ? '+12.4% vs prior 30d' : `${range.toUpperCase()} seeded window`,
      context: 'Illustrative demonstration volume',
      icon: Activity,
      to: '/app/analytics',
    },
    {
      title: 'Estimated Usage Cost',
      value: formatCurrency(periodCost),
      delta: range === '30d' ? '64.2% of $2,000 threshold' : 'Illustrative expenditure',
      context: 'Direct official billing model',
      icon: DollarSign,
      to: '/app/billing',
    },
    {
      title: 'Active Credentials',
      value: String(activeCredsCount).padStart(2, '0'),
      delta: 'Masked demo references',
      context: '90-day rotation policy active',
      icon: KeyRound,
      to: '/app/credentials',
    },
    {
      title: 'Security Events',
      value: String(openSecEvents).padStart(2, '0'),
      delta: '1 MFA pending · 1 setup check',
      context: 'Reviewable in Security Center',
      icon: ShieldAlert,
      to: '/app/security',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="h-10 w-64 rounded-lg skeleton-line" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 space-y-3"
            >
              <div className="h-3 w-24 rounded skeleton-line" />
              <div className="h-7 w-20 rounded skeleton-line" />
              <div className="h-3 w-32 rounded skeleton-line" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-80 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
            <div className="h-full w-full rounded-lg skeleton-line" />
          </div>
          <div className="lg:col-span-4 h-80 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
            <div className="h-full w-full rounded-lg skeleton-line" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B78A72]/40 bg-[#B78A72]/10 px-2.5 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#8E6550] dark:text-[#D5AA92]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B78A72]" />
              Demo Environment
            </span>
            <span className="text-[12px] text-[var(--text-secondary)]">
              Meridian Research Group · {settings.preferences.defaultDashboardView}
            </span>
          </div>
          <h1 className="text-[28px] sm:text-[32px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Good morning, <span className="font-serif-editorial italic">Alex.</span>
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">
            Here&apos;s an overview of your enterprise AI environment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/app/compliance"
            className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            Compliance Center
          </Link>
          <Link
            to="/app/integrations"
            className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors"
          >
            Configure Provider
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 5 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {summaryMetrics.map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.title}
              to={m.to}
              className="group rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 hover:border-[#91A5AA] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[var(--text-secondary)]">
                  {m.title}
                </span>
                <Icon className="h-4 w-4 text-[#536B7B] group-hover:text-[#B78A72] transition-colors" />
              </div>
              <div>
                <div className="text-[26px] font-medium tracking-[-0.02em] text-[var(--text-primary)] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 text-[11.5px] font-medium text-[#536B7B] dark:text-[#91A5AA]">
                  {m.delta}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{m.context}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Main Chart + Provider Status Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Usage Analytics Chart (8 cols) */}
        <div className="lg:col-span-8 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-[16px] font-medium text-[var(--text-primary)]">
                Usage &amp; Expenditure Trend
              </h2>
              <p className="text-[12.5px] text-[var(--text-secondary)]">
                Seeded demonstration analytics · Hover any point for daily breakdown
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Metric toggle */}
              <div className="inline-flex rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-0.5 text-[12px]">
                <button
                  type="button"
                  onClick={() => setChartMetric('requests')}
                  className={`rounded-[7px] px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    chartMetric === 'requests'
                      ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  Requests
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('cost')}
                  className={`rounded-[7px] px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    chartMetric === 'cost'
                      ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  Cost Trend
                </button>
              </div>

              {/* Date Range filter */}
              <div className="inline-flex rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-0.5 text-[12px]">
                {(['7d', '30d', '90d'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={`rounded-[7px] px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      range === r
                        ? 'bg-[#273641] text-[#F5F4F0]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {r === '7d' ? '7 days' : r === '30d' ? '30 days' : '90 days'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <InteractiveAreaChart
            data={chartData}
            metric={chartMetric}
            strokeColor={chartMetric === 'requests' ? '#536B7B' : '#B78A72'}
          />

          {/* Model usage distribution footer strip */}
          <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between text-[11.5px] text-[var(--text-secondary)] mb-2">
              <span>Model Usage Distribution (30-Day Seeded Baseline)</span>
              <Link to="/app/analytics" className="text-[#536B7B] hover:underline font-medium">
                Full Analytics →
              </Link>
            </div>
            <div className="h-2 w-full rounded-full overflow-hidden flex bg-[var(--bg-secondary)]">
              {MODEL_USAGE_DISTRIBUTION.map((m) => (
                <div
                  key={m.model}
                  style={{ width: `${m.share}%`, backgroundColor: m.color }}
                  title={`${m.model}: ${m.share}%`}
                />
              ))}
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-[12px]">
              {MODEL_USAGE_DISTRIBUTION.map((m) => (
                <div key={m.model} className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: m.color }}
                  />
                  <span className="text-[var(--text-primary)] font-medium">{m.model}</span>
                  <span className="text-[var(--text-secondary)] tabular-nums">{m.share}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Provider Status Panel (4 cols) */}
        <div className="lg:col-span-4 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#B78A72] font-medium">
                  Primary Integration
                </div>
                <h2 className="text-[19px] font-medium text-[var(--text-primary)] mt-1">
                  {anthropic.name}
                </h2>
              </div>
              <StatusBadge
                label={anthropic.status}
                tone={inferStatusTone(anthropic.status)}
              />
            </div>

            <dl className="mt-4 divide-y divide-[var(--border-subtle)] text-[13px]">
              {[
                ['Provider type', anthropic.pathwayType],
                ['Environment', 'Demonstration'],
                ['Authentication', 'Not configured'],
                ['API connectivity', anthropic.connectivityStatus],
                ['Org reference', anthropic.organizationReference],
              ].map(([k, v]) => (
                <div key={k} className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-[var(--text-secondary)]">{k}</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-[10px] border border-[#B89563]/30 bg-[#B89563]/8 p-3.5 text-[12px] text-[var(--text-secondary)] leading-relaxed">
              Live provider connectivity is intentionally disabled in this demonstration. No live
              Anthropic account is claimed or verified.
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
            <Link
              to="/app/integrations"
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors"
            >
              Configure Provider
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Activity + Security Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Activity (7 cols) */}
        <div className="lg:col-span-7 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)]">
            <div>
              <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
                Recent Activity
              </h2>
              <p className="text-[12px] text-[var(--text-secondary)]">
                Select any record to inspect its full audit entry
              </p>
            </div>
            <Link
              to="/app/audit-logs"
              className="text-[12.5px] font-medium text-[#536B7B] hover:underline"
            >
              View Audit Logs →
            </Link>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {auditLogs.slice(0, 6).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedActivity(item)}
                className="w-full text-left px-5 sm:px-6 py-3.5 hover:bg-[var(--surface-subtle)] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[13.5px] font-medium text-[var(--text-primary)] truncate">
                    {item.event}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)] mt-0.5 truncate">
                    {item.user} · {item.resource}
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <StatusBadge label={item.category} tone="neutral" dot={false} />
                  <span className="text-[11.5px] text-[var(--text-secondary)] tabular-nums">
                    {item.timestamp.slice(5, 16)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Security Snapshot (5 cols) */}
        <div className="lg:col-span-5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
                  Security Snapshot
                </h2>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  Demo-configured vs. live provider setup requirements
                </p>
              </div>
              <Link
                to="/app/security"
                className="text-[12.5px] font-medium text-[#536B7B] hover:underline"
              >
                Security Center
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {[
                {
                  title: 'Administrator Accounts',
                  detail: '2 designated admins (Alex Morgan, Marcus Vance)',
                  state: 'Configured in demo',
                  ok: true,
                },
                {
                  title: 'MFA Configuration',
                  detail: securityControls.find((c) => c.id === 'sec-mfa')?.enabled
                    ? '5 of 6 members enrolled in demonstration directory'
                    : 'Policy paused in local demo',
                  state: 'Configured in demo',
                  ok: true,
                },
                {
                  title: 'Credential Rotation Status',
                  detail: '90-day policy active · 0 expired references',
                  state: 'Configured in demo',
                  ok: true,
                },
                {
                  title: 'Account Recovery & Provider Ownership',
                  detail: 'Must be verified directly in official Anthropic organization portal',
                  state: 'Requires actual setup',
                  ok: false,
                },
              ].map((row) => (
                <div
                  key={row.title}
                  className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 flex items-start gap-3"
                >
                  {row.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-[#718F7A] mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-[#B89563] mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[var(--text-primary)]">
                        {row.title}
                      </span>
                      <span
                        className={`text-[10.5px] font-medium ${
                          row.ok ? 'text-[#718F7A]' : 'text-[#B89563]'
                        }`}
                      >
                        {row.state}
                      </span>
                    </div>
                    <p className="text-[12px] text-[var(--text-secondary)] mt-0.5">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11.5px] text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              Last governance check: Dec 22, 2026
            </span>
            <span className="tabular-nums">{openSecEvents} open items</span>
          </div>
        </div>
      </div>

      {/* Activity Detail Drawer */}
      <Drawer
        open={selectedActivity !== null}
        onClose={() => setSelectedActivity(null)}
        title={selectedActivity?.event ?? ''}
        subtitle={selectedActivity ? `${selectedActivity.id} · ${selectedActivity.timestamp}` : ''}
        badge={
          selectedActivity ? (
            <StatusBadge
              label={selectedActivity.result}
              tone={inferStatusTone(selectedActivity.result)}
            />
          ) : null
        }
      >
        {selectedActivity && (
          <div className="space-y-5">
            <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 text-[13px] leading-relaxed text-[var(--text-primary)]">
              {selectedActivity.details}
            </div>
            <dl className="divide-y divide-[var(--border-subtle)] text-[13px]">
              {[
                ['Actor', selectedActivity.user],
                ['Assigned Role', selectedActivity.actorRole],
                ['Category', selectedActivity.category],
                ['Target Resource', selectedActivity.resource],
                ['Timestamp', selectedActivity.timestamp],
                ['Environment', 'Demonstration Ledger'],
              ].map(([k, v]) => (
                <div key={k} className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-secondary)]">{k}</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Drawer>
    </div>
  );
};
