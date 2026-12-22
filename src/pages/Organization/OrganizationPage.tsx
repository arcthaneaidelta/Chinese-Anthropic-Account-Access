import React, { useMemo, useState } from 'react';
import {
  UserPlus,
  Search,
  Building2,
  ShieldCheck,
  UserX,
  UserCheck,
  Eye,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Modal } from '../../components/modals/Modal';
import { Drawer } from '../../components/modals/Drawer';
import type { RoleName, TeamMember } from '../../types';

const ROLES: RoleName[] = [
  'Organization Administrator',
  'Technical Administrator',
  'Research Team',
  'Read-only Auditor',
];

export const OrganizationPage: React.FC = () => {
  const { teamMembers, inviteMember, updateMemberRole, toggleMemberStatus, settings } = useDemo();

  const [search, setSearch] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<TeamMember | null>(null);
  const [deactivateTarget, setDeactivateTarget] = useState<TeamMember | null>(null);

  const [inviteForm, setInviteForm] = useState({
    name: '',
    email: '',
    role: 'Research Team' as RoleName,
    department: 'Quantitative Research',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return teamMembers;
    return teamMembers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q)
    );
  }, [teamMembers, search]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteForm.name.trim() || !inviteForm.email.trim()) return;
    inviteMember({
      ...inviteForm,
      name: inviteForm.name.trim(),
      email: inviteForm.email.trim(),
    });
    setInviteForm({
      name: '',
      email: '',
      role: 'Research Team',
      department: 'Quantitative Research',
    });
    setInviteOpen(false);
  };

  const liveSelected = selectedUser
    ? teamMembers.find((m) => m.id === selectedUser.id) ?? null
    : null;

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Your organization.
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Manage administrative ownership, organizational roles, and team access boundaries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          Invite Member
        </button>
      </div>

      {/* Organization Identity Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <Building2 className="h-3.5 w-3.5 text-[#536B7B]" />
            Organization
          </div>
          <div className="mt-2 text-[19px] font-medium text-[var(--text-primary)]">
            {settings.general.organizationName}
          </div>
          <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
            Independently governed client entity (Demo)
          </div>
        </div>
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5">
          <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Organization ID
          </div>
          <div className="mt-2 font-mono text-[19px] font-medium text-[var(--text-primary)]">
            ORG-DEMO-2048
          </div>
          <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
            Reference identifier across provider pathways
          </div>
        </div>
        <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5">
          <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Workspace Owner
          </div>
          <div className="mt-2 text-[19px] font-medium text-[var(--text-primary)]">
            Alex Morgan
          </div>
          <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
            VP of Infrastructure &amp; Governance · {teamMembers.length} directory members
          </div>
        </div>
      </div>

      {/* Editorial Organizational Hierarchy */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-[15px] font-medium text-[var(--text-primary)]">
            Governance &amp; Oversight Structure
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Separation of executive ownership, technical operations, research consumption, and audit
            visibility
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-[10px] border border-[#B78A72]/40 bg-[#B78A72]/6 p-4">
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-[#8E6550] dark:text-[#D5AA92] font-medium">
              Tier 01 · Executive Ownership
            </div>
            <div className="mt-2 text-[14.5px] font-medium text-[var(--text-primary)]">
              Alex Morgan
            </div>
            <div className="text-[12px] text-[var(--text-secondary)]">
              Organization Administrator · Account &amp; Recovery Custodian
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-[#536B7B] font-medium">
              Tier 02 · Platform &amp; Research Operations
            </div>
            <div className="mt-2 space-y-1.5 text-[12.5px]">
              <div className="font-medium text-[var(--text-primary)]">
                Marcus Vance <span className="font-normal text-[var(--text-secondary)]">· Technical Admin</span>
              </div>
              <div className="pl-3 border-l border-[var(--border-strong)] space-y-1 text-[var(--text-secondary)]">
                <div>Elena Rostova — Quantitative Research</div>
                <div>David Chen — Quantitative Research</div>
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
            <div className="text-[10.5px] uppercase tracking-[0.14em] text-[#536B7B] font-medium">
              Tier 03 · Independent Audit &amp; FinOps
            </div>
            <div className="mt-2 space-y-1.5 text-[12.5px]">
              <div className="font-medium text-[var(--text-primary)]">
                Claire Sterling <span className="font-normal text-[var(--text-secondary)]">· Legal &amp; Compliance</span>
              </div>
              <div className="pl-3 border-l border-[var(--border-strong)] text-[var(--text-secondary)]">
                Hannah Lindqvist — Finance &amp; Procurement
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Directory Table */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-secondary)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search team members, departments, roles..."
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] pl-9 pr-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
            />
          </div>
          <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">
            Showing {filtered.length} of {teamMembers.length} members
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[820px]">
            <thead className="bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3 font-medium">Member</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Department</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Last Active</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.map((m) => (
                <tr
                  key={m.id}
                  className="compact-row hover:bg-[var(--surface-subtle)]/70 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-[var(--text-primary)]">{m.name}</div>
                    <div className="text-[12px] text-[var(--text-secondary)]">{m.email}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      value={m.role}
                      disabled={m.id === 'usr-001'}
                      aria-label={`Change role for ${m.name}`}
                      onChange={(e) => updateMemberRole(m.id, e.target.value as RoleName)}
                      className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] text-[var(--text-primary)] disabled:opacity-65 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)]">{m.department}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge label={m.status} tone={inferStatusTone(m.status)} />
                  </td>
                  <td className="px-4 py-3.5 text-[12px] text-[var(--text-secondary)]">
                    {m.lastActive}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(m)}
                        className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        title="View User Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {m.id !== 'usr-001' && (
                        <button
                          type="button"
                          onClick={() => setDeactivateTarget(m)}
                          className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                            m.status === 'Deactivated'
                              ? 'text-[#718F7A] hover:bg-[#718F7A]/12'
                              : 'text-[#B87570] hover:bg-[#B87570]/12'
                          }`}
                          title={m.status === 'Deactivated' ? 'Reactivate Account' : 'Deactivate Account'}
                        >
                          {m.status === 'Deactivated' ? (
                            <UserCheck className="h-4 w-4" />
                          ) : (
                            <UserX className="h-4 w-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Member Modal */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Team Member (Demo)"
        subtitle="Meridian Research Group · Local directory simulation"
        size="md"
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={inviteForm.name}
              onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
              placeholder="Dr. Samuel Park"
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Corporate Email *
            </label>
            <input
              type="email"
              required
              value={inviteForm.email}
              onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
              placeholder="s.park@meridian-research.demo"
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Assigned Role
              </label>
              <select
                value={inviteForm.role}
                onChange={(e) =>
                  setInviteForm({ ...inviteForm, role: e.target.value as RoleName })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Department
              </label>
              <input
                type="text"
                value={inviteForm.department}
                onChange={(e) => setInviteForm({ ...inviteForm, department: e.target.value })}
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] cursor-pointer"
            >
              Create Demo Invitation
            </button>
          </div>
        </form>
      </Modal>

      {/* Deactivate / Reactivate Confirmation Modal */}
      <Modal
        open={deactivateTarget !== null}
        onClose={() => setDeactivateTarget(null)}
        title={
          deactivateTarget?.status === 'Deactivated'
            ? 'Reactivate Member Account'
            : 'Deactivate Member Account'
        }
        subtitle={deactivateTarget?.name}
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeactivateTarget(null)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (deactivateTarget) toggleMemberStatus(deactivateTarget.id);
                setDeactivateTarget(null);
              }}
              className={`rounded-[9px] px-4 py-2 text-[13px] font-medium text-white cursor-pointer ${
                deactivateTarget?.status === 'Deactivated'
                  ? 'bg-[#718F7A] hover:bg-[#5e7a66]'
                  : 'bg-[#B87570] hover:bg-[#a2615c]'
              }`}
            >
              Confirm
            </button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {deactivateTarget?.status === 'Deactivated'
            ? `Restore demonstration access for ${deactivateTarget?.name} under ${deactivateTarget?.role}?`
            : `Suspending ${deactivateTarget?.name} updates their status to Deactivated in the local demonstration directory.`}
        </p>
      </Modal>

      {/* User Details Drawer */}
      <Drawer
        open={liveSelected !== null}
        onClose={() => setSelectedUser(null)}
        title={liveSelected?.name ?? ''}
        subtitle={liveSelected?.title}
        badge={
          liveSelected ? (
            <StatusBadge
              label={liveSelected.status}
              tone={inferStatusTone(liveSelected.status)}
            />
          ) : null
        }
      >
        {liveSelected && (
          <div className="space-y-5 text-[13px]">
            <dl className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] divide-y divide-[var(--border-subtle)]">
              {[
                ['Corporate Email', liveSelected.email],
                ['Assigned Role', liveSelected.role],
                ['Department', liveSelected.department],
                ['Last Active', liveSelected.lastActive],
                ['MFA Enrollment (Demo)', liveSelected.mfaEnabled ? 'Enrolled' : 'Pending setup'],
              ].map(([k, v]) => (
                <div key={k} className="px-3.5 py-2.5 flex justify-between gap-3">
                  <dt className="text-[var(--text-secondary)]">{k}</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="rounded-[10px] border border-[var(--border-subtle)] p-4 flex items-start gap-3">
              <ShieldCheck className="h-4 w-4 text-[#536B7B] mt-0.5 shrink-0" />
              <div className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                Permission enforcement for <strong>{liveSelected.role}</strong> is configured in
                Model Access Policies. Changes made here affect local demonstration records only.
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
