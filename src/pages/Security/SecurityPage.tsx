import React, { useState } from 'react';
import {
  Shield,
  ShieldCheck,
  AlertTriangle,
  KeyRound,
  Lock,
  MonitorSmartphone,
  Clock,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Drawer } from '../../components/modals/Drawer';
import type { SecurityEvent } from '../../types';

export const SecurityPage: React.FC = () => {
  const { securityControls, toggleSecurityControl, securityEvents, teamMembers, credentials } =
    useDemo();
  const [selectedEvent, setSelectedEvent] = useState<SecurityEvent | null>(null);

  const mfaEnrolled = teamMembers.filter((m) => m.mfaEnabled).length;
  const activeCreds = credentials.filter((c) => c.status !== 'Revoked').length;

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
          Security &amp; Account Protection
        </h1>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Visibility into the controls protecting your organization&apos;s access.
        </p>
      </div>

      {/* Explicit Simulation Notice */}
      <div className="rounded-[12px] border border-[#B89563]/35 bg-[#B89563]/10 px-5 py-4 flex items-start gap-3 text-[13px]">
        <AlertTriangle className="h-4 w-4 text-[#B89563] mt-0.5 shrink-0" />
        <div className="text-[var(--text-primary)] leading-relaxed">
          <strong>Simulated Security Controls:</strong> Toggling controls on this page updates local
          demonstration state only. It does <strong>not</strong> modify authentication, account
          email, recovery settings, or security policies on any actual Anthropic account.
        </div>
      </div>

      {/* Security Overview 6-item Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {[
          {
            label: 'MFA Coverage',
            val: `${mfaEnrolled} / ${teamMembers.length}`,
            sub: 'Demo directory',
            icon: ShieldCheck,
          },
          {
            label: 'Account Recovery',
            val: 'Unverified',
            sub: 'Requires live setup',
            icon: Lock,
          },
          {
            label: 'Admin Seats',
            val: '02',
            sub: 'Org & Tech Admins',
            icon: Shield,
          },
          {
            label: 'Active Sessions',
            val: '01',
            sub: 'Local demo browser',
            icon: MonitorSmartphone,
          },
          {
            label: 'Managed Keys',
            val: String(activeCreds).padStart(2, '0'),
            sub: '90-day policy',
            icon: KeyRound,
          },
          {
            label: 'Event History',
            val: String(securityEvents.length).padStart(2, '0'),
            sub: 'Recent checks',
            icon: Clock,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-4"
            >
              <div className="flex items-center justify-between text-[11.5px] text-[var(--text-secondary)]">
                <span>{item.label}</span>
                <Icon className="h-3.5 w-3.5 text-[#536B7B]" />
              </div>
              <div className="mt-2 text-[20px] font-medium text-[var(--text-primary)] tabular-nums">
                {item.val}
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">{item.sub}</div>
            </div>
          );
        })}
      </div>

      {/* 6 Interactive Security Controls */}
      <div>
        <h2 className="text-[16px] font-medium text-[var(--text-primary)] mb-4">
          Security Configuration Controls (Simulated)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {securityControls.map((ctrl) => (
            <div
              key={ctrl.id}
              className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[10.5px] uppercase tracking-[0.14em] text-[#536B7B] font-medium">
                    {ctrl.category}
                  </div>
                  <h3 className="text-[15px] font-medium text-[var(--text-primary)] mt-1">
                    {ctrl.title}
                  </h3>
                  <p className="text-[12.5px] text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {ctrl.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={ctrl.enabled}
                  aria-label={`Toggle ${ctrl.title}`}
                  onClick={() => toggleSecurityControl(ctrl.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    ctrl.enabled ? 'bg-[#536B7B]' : 'bg-[var(--border-strong)]/60'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                      ctrl.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5 text-[12px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge
                    label={ctrl.demoStateLabel}
                    tone={ctrl.enabled ? 'success' : 'warning'}
                  />
                  <span className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                    Reviewed {ctrl.lastReviewed}
                  </span>
                </div>
                <p className="text-[11.5px] text-[var(--text-secondary)]">
                  {ctrl.liveRequirementNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Event Timeline */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)]">
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
            Security Event Timeline
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Click any security event to inspect full metadata and resolution posture
          </p>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {securityEvents.map((evt) => (
            <button
              key={evt.id}
              type="button"
              onClick={() => setSelectedEvent(evt)}
              className="w-full text-left px-5 sm:px-6 py-4 hover:bg-[var(--surface-subtle)] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[14px] font-medium text-[var(--text-primary)]">
                    {evt.type}
                  </span>
                  <StatusBadge
                    label={evt.severity}
                    tone={inferStatusTone(evt.severity)}
                  />
                </div>
                <p className="text-[12.5px] text-[var(--text-secondary)]">{evt.description}</p>
              </div>
              <div className="text-left sm:text-right shrink-0 text-[12px]">
                <div className="font-medium text-[var(--text-primary)]">{evt.user}</div>
                <div className="text-[var(--text-secondary)] tabular-nums">{evt.timestamp}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Event Detail Drawer */}
      <Drawer
        open={selectedEvent !== null}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.type ?? ''}
        subtitle={selectedEvent ? `${selectedEvent.id} · ${selectedEvent.timestamp}` : ''}
        badge={
          selectedEvent ? (
            <StatusBadge
              label={`${selectedEvent.severity} Severity`}
              tone={inferStatusTone(selectedEvent.severity)}
            />
          ) : null
        }
      >
        {selectedEvent && (
          <div className="space-y-5 text-[13px]">
            <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 leading-relaxed text-[var(--text-primary)]">
              {selectedEvent.description}
            </div>
            <dl className="divide-y divide-[var(--border-subtle)]">
              {[
                ['Actor / Subject', selectedEvent.user],
                ['Target Resource', selectedEvent.resource],
                ['Source Network', selectedEvent.ipAddress],
                ['Timestamp', selectedEvent.timestamp],
                ['Current Posture', selectedEvent.resolution],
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
