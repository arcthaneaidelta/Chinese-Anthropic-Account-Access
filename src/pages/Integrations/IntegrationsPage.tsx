import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Info,
  Sliders,
  KeyRound,
  Layers,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Drawer } from '../../components/modals/Drawer';
import type { ProviderConfig } from '../../types';

const WIZARD_STEPS = [
  { step: 1, title: 'Provider Details' },
  { step: 2, title: 'Authentication' },
  { step: 3, title: 'Model Configuration' },
  { step: 4, title: 'Review' },
];

export const IntegrationsPage: React.FC = () => {
  const { providers, saveProviderDemoConfig } = useDemo();
  const anthropic = providers.find((p) => p.id === 'anthropic-claude') ?? providers[0];
  const secondaryProviders = providers.filter((p) => !p.featured);

  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [drawerProvider, setDrawerProvider] = useState<ProviderConfig | null>(null);

  // Local wizard form state
  const [draft, setDraft] = useState({
    name: anthropic.name,
    environment: anthropic.environment,
    organizationReference: anthropic.organizationReference,
    apiBaseUrl: anthropic.apiBaseUrl,
    apiVersion: anthropic.apiVersion,
    authMethod: anthropic.authMethod,
    credentialReference: anthropic.credentialReference,
    defaultModel: anthropic.defaultModel,
    availableModels: anthropic.availableModels,
    rateLimitRpm: anthropic.rateLimitRpm,
    dailyRequestCap: anthropic.dailyRequestCap,
  });

  const openWizard = () => {
    setDraft({
      name: anthropic.name,
      environment: anthropic.environment,
      organizationReference: anthropic.organizationReference,
      apiBaseUrl: anthropic.apiBaseUrl,
      apiVersion: anthropic.apiVersion,
      authMethod: anthropic.authMethod,
      credentialReference: anthropic.credentialReference,
      defaultModel: anthropic.defaultModel,
      availableModels: anthropic.availableModels,
      rateLimitRpm: anthropic.rateLimitRpm,
      dailyRequestCap: anthropic.dailyRequestCap,
    });
    setWizardStep(1);
    setWizardOpen(true);
  };

  const toggleModel = (modelId: string) => {
    setDraft((prev) => ({
      ...prev,
      availableModels: prev.availableModels.map((m) =>
        m.id === modelId ? { ...m, enabled: !m.enabled } : m
      ),
    }));
  };

  const handleSaveDraft = () => {
    saveProviderDemoConfig(anthropic.id, draft, true);
  };

  const handleCompleteDemo = () => {
    saveProviderDemoConfig(anthropic.id, draft, false);
    setWizardOpen(false);
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Provider Integrations
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Configure and manage the AI providers used across your organization.
          </p>
        </div>
        <button
          type="button"
          onClick={openWizard}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
        >
          <Sliders className="h-4 w-4" />
          {wizardOpen ? 'Restart Configuration Wizard' : 'Open Configuration Wizard'}
        </button>
      </div>

      {/* Persistent local demo status banner when saved */}
      {anthropic.status === 'Demo configuration saved locally' && (
        <div className="rounded-[12px] border border-[#B78A72]/40 bg-[#B78A72]/10 px-5 py-3.5 flex items-start gap-3 text-[13px] text-[var(--text-primary)]">
          <Info className="h-4 w-4 text-[#B78A72] mt-0.5 shrink-0" />
          <div>
            <strong>Demo configuration saved locally.</strong> Live provider verification is not
            performed. Actual Anthropic API connectivity requires an authorized organizational
            account and server-side credential vault.
          </div>
        </div>
      )}

      {/* Featured Anthropic Integration Detail Panel */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="p-6 sm:p-7 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B78A72]">
                Featured Official API Pathway
              </span>
              <StatusBadge
                label={anthropic.status}
                tone={inferStatusTone(anthropic.status)}
              />
            </div>
            <h2 className="text-[22px] font-medium text-[var(--text-primary)]">
              {anthropic.name}
            </h2>
            <p className="text-[13.5px] text-[var(--text-secondary)] max-w-2xl">
              {anthropic.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerProvider(anthropic)}
              className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              Inspect Details
            </button>
            <button
              type="button"
              onClick={openWizard}
              className="rounded-[10px] bg-[#536B7B] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#425765] transition-colors cursor-pointer"
            >
              Configure Pathway
            </button>
          </div>
        </div>

        {/* Provider Configuration Fields Grid */}
        <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: 'Provider Name', value: anthropic.name },
            { label: 'API Base URL', value: anthropic.apiBaseUrl, mono: true },
            { label: 'API Version', value: anthropic.apiVersion, mono: true },
            { label: 'Default Model', value: anthropic.defaultModel, mono: true },
            { label: 'Organization Reference', value: anthropic.organizationReference, mono: true },
            { label: 'Authentication Method', value: anthropic.authMethod },
            {
              label: 'Credential Reference',
              value: `${anthropic.credentialReference} (Masked Demo)`,
              mono: true,
            },
            { label: 'API Connectivity', value: 'Not verified (Demo environment)' },
          ].map((field) => (
            <div
              key={field.label}
              className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
            >
              <div className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                {field.label}
              </div>
              <div
                className={`mt-1.5 text-[13px] font-medium text-[var(--text-primary)] break-all ${
                  field.mono ? 'font-mono text-[12px]' : ''
                }`}
              >
                {field.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Multi-Step Interactive Configuration Wizard */}
      {wizardOpen && (
        <div className="rounded-[12px] border border-[#536B7B]/40 bg-[var(--surface)] overflow-hidden animate-fade-in">
          <div className="px-6 py-5 border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#536B7B]">
                Interactive Demonstration Wizard
              </div>
              <h3 className="text-[18px] font-medium text-[var(--text-primary)] mt-0.5">
                Configure Anthropic Claude Pathway
              </h3>
            </div>
            {/* Stepper */}
            <div className="flex flex-wrap items-center gap-2">
              {WIZARD_STEPS.map((s) => {
                const done = wizardStep > s.step;
                const current = wizardStep === s.step;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setWizardStep(s.step)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                      current
                        ? 'bg-[#273641] text-[#F5F4F0]'
                        : done
                          ? 'bg-[#718F7A]/15 text-[#4E6B57] dark:text-[#96B8A0]'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : <span>{s.step}</span>}
                    <span>{s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-7">
            {wizardStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                    Provider Display Name
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                    Target Environment
                  </label>
                  <select
                    value={draft.environment}
                    onChange={(e) => setDraft({ ...draft, environment: e.target.value })}
                    className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                  >
                    <option>Production Research (Demo)</option>
                    <option>Research Sandbox (Demo)</option>
                    <option>Evaluation Pipeline (Demo)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                    Organization Identifier
                  </label>
                  <input
                    type="text"
                    value={draft.organizationReference}
                    onChange={(e) =>
                      setDraft({ ...draft, organizationReference: e.target.value })
                    }
                    className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                    Official API Base URL
                  </label>
                  <input
                    type="text"
                    value={draft.apiBaseUrl}
                    onChange={(e) => setDraft({ ...draft, apiBaseUrl: e.target.value })}
                    className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {wizardStep === 2 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                      Authentication Method
                    </label>
                    <select
                      value={draft.authMethod}
                      onChange={(e) => setDraft({ ...draft, authMethod: e.target.value })}
                      className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                    >
                      <option>Organization API Key Reference (Vault-Backed)</option>
                      <option>Workspace-Scoped API Key Reference</option>
                      <option>Enterprise Proxy Secret Injection</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                      Masked Credential Reference (Demonstration Only)
                    </label>
                    <select
                      value={draft.credentialReference}
                      onChange={(e) =>
                        setDraft({ ...draft, credentialReference: e.target.value })
                      }
                      className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                    >
                      <option value="••••••••7A92">Production Research — ••••••••7A92</option>
                      <option value="••••••••3B18">Research Sandbox — ••••••••3B18</option>
                      <option value="••••••••9C41">Evaluation Pipeline — ••••••••9C41</option>
                    </select>
                  </div>
                </div>

                <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#536B7B] shrink-0 mt-0.5" />
                  <div className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    <div className="font-medium text-[var(--text-primary)] mb-1">
                      Secure Credential Storage Architecture
                    </div>
                    AETHER stores only non-sensitive credential metadata and masked references in
                    the administrative UI. In a live production deployment, actual Anthropic API
                    keys are generated inside your organization&apos;s authorized Anthropic Console
                    and vaulted within your own KMS/HSM secret store. Never enter live keys into a
                    frontend demonstration.
                  </div>
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                      Default Model Identifier
                    </label>
                    <select
                      value={draft.defaultModel}
                      onChange={(e) => setDraft({ ...draft, defaultModel: e.target.value })}
                      className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-[12.5px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                    >
                      {draft.availableModels.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label} ({m.id})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                      Rate Limit (Requests / Min)
                    </label>
                    <input
                      type="number"
                      min={100}
                      max={10000}
                      step={100}
                      value={draft.rateLimitRpm}
                      onChange={(e) =>
                        setDraft({ ...draft, rateLimitRpm: Number(e.target.value) || 0 })
                      }
                      className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] tabular-nums text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                      Daily Request Cap (Illustrative)
                    </label>
                    <input
                      type="number"
                      min={1000}
                      max={200000}
                      step={500}
                      value={draft.dailyRequestCap}
                      onChange={(e) =>
                        setDraft({ ...draft, dailyRequestCap: Number(e.target.value) || 0 })
                      }
                      className="w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-[13.5px] tabular-nums text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="text-[12px] font-medium text-[var(--text-primary)] mb-2.5">
                    Authorized Model Selection
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {draft.availableModels.map((m) => (
                      <label
                        key={m.id}
                        className="flex items-start gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 cursor-pointer hover:border-[var(--border-strong)] transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={m.enabled}
                          onChange={() => toggleModel(m.id)}
                          className="mt-1 accent-[#536B7B]"
                        />
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium text-[var(--text-primary)]">
                            {m.label}
                          </div>
                          <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                            {m.id}
                          </div>
                          <div className="mt-1">
                            <StatusBadge
                              label={m.classification}
                              tone={
                                m.classification.includes('Illustrative') ? 'copper' : 'brand'
                              }
                              dot={false}
                            />
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {wizardStep === 4 && (
              <div className="space-y-5">
                <div className="rounded-[10px] border border-[#B89563]/35 bg-[#B89563]/10 p-4 flex items-start gap-3 text-[12.5px] text-[var(--text-primary)]">
                  <AlertCircle className="h-4 w-4 text-[#B89563] mt-0.5 shrink-0" />
                  <div>
                    Completing this wizard saves a <strong>local demonstration configuration</strong>{' '}
                    in your browser. It does not transmit credentials or establish a live connection
                    to Anthropic.
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-5 text-[13px]">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      Provider &amp; Environment
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)] mt-1">
                      {draft.name} · {draft.environment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      Organization Reference
                    </dt>
                    <dd className="font-mono font-medium text-[var(--text-primary)] mt-1">
                      {draft.organizationReference}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      Authentication &amp; Reference
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)] mt-1">
                      {draft.authMethod} ({draft.credentialReference})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      Default Model &amp; Limits
                    </dt>
                    <dd className="font-medium text-[var(--text-primary)] mt-1 tabular-nums">
                      {draft.defaultModel} · {draft.rateLimitRpm} RPM / {draft.dailyRequestCap}{' '}
                      daily cap
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          {/* Wizard Action Footer */}
          <div className="px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={wizardStep === 1}
                onClick={() => setWizardStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] disabled:opacity-45 hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
              >
                Save Draft
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWizardOpen(false)}
                className="rounded-[9px] px-3 py-2 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Close
              </button>
              {wizardStep < 4 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
                >
                  Continue
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCompleteDemo}
                  className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  Complete Demonstration Setup
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Secondary Provider Pathways */}
      <div>
        <h2 className="text-[15px] font-medium text-[var(--text-primary)] mb-3.5">
          Optional Cloud &amp; Secondary Pathways (Unconfigured)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {secondaryProviders.map((prov) => (
            <button
              key={prov.id}
              type="button"
              onClick={() => setDrawerProvider(prov)}
              className="text-left rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 hover:border-[#91A5AA] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    {prov.vendor} · {prov.pathwayType}
                  </div>
                  <div className="text-[17px] font-medium text-[var(--text-primary)] mt-1">
                    {prov.name}
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                    {prov.description}
                  </p>
                </div>
                <StatusBadge label={prov.status} tone="neutral" />
              </div>
              <div className="text-[12px] font-medium text-[#536B7B]">
                Open pathway specifications →
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Provider Detail Drawer */}
      <Drawer
        open={drawerProvider !== null}
        onClose={() => setDrawerProvider(null)}
        title={drawerProvider?.name ?? ''}
        subtitle={drawerProvider ? `${drawerProvider.vendor} · ${drawerProvider.pathwayType}` : ''}
        badge={
          drawerProvider ? (
            <StatusBadge
              label={drawerProvider.status}
              tone={inferStatusTone(drawerProvider.status)}
            />
          ) : null
        }
        footer={
          drawerProvider?.featured ? (
            <button
              type="button"
              onClick={() => {
                setDrawerProvider(null);
                openWizard();
              }}
              className="rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
            >
              Launch Configuration Wizard
            </button>
          ) : null
        }
      >
        {drawerProvider && (
          <div className="space-y-6 text-[13px]">
            <div>
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)] mb-2">
                <Layers className="h-4 w-4 text-[#536B7B]" />
                Integration Overview
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {drawerProvider.description}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)] mb-2">
                <KeyRound className="h-4 w-4 text-[#536B7B]" />
                Configuration &amp; Credential Reference
              </div>
              <dl className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] divide-y divide-[var(--border-subtle)]">
                {[
                  ['Endpoint URL', drawerProvider.apiBaseUrl],
                  ['API Version', drawerProvider.apiVersion],
                  ['Credential Ref', drawerProvider.credentialReference],
                  ['Org Identifier', drawerProvider.organizationReference],
                  ['Connectivity', drawerProvider.connectivityStatus],
                ].map(([k, v]) => (
                  <div key={k} className="px-3.5 py-2.5 flex justify-between gap-3">
                    <dt className="text-[var(--text-secondary)]">{k}</dt>
                    <dd className="font-mono text-[12px] text-[var(--text-primary)] text-right break-all">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)] mb-2">
                <ShieldCheck className="h-4 w-4 text-[#536B7B]" />
                Connection Requirements
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-[var(--text-secondary)]">
                <li>Active commercial account directly owned by the client organization.</li>
                <li>Server-side secret vault (KMS/HSM) storing live credentials outside the browser.</li>
                <li>Explicit organizational review of acceptable use and data retention terms.</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)] mb-2">
                <BookOpen className="h-4 w-4 text-[#536B7B]" />
                Documentation References
              </div>
              <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 space-y-1.5 text-[12.5px] text-[var(--text-secondary)]">
                <div>• Official Anthropic API Specification (Messages API · v2023-06-01)</div>
                <div>• Meridian Internal Governance Charter (Compliance Vault)</div>
                <div>• Enterprise Secret Rotation Standard (90-day lifecycle)</div>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
