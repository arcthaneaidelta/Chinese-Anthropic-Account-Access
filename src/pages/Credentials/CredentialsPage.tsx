import React, { useMemo, useState } from 'react';
import {
  Plus,
  RefreshCw,
  Ban,
  Eye,
  ShieldAlert,
  Search,
  KeyRound,
  History,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Modal } from '../../components/modals/Modal';
import { Drawer } from '../../components/modals/Drawer';
import type { ApiCredential } from '../../types';

const LIFECYCLE_STAGES: ApiCredential['lifecycleStage'][] = [
  'Created',
  'Assigned',
  'Reviewed',
  'Rotated',
  'Revoked',
];

export const CredentialsPage: React.FC = () => {
  const { credentials, createCredential, rotateCredential, revokeCredential, auditLogs } =
    useDemo();

  const [search, setSearch] = useState('');
  const [envFilter, setEnvFilter] = useState('All');
  const [selectedCred, setSelectedCred] = useState<ApiCredential | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [rotateTarget, setRotateTarget] = useState<ApiCredential | null>(null);
  const [revokeTarget, setRevokeTarget] = useState<ApiCredential | null>(null);
  const [revokeConfirmText, setRevokeConfirmText] = useState('');

  const [form, setForm] = useState({
    name: '',
    provider: 'Anthropic Claude',
    environment: 'Production Research' as ApiCredential['environment'],
    permissions: 'Restricted' as ApiCredential['permissions'],
    expirationPolicy: '90-day scheduled rotation',
  });

  const filtered = useMemo(() => {
    return credentials.filter((c) => {
      const matchesEnv = envFilter === 'All' || c.environment === envFilter;
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.maskedRef.toLowerCase().includes(q) ||
        c.permissions.toLowerCase().includes(q);
      return matchesEnv && matchesQ;
    });
  }, [credentials, envFilter, search]);

  const activeStage = selectedCred?.lifecycleStage ?? credentials[0]?.lifecycleStage ?? 'Rotated';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    createCredential({
      ...form,
      name: form.name.trim(),
    });
    setForm({
      name: '',
      provider: 'Anthropic Claude',
      environment: 'Production Research',
      permissions: 'Restricted',
      expirationPolicy: '90-day scheduled rotation',
    });
    setCreateOpen(false);
  };

  const handleConfirmRotate = () => {
    if (!rotateTarget) return;
    rotateCredential(rotateTarget.id);
    setRotateTarget(null);
  };

  const handleConfirmRevoke = () => {
    if (!revokeTarget) return;
    revokeCredential(revokeTarget.id);
    setRevokeTarget(null);
    setRevokeConfirmText('');
  };

  // Sync selected drawer record with latest state
  const liveSelected = selectedCred
    ? credentials.find((c) => c.id === selectedCred.id) ?? null
    : null;

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            API Credentials
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Maintain visibility and control over credential references across your organization.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Create Credential
        </button>
      </div>

      {/* Security Explanation Banner */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-4 flex items-start gap-3 text-[13px]">
        <ShieldAlert className="h-4 w-4 text-[#B78A72] mt-0.5 shrink-0" />
        <div className="text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">
            Demonstration Governance Boundary:{' '}
          </span>
          Live credential creation, storage, rotation and revocation require an authorized backend
          and provider account. All references shown below are fictional masked placeholders.
        </div>
      </div>

      {/* Credential Lifecycle Visualization */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-[14.5px] font-medium text-[var(--text-primary)]">
              Credential Lifecycle Governance
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)]">
              Current highlighted demonstration stage: <strong>{activeStage}</strong>
            </p>
          </div>
          <span className="text-[11.5px] text-[var(--text-secondary)] tabular-nums">
            {credentials.filter((c) => c.status !== 'Revoked').length} Active ·{' '}
            {credentials.filter((c) => c.status === 'Revoked').length} Revoked
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const isCurrent = stage === activeStage;
            const count = credentials.filter((c) => c.lifecycleStage === stage).length;
            return (
              <div
                key={stage}
                className={`rounded-[10px] border p-3.5 transition-colors ${
                  isCurrent
                    ? 'border-[#B78A72] bg-[#B78A72]/8'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                  <span>0{idx + 1}</span>
                  <span className="tabular-nums">{count} ref</span>
                </div>
                <div
                  className={`mt-1 text-[13.5px] font-medium ${
                    isCurrent ? 'text-[#8E6550] dark:text-[#D5AA92]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {stage}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Credential Inventory Table */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-secondary)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search credential name or masked suffix..."
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] pl-9 pr-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
            />
          </div>
          <select
            value={envFilter}
            onChange={(e) => setEnvFilter(e.target.value)}
            aria-label="Filter by environment"
            className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
          >
            <option value="All">All Environments</option>
            <option value="Production Research">Production Research</option>
            <option value="Research Sandbox">Research Sandbox</option>
            <option value="Evaluation Pipeline">Evaluation Pipeline</option>
            <option value="Compliance Staging">Compliance Staging</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[820px]">
            <thead className="bg-[var(--surface-subtle)] text-[11.5px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3 font-medium">Credential</th>
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium">Environment</th>
                <th className="px-4 py-3 font-medium">Created / Rotated</th>
                <th className="px-4 py-3 font-medium">Permissions</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.map((cred) => {
                const isRevoked = cred.status === 'Revoked';
                return (
                  <tr
                    key={cred.id}
                    className="compact-row hover:bg-[var(--surface-subtle)]/70 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-[var(--text-primary)]">{cred.name}</div>
                      <div className="font-mono text-[12px] text-[#536B7B] dark:text-[#91A5AA]">
                        {cred.maskedRef}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-primary)]">{cred.provider}</td>
                    <td className="px-4 py-3.5 text-[var(--text-secondary)]">{cred.environment}</td>
                    <td className="px-4 py-3.5 tabular-nums text-[12px] text-[var(--text-secondary)]">
                      <div>Created: {cred.createdDate}</div>
                      <div>Rotated: {cred.lastRotation}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge label={cred.permissions} tone="brand" dot={false} />
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge
                        label={cred.status}
                        tone={inferStatusTone(cred.status)}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedCred(cred)}
                          className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isRevoked}
                          onClick={() => setRotateTarget(cred)}
                          className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                          title="Rotate Credential"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isRevoked}
                          onClick={() => {
                            setRevokeTarget(cred);
                            setRevokeConfirmText('');
                          }}
                          className="rounded-lg p-1.5 text-[#B87570] hover:bg-[#B87570]/12 disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                          title="Revoke Credential"
                        >
                          <Ban className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Credential Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Register Demonstration Credential Reference"
        subtitle="Creates a local non-functional masked placeholder record"
        size="md"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Credential Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Clinical Synthesis Worker"
              className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Provider
              </label>
              <select
                value={form.provider}
                onChange={(e) => setForm({ ...form, provider: e.target.value })}
                className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
              >
                <option>Anthropic Claude</option>
                <option>AWS Bedrock Pathway</option>
                <option>Google Cloud Vertex AI</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Environment
              </label>
              <select
                value={form.environment}
                onChange={(e) =>
                  setForm({
                    ...form,
                    environment: e.target.value as ApiCredential['environment'],
                  })
                }
                className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
              >
                <option>Production Research</option>
                <option>Research Sandbox</option>
                <option>Evaluation Pipeline</option>
                <option>Compliance Staging</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Permission Scope
              </label>
              <select
                value={form.permissions}
                onChange={(e) =>
                  setForm({
                    ...form,
                    permissions: e.target.value as ApiCredential['permissions'],
                  })
                }
                className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
              >
                <option>Administrator</option>
                <option>Restricted</option>
                <option>Model Invocation Only</option>
                <option>Read-Only Metadata</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Expiration Policy
              </label>
              <select
                value={form.expirationPolicy}
                onChange={(e) => setForm({ ...form, expirationPolicy: e.target.value })}
                className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
              >
                <option>30-day scheduled rotation</option>
                <option>60-day scheduled rotation</option>
                <option>90-day scheduled rotation</option>
              </select>
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 text-[12px] text-[var(--text-secondary)]">
            No actual Anthropic API key is created. A randomly generated 4-character masked suffix
            will represent this local demonstration record.
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] cursor-pointer"
            >
              Create Local Record
            </button>
          </div>
        </form>
      </Modal>

      {/* Rotate Confirmation Modal */}
      <Modal
        open={rotateTarget !== null}
        onClose={() => setRotateTarget(null)}
        title="Rotate Demonstration Credential Reference"
        subtitle={rotateTarget ? `${rotateTarget.name} (${rotateTarget.maskedRef})` : ''}
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setRotateTarget(null)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmRotate}
              className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#536B7B] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#425765] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Confirm Rotation
            </button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          Confirming will generate a new fictional masked reference suffix, append an entry to the
          rotation history, and record an audit event locally.
        </p>
      </Modal>

      {/* Serious Revoke Confirmation Modal */}
      <Modal
        open={revokeTarget !== null}
        onClose={() => setRevokeTarget(null)}
        title="Revoke Credential Reference"
        subtitle={revokeTarget ? `${revokeTarget.name} · ${revokeTarget.maskedRef}` : ''}
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setRevokeTarget(null)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={revokeConfirmText !== 'REVOKE'}
              onClick={handleConfirmRevoke}
              className="rounded-[9px] bg-[#B87570] px-4 py-2 text-[13px] font-medium text-white disabled:opacity-40 hover:bg-[#a2615c] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Revoke Credential
            </button>
          </>
        }
      >
        <div className="space-y-4 text-[13px]">
          <div className="rounded-[10px] border border-[#B87570]/35 bg-[#B87570]/10 p-3.5 text-[#8E4E4A] dark:text-[#D99B96]">
            In production, revoking a credential immediately terminates all workloads authenticating
            with that key. In this demo, its local status will change permanently to{' '}
            <strong>Revoked</strong>.
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Type <code className="font-mono">REVOKE</code> to confirm
            </label>
            <input
              type="text"
              value={revokeConfirmText}
              onChange={(e) => setRevokeConfirmText(e.target.value)}
              placeholder="REVOKE"
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono text-[13px] text-[var(--text-primary)] focus:border-[#B87570] focus:outline-none"
            />
          </div>
        </div>
      </Modal>

      {/* Credential Detail Side Drawer */}
      <Drawer
        open={liveSelected !== null}
        onClose={() => setSelectedCred(null)}
        title={liveSelected?.name ?? ''}
        subtitle={liveSelected ? `${liveSelected.provider} · ${liveSelected.maskedRef}` : ''}
        badge={
          liveSelected ? (
            <StatusBadge
              label={liveSelected.status}
              tone={inferStatusTone(liveSelected.status)}
            />
          ) : null
        }
        footer={
          liveSelected && liveSelected.status !== 'Revoked' ? (
            <>
              <button
                type="button"
                onClick={() => setRotateTarget(liveSelected)}
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Rotate
              </button>
              <button
                type="button"
                onClick={() => {
                  setRevokeTarget(liveSelected);
                  setRevokeConfirmText('');
                }}
                className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#B87570] px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-[#a2615c] cursor-pointer"
              >
                <Ban className="h-3.5 w-3.5" />
                Revoke
              </button>
            </>
          ) : null
        }
      >
        {liveSelected && (
          <div className="space-y-6 text-[13px]">
            <div>
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)] mb-2">
                <KeyRound className="h-4 w-4 text-[#536B7B]" />
                Credential Metadata
              </div>
              <dl className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] divide-y divide-[var(--border-subtle)]">
                {[
                  ['Reference', liveSelected.maskedRef],
                  ['Provider', liveSelected.provider],
                  ['Environment', liveSelected.environment],
                  ['Assigned Scope', liveSelected.permissions],
                  ['Lifecycle Stage', liveSelected.lifecycleStage],
                  ['Custodian', liveSelected.owner],
                  ['Created', liveSelected.createdDate],
                  ['Rotation Policy', liveSelected.expirationPolicy],
                ].map(([k, v]) => (
                  <div key={k} className="px-3.5 py-2.5 flex justify-between gap-3">
                    <dt className="text-[var(--text-secondary)]">{k}</dt>
                    <dd className="font-medium text-[var(--text-primary)] text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)] mb-2.5">
                <History className="h-4 w-4 text-[#536B7B]" />
                Rotation History
              </div>
              <div className="space-y-2.5">
                {liveSelected.rotationHistory.map((rot) => (
                  <div
                    key={rot.id}
                    className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
                  >
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-medium text-[var(--text-primary)]">{rot.actor}</span>
                      <span className="text-[var(--text-secondary)] tabular-nums">
                        {rot.timestamp}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11.5px] text-[#536B7B]">
                      {rot.previousRef} → {rot.newRef}
                    </div>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{rot.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-medium text-[var(--text-primary)] mb-2">
                Related Audit Events
              </div>
              <div className="space-y-2">
                {auditLogs
                  .filter((a) => a.category === 'Credentials')
                  .slice(0, 3)
                  .map((a) => (
                    <div
                      key={a.id}
                      className="rounded-[9px] border border-[var(--border-subtle)] p-3 text-[12px]"
                    >
                      <div className="font-medium text-[var(--text-primary)]">{a.event}</div>
                      <div className="text-[var(--text-secondary)] mt-0.5">
                        {a.resource} · {a.timestamp}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
