import React, { useState } from 'react';
import { Plus, Copy, Pencil, Trash2, Info } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { Modal } from '../../components/modals/Modal';
import type { ModelAccessPolicy, PermissionKey, RoleName } from '../../types';

const ROLES: RoleName[] = [
  'Organization Administrator',
  'Technical Administrator',
  'Research Team',
  'Read-only Auditor',
];

const PERM_COLUMNS: { key: PermissionKey; label: string }[] = [
  { key: 'viewProviderConfig', label: 'View Provider Config' },
  { key: 'manageCredentials', label: 'Manage Credentials' },
  { key: 'configureModels', label: 'Configure Models' },
  { key: 'viewBilling', label: 'View Billing' },
  { key: 'manageOrganization', label: 'Manage Organization' },
  { key: 'viewAuditLogs', label: 'View Audit Logs' },
];

const AVAILABLE_MODELS = ['Claude Sonnet 4', 'Claude Opus 4', 'Claude 3.5 Haiku'];

export const PermissionsPage: React.FC = () => {
  const {
    roleMatrix,
    toggleRolePermission,
    modelPolicies,
    saveModelPolicy,
    duplicateModelPolicy,
    deleteModelPolicy,
  } = useDemo();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<ModelAccessPolicy | null>(null);

  const [form, setForm] = useState<Omit<ModelAccessPolicy, 'id' | 'updatedAt'>>({
    name: '',
    description: '',
    assignedRoles: ['Research Team'],
    allowedModels: ['Claude Sonnet 4'],
    environmentScope: 'Production Research',
    maxTokensPerRequest: 8192,
    dailyRequestBudget: 5000,
    status: 'Active in demo',
  });

  const openNewPolicy = () => {
    setEditingId(undefined);
    setForm({
      name: '',
      description: '',
      assignedRoles: ['Research Team'],
      allowedModels: ['Claude Sonnet 4'],
      environmentScope: 'Production Research',
      maxTokensPerRequest: 8192,
      dailyRequestBudget: 5000,
      status: 'Active in demo',
    });
    setEditorOpen(true);
  };

  const openEditPolicy = (policy: ModelAccessPolicy) => {
    setEditingId(policy.id);
    setForm({
      name: policy.name,
      description: policy.description,
      assignedRoles: [...policy.assignedRoles],
      allowedModels: [...policy.allowedModels],
      environmentScope: policy.environmentScope,
      maxTokensPerRequest: policy.maxTokensPerRequest,
      dailyRequestBudget: policy.dailyRequestBudget,
      status: policy.status,
    });
    setEditorOpen(true);
  };

  const toggleRoleInForm = (r: RoleName) => {
    setForm((prev) => ({
      ...prev,
      assignedRoles: prev.assignedRoles.includes(r)
        ? prev.assignedRoles.filter((x) => x !== r)
        : [...prev.assignedRoles, r],
    }));
  };

  const toggleModelInForm = (m: string) => {
    setForm((prev) => ({
      ...prev,
      allowedModels: prev.allowedModels.includes(m)
        ? prev.allowedModels.filter((x) => x !== m)
        : [...prev.allowedModels, m],
    }));
  };

  const handleSavePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    saveModelPolicy({ ...form, id: editingId, name: form.name.trim() });
    setEditorOpen(false);
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Model Access Policies
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Define role-based administrative boundaries and model invocation permissions.
          </p>
        </div>
        <button
          type="button"
          onClick={openNewPolicy}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Create Policy
        </button>
      </div>

      {/* Explanatory Note */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3.5 flex items-start gap-3 text-[13px] text-[var(--text-secondary)]">
        <Info className="h-4 w-4 text-[#536B7B] mt-0.5 shrink-0" />
        <span>
          These controls demonstrate the intended permission model. Actual enforcement requires a
          connected authorization layer.
        </span>
      </div>

      {/* Role Permissions Matrix */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)]">
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
            Role Permissions Matrix
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Toggle any control to simulate immediate administrative boundary updates
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[780px]">
            <thead className="bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3.5 font-medium">Organizational Role</th>
                {PERM_COLUMNS.map((col) => (
                  <th key={col.key} className="px-3 py-3.5 font-medium text-center">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {ROLES.map((role) => (
                <tr key={role} className="compact-row">
                  <td className="px-5 py-4 font-medium text-[var(--text-primary)]">{role}</td>
                  {PERM_COLUMNS.map((col) => {
                    const checked = roleMatrix[role][col.key];
                    return (
                      <td key={col.key} className="px-3 py-4 text-center">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={checked}
                          aria-label={`${role} — ${col.label}`}
                          onClick={() => toggleRolePermission(role, col.key)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                            checked ? 'bg-[#536B7B]' : 'bg-[var(--border-strong)]/60'
                          }`}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                              checked ? 'translate-x-4.5' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Model Policy Cards */}
      <div>
        <h2 className="text-[16px] font-medium text-[var(--text-primary)] mb-4">
          Active Model Access Policies ({modelPolicies.length})
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {modelPolicies.map((pol) => (
            <div
              key={pol.id}
              className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15.5px] font-medium text-[var(--text-primary)]">
                    {pol.name}
                  </h3>
                  <StatusBadge
                    label={pol.status}
                    tone={pol.status === 'Draft' ? 'neutral' : 'success'}
                  />
                </div>
                <p className="text-[12.5px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                  {pol.description}
                </p>

                <div className="mt-4 space-y-2.5 text-[12px]">
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)] mb-1">
                      Authorized Models
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {pol.allowedModels.map((m) => (
                        <StatusBadge key={m} label={m} tone="brand" dot={false} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-secondary)] mb-1">
                      Assigned Roles
                    </div>
                    <div className="text-[var(--text-primary)]">
                      {pol.assignedRoles.join(', ')}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)] tabular-nums">
                    <div>
                      <span className="text-[var(--text-secondary)]">Max Tokens: </span>
                      <span className="font-medium text-[var(--text-primary)]">
                        {pol.maxTokensPerRequest.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--text-secondary)]">Daily Cap: </span>
                      <span className="font-medium text-[var(--text-primary)]">
                        {pol.dailyRequestBudget.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="text-[11px] text-[var(--text-secondary)]">
                  Updated {pol.updatedAt}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditPolicy(pol)}
                    className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    title="Edit Policy"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateModelPolicy(pol.id)}
                    className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    title="Duplicate Policy"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(pol)}
                    className="rounded-lg p-1.5 text-[#B87570] hover:bg-[#B87570]/12 cursor-pointer"
                    title="Delete Policy"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Policy Editor Modal */}
      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editingId ? 'Edit Model Access Policy' : 'Create Model Access Policy'}
        subtitle="Configure allowed models, role assignments, and request guardrails"
        size="lg"
      >
        <form onSubmit={handleSavePolicy} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Policy Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Quantitative Modeling Guardrail"
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Environment Scope
              </label>
              <select
                value={form.environmentScope}
                onChange={(e) =>
                  setForm({
                    ...form,
                    environmentScope: e.target.value as ModelAccessPolicy['environmentScope'],
                  })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
              >
                <option>Production Research</option>
                <option>Research Sandbox</option>
                <option>All Environments</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Policy Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)] resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="text-[12px] font-medium text-[var(--text-primary)] mb-2">
                Allowed Models
              </div>
              <div className="space-y-2">
                {AVAILABLE_MODELS.map((m) => (
                  <label key={m} className="flex items-center gap-2 text-[13px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.allowedModels.includes(m)}
                      onChange={() => toggleModelInForm(m)}
                      className="accent-[#536B7B]"
                    />
                    <span>{m}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[12px] font-medium text-[var(--text-primary)] mb-2">
                Assigned Organizational Roles
              </div>
              <div className="space-y-2">
                {ROLES.map((r) => (
                  <label key={r} className="flex items-center gap-2 text-[13px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.assignedRoles.includes(r)}
                      onChange={() => toggleRoleInForm(r)}
                      className="accent-[#536B7B]"
                    />
                    <span>{r}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Max Tokens Per Request
              </label>
              <input
                type="number"
                value={form.maxTokensPerRequest}
                onChange={(e) =>
                  setForm({ ...form, maxTokensPerRequest: Number(e.target.value) || 1024 })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] tabular-nums text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Daily Request Budget
              </label>
              <input
                type="number"
                value={form.dailyRequestBudget}
                onChange={(e) =>
                  setForm({ ...form, dailyRequestBudget: Number(e.target.value) || 500 })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] tabular-nums text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] cursor-pointer"
            >
              {editingId ? 'Save Changes' : 'Create Policy'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete Model Access Policy"
        subtitle={deleteTarget?.name}
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (deleteTarget) deleteModelPolicy(deleteTarget.id);
                setDeleteTarget(null);
              }}
              className="rounded-[9px] bg-[#B87570] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#a2615c] cursor-pointer"
            >
              Delete Policy
            </button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          Are you sure you want to remove <strong>{deleteTarget?.name}</strong> from your local
          demonstration policies?
        </p>
      </Modal>
    </div>
  );
};
