import React, { useMemo, useState } from 'react';
import { Download, Search, Eye } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Drawer } from '../../components/modals/Drawer';
import type { AuditLogEntry } from '../../types';
import { downloadCsv } from '../../utils/export';

export const AuditLogsPage: React.FC = () => {
  const { auditLogs, addToast } = useDemo();

  const [search, setSearch] = useState('');
  const [userFilter, setUserFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selected, setSelected] = useState<AuditLogEntry | null>(null);

  const uniqueUsers = useMemo(
    () => Array.from(new Set(auditLogs.map((a) => a.user))),
    [auditLogs]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return auditLogs.filter((entry) => {
      if (userFilter !== 'All' && entry.user !== userFilter) return false;
      if (categoryFilter !== 'All' && entry.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && entry.result !== statusFilter) return false;
      if (dateFilter && entry.date !== dateFilter) return false;
      if (
        q &&
        !(
          entry.event.toLowerCase().includes(q) ||
          entry.resource.toLowerCase().includes(q) ||
          entry.user.toLowerCase().includes(q) ||
          entry.details.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });
  }, [auditLogs, search, userFilter, categoryFilter, statusFilter, dateFilter]);

  const handleExport = () => {
    downloadCsv(
      'aether-audit-logs-demo.csv',
      ['ID', 'Timestamp', 'User', 'Role', 'Event', 'Category', 'Resource', 'Result', 'Details'],
      filtered.map((a) => [
        a.id,
        a.timestamp,
        a.user,
        a.actorRole,
        a.event,
        a.category,
        a.resource,
        a.result,
        a.details,
      ])
    );
    addToast({
      title: 'Audit log exported',
      description: `Exported ${filtered.length} demonstration audit entries to CSV.`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Activity &amp; Audit History
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Chronological operational ledger of seeded and interactive demonstration events.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
        >
          <Download className="h-4 w-4 text-[#536B7B]" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-secondary)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events, resources..."
            className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] pl-9 pr-3 py-2 text-[12.5px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
          />
        </div>

        <select
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          aria-label="Filter by user"
          className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[12.5px] text-[var(--text-primary)]"
        >
          <option value="All">All Users</option>
          {uniqueUsers.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
          className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[12.5px] text-[var(--text-primary)]"
        >
          <option value="All">All Categories</option>
          {['Provider', 'Credentials', 'Permissions', 'Billing', 'Security', 'Organization', 'Compliance'].map(
            (cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            )
          )}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by result status"
          className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[12.5px] text-[var(--text-primary)]"
        >
          <option value="All">All Results</option>
          <option value="Recorded (Demo)">Recorded (Demo)</option>
          <option value="Review Required">Review Required</option>
          <option value="Blocked (Policy)">Blocked (Policy)</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          aria-label="Filter by date"
          className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[12.5px] text-[var(--text-primary)]"
        />
      </div>

      {/* Audit Table */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[820px]">
            <thead className="bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3 font-medium">Timestamp</th>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Resource</th>
                <th className="px-4 py-3 font-medium">Result</th>
                <th className="px-5 py-3 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-[13px] text-[var(--text-secondary)]"
                  >
                    No demonstration audit entries match your active filters.
                  </td>
                </tr>
              ) : (
                filtered.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => setSelected(entry)}
                    className="compact-row hover:bg-[var(--surface-subtle)]/80 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3.5 tabular-nums text-[12px] text-[var(--text-secondary)] whitespace-nowrap">
                      {entry.timestamp}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[var(--text-primary)] whitespace-nowrap">
                      {entry.user}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-primary)]">{entry.event}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge label={entry.category} tone="neutral" dot={false} />
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-secondary)] max-w-[240px] truncate">
                      {entry.resource}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge
                        label={entry.result}
                        tone={inferStatusTone(entry.result)}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="inline-flex items-center gap-1 text-[12px] text-[#536B7B] font-medium">
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Drawer */}
      <Drawer
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.event ?? ''}
        subtitle={selected ? `${selected.id} · ${selected.timestamp}` : ''}
        badge={
          selected ? (
            <StatusBadge label={selected.result} tone={inferStatusTone(selected.result)} />
          ) : null
        }
      >
        {selected && (
          <div className="space-y-5 text-[13px]">
            <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 leading-relaxed text-[var(--text-primary)]">
              {selected.details}
            </div>
            <dl className="divide-y divide-[var(--border-subtle)]">
              {[
                ['Event ID', selected.id],
                ['Actor', selected.user],
                ['Role', selected.actorRole],
                ['Category', selected.category],
                ['Resource', selected.resource],
                ['Timestamp', selected.timestamp],
                ['Ledger Mode', 'Seeded & Local Demonstration Events'],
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
