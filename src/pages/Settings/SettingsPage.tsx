import React, { useState } from 'react';
import { Sun, Moon, RotateCcw, Save } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { Modal } from '../../components/modals/Modal';
import type { AppSettings } from '../../types';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useDemo();
  const [generalForm, setGeneralForm] = useState(settings.general);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings('general', generalForm);
  };

  return (
    <div className="space-y-7 max-w-4xl animate-fade-in">
      <div>
        <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
          Settings
        </h1>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Configure workspace metadata, appearance, notifications, and local demonstration
          preferences.
        </p>
      </div>

      {/* 1. General */}
      <form
        onSubmit={handleSaveGeneral}
        className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-5"
      >
        <div className="border-b border-[var(--border-subtle)] pb-3.5">
          <h2 className="text-[16px] font-medium text-[var(--text-primary)]">General</h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            Non-sensitive organizational labels and regional formatting stored in localStorage
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Organization Name
            </label>
            <input
              type="text"
              value={generalForm.organizationName}
              onChange={(e) =>
                setGeneralForm({ ...generalForm, organizationName: e.target.value })
              }
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Workspace Name
            </label>
            <input
              type="text"
              value={generalForm.workspaceName}
              onChange={(e) =>
                setGeneralForm({ ...generalForm, workspaceName: e.target.value })
              }
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Default Timezone
            </label>
            <select
              value={generalForm.timezone}
              onChange={(e) => setGeneralForm({ ...generalForm, timezone: e.target.value })}
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
            >
              <option>UTC (Coordinated Universal Time)</option>
              <option>America/New_York (EST/EDT)</option>
              <option>Europe/London (GMT/BST)</option>
              <option>Europe/Zurich (CET/CEST)</option>
            </select>
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Language
            </label>
            <select
              value={generalForm.language}
              onChange={(e) => setGeneralForm({ ...generalForm, language: e.target.value })}
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
            >
              <option>English (United States)</option>
              <option>English (United Kingdom)</option>
            </select>
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Date Format
            </label>
            <select
              value={generalForm.dateFormat}
              onChange={(e) =>
                setGeneralForm({
                  ...generalForm,
                  dateFormat: e.target.value as AppSettings['general']['dateFormat'],
                })
              }
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] text-[var(--text-primary)]"
            >
              <option value="YYYY-MM-DD">YYYY-MM-DD (ISO 8601)</option>
              <option value="MMM DD, YYYY">MMM DD, YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save General Settings
          </button>
        </div>
      </form>

      {/* 2. Appearance */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-5">
        <div className="border-b border-[var(--border-subtle)] pb-3.5">
          <h2 className="text-[16px] font-medium text-[var(--text-primary)]">Appearance</h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            Both Light (default) and Dark modes adhere strictly to AETHER&apos;s slate, porcelain,
            and muted copper palette
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => updateSettings('appearance', { theme: 'light' })}
            className={`flex items-center gap-3 rounded-[10px] border p-4 text-left transition-colors cursor-pointer ${
              settings.appearance.theme === 'light'
                ? 'border-[#536B7B] bg-[#536B7B]/8'
                : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)]'
            }`}
          >
            <Sun className="h-4 w-4 text-[#B78A72]" />
            <div>
              <div className="text-[13.5px] font-medium text-[var(--text-primary)]">
                Light Theme (Primary)
              </div>
              <div className="text-[12px] text-[var(--text-secondary)]">
                Warm porcelain &amp; architectural slate
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => updateSettings('appearance', { theme: 'dark' })}
            className={`flex items-center gap-3 rounded-[10px] border p-4 text-left transition-colors cursor-pointer ${
              settings.appearance.theme === 'dark'
                ? 'border-[#B78A72] bg-[#B78A72]/10'
                : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)]'
            }`}
          >
            <Moon className="h-4 w-4 text-[#91A5AA]" />
            <div>
              <div className="text-[13.5px] font-medium text-[var(--text-primary)]">
                Dark Theme
              </div>
              <div className="text-[12px] text-[var(--text-secondary)]">
                Deep slate charcoal &amp; muted copper
              </div>
            </div>
          </button>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] pt-1">
          {[
            {
              key: 'compactInterface' as const,
              title: 'Compact Interface',
              desc: 'Reduce table row padding for higher operational density.',
            },
            {
              key: 'reducedMotion' as const,
              title: 'Reduced Motion',
              desc: 'Disable entrance animations and display static hero photography.',
            },
          ].map((opt) => (
            <div key={opt.key} className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <div className="text-[13.5px] font-medium text-[var(--text-primary)]">
                  {opt.title}
                </div>
                <div className="text-[12px] text-[var(--text-secondary)]">{opt.desc}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.appearance[opt.key]}
                onClick={() =>
                  updateSettings('appearance', {
                    [opt.key]: !settings.appearance[opt.key],
                  })
                }
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  settings.appearance[opt.key] ? 'bg-[#536B7B]' : 'bg-[var(--border-strong)]/60'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                    settings.appearance[opt.key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Notifications */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-2">
        <div className="border-b border-[var(--border-subtle)] pb-3.5 mb-2">
          <h2 className="text-[16px] font-medium text-[var(--text-primary)]">Notifications</h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            Simulated notification routing preferences
          </p>
        </div>

        {(
          [
            ['securityAlerts', 'Security Alerts', 'Anomalous login notifications and MFA compliance notices.'],
            ['billingNotifications', 'Billing Notifications', 'Budget threshold warnings and period statements.'],
            ['credentialRotationReminders', 'Credential Rotation Reminders', 'Advance notice prior to 90-day key rotation windows.'],
            ['administrativeChanges', 'Administrative Changes', 'Role matrix edits, policy updates, and directory changes.'],
          ] as const
        ).map(([key, title, desc]) => (
          <div
            key={key}
            className="py-3 flex items-center justify-between gap-4 border-b last:border-b-0 border-[var(--border-subtle)]"
          >
            <div>
              <div className="text-[13.5px] font-medium text-[var(--text-primary)]">{title}</div>
              <div className="text-[12px] text-[var(--text-secondary)]">{desc}</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.notifications[key]}
              onClick={() =>
                updateSettings('notifications', {
                  [key]: !settings.notifications[key],
                })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                settings.notifications[key] ? 'bg-[#536B7B]' : 'bg-[var(--border-strong)]/60'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                  settings.notifications[key] ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* 4. Preferences */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-5">
        <div className="border-b border-[var(--border-subtle)] pb-3.5">
          <h2 className="text-[16px] font-medium text-[var(--text-primary)]">Preferences</h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            Customize default console views and analytics windows
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Default Dashboard View
            </label>
            <select
              value={settings.preferences.defaultDashboardView}
              onChange={(e) =>
                updateSettings('preferences', {
                  defaultDashboardView: e.target.value as AppSettings['preferences']['defaultDashboardView'],
                })
              }
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] text-[var(--text-primary)]"
            >
              <option>Executive Overview</option>
              <option>Infrastructure Operations</option>
              <option>Financial Summary</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Default Analytics Period
            </label>
            <select
              value={settings.preferences.analyticsPeriod}
              onChange={(e) =>
                updateSettings('preferences', {
                  analyticsPeriod: e.target.value as AppSettings['preferences']['analyticsPeriod'],
                })
              }
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] text-[var(--text-primary)]"
            >
              <option value="7d">7 days</option>
              <option value="30d">30 days</option>
              <option value="90d">90 days</option>
            </select>
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
              Table Density
            </label>
            <select
              value={settings.preferences.tableDensity}
              onChange={(e) => {
                const density = e.target.value as AppSettings['preferences']['tableDensity'];
                updateSettings('preferences', { tableDensity: density });
                updateSettings('appearance', { compactInterface: density === 'Compact' });
              }}
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] text-[var(--text-primary)]"
            >
              <option>Comfortable</option>
              <option>Compact</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reset Demonstration Data */}
      <div className="rounded-[12px] border border-[#B87570]/35 bg-[var(--surface)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
            Reset Demonstration Environment
          </h2>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
            Restore all seeded Meridian Research Group credentials, policies, compliance records,
            and preferences to their original baseline.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-[9px] border border-[#B87570]/50 px-4 py-2 text-[13px] font-medium text-[#B87570] hover:bg-[#B87570]/10 transition-colors shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      <Modal
        open={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        title="Reset Demonstration Data"
        subtitle="Clears local browser edits and restores seeded Meridian Research Group state"
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={() => setResetModalOpen(false)}
              className="rounded-[9px] border border-[var(--border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setGeneralForm({
                  organizationName: 'Meridian Research Group',
                  workspaceName: 'Enterprise Research Environment',
                  timezone: 'UTC (Coordinated Universal Time)',
                  language: 'English (United States)',
                  dateFormat: 'YYYY-MM-DD',
                });
                setResetModalOpen(false);
              }}
              className="rounded-[9px] bg-[#B87570] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#a2615c] cursor-pointer"
            >
              Confirm Reset
            </button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          This restores all demonstration records (credentials, role matrix, compliance checklist,
          budget controls, and appearance preferences) to their initial seeded values.
        </p>
      </Modal>
    </div>
  );
};
