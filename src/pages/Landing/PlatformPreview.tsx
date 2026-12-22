import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  KeyRound,
  Layers,
  Shield,
  BarChart3,
  Receipt,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SEEDED_USAGE_90D } from '../../data/demoData';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { formatCurrency, formatNumber } from '../../utils/export';

type PreviewTab = 'usage' | 'providers' | 'credentials' | 'security' | 'billing';

const TABS: { id: PreviewTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'usage', label: 'Usage Overview', icon: BarChart3 },
  { id: 'providers', label: 'Provider Config', icon: Layers },
  { id: 'credentials', label: 'Credentials', icon: KeyRound },
  { id: 'security', label: 'Security Status', icon: Shield },
  { id: 'billing', label: 'Billing Visibility', icon: Receipt },
];

export const PlatformPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('usage');
  const recent14 = SEEDED_USAGE_90D.slice(-14);
  const maxReq = Math.max(...recent14.map((d) => d.requests));

  return (
    <div className="relative rounded-[14px] border border-[#E1E4E2] bg-white shadow-[0_24px_60px_rgba(39,51,61,0.08)] overflow-hidden">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E1E4E2] bg-[#F9F8F5] px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E1E4E2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E1E4E2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E1E4E2]" />
          </div>
          <div className="h-4 w-px bg-[#E1E4E2]" />
          <span className="text-[12px] font-medium text-[#27333D]">
            Meridian Research Group
          </span>
          <span className="hidden sm:inline text-[11.5px] text-[#73808A]">
            / Enterprise Research Environment
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#B78A72]/35 bg-[#B78A72]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#8E6550]">
            Demo Environment
          </span>
        </div>
      </div>

      {/* Interactive shell */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[440px]">
        {/* Left mini sidebar */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#E1E4E2] bg-[#FDFDFC] p-3.5">
          <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#73808A] px-2.5 mb-2">
            Interactive Preview
          </div>
          <div className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2.5 rounded-[9px] px-3 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#ECEFEF] text-[#27333D]'
                      : 'text-[#73808A] hover:bg-[#F5F4F0] hover:text-[#27333D]'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#536B7B]' : 'text-[#73808A]'}`}
                  />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block mt-6 pt-5 border-t border-[#E1E4E2] px-2.5 space-y-2">
            <div className="text-[11px] font-medium text-[#27333D]">Primary Pathway</div>
            <div className="rounded-[9px] border border-[#E1E4E2] bg-[#F5F4F0] p-2.5">
              <div className="text-[12px] font-medium text-[#27333D]">Anthropic Claude</div>
              <div className="text-[11px] text-[#8A6B3E] mt-0.5">Configuration required</div>
            </div>
          </div>
        </div>

        {/* Right live preview viewport */}
        <div className="lg:col-span-9 p-5 sm:p-7 bg-[#F5F4F0]/55 flex flex-col justify-between">
          {activeTab === 'usage' && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[15px] font-medium text-[#27333D]">
                    30-Day API Activity Snapshot
                  </div>
                  <div className="text-[12px] text-[#73808A]">
                    Illustrative demonstration volume across Meridian Research Group
                  </div>
                </div>
                <span className="text-[11px] text-[#73808A] tabular-nums">
                  128,450 requests · $1,284.60 est.
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'API Requests', value: '128,450' },
                  { label: 'Estimated Cost', value: '$1,284.60' },
                  { label: 'Active Credentials', value: '04' },
                  { label: 'Security Events', value: '02' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[10px] border border-[#E1E4E2] bg-white px-3.5 py-3"
                  >
                    <div className="text-[11px] text-[#73808A]">{m.label}</div>
                    <div className="text-[18px] font-medium text-[#27333D] tabular-nums mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Compact SVG bar visualization */}
              <div className="rounded-[10px] border border-[#E1E4E2] bg-white p-4">
                <div className="flex items-center justify-between text-[11.5px] text-[#73808A] mb-3">
                  <span>Daily Request Volume (Last 14 Days · Illustrative)</span>
                  <span className="tabular-nums text-[#536B7B] font-medium">Anthropic Claude</span>
                </div>
                <div className="flex items-end gap-1.5 h-[132px] pt-2">
                  {recent14.map((d) => {
                    const pct = Math.max(12, Math.round((d.requests / maxReq) * 100));
                    return (
                      <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                        <div
                          className="w-full rounded-t-[4px] bg-[#536B7B]/80 group-hover:bg-[#B78A72] transition-colors"
                          style={{ height: `${pct}%` }}
                          title={`${d.label}: ${formatNumber(d.requests)} reqs (${formatCurrency(d.cost)})`}
                        />
                        <span className="text-[9px] text-[#73808A] hidden sm:block truncate">
                          {d.label.split(' ')[1]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'providers' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[15px] font-medium text-[#27333D]">
                    Anthropic Claude — Official API Pathway
                  </div>
                  <div className="text-[12px] text-[#73808A]">
                    Direct organizational integration parameters
                  </div>
                </div>
                <StatusBadge label="Configuration required" tone="warning" />
              </div>

              <div className="rounded-[10px] border border-[#E1E4E2] bg-white divide-y divide-[#E1E4E2]">
                {[
                  ['API Base URL', 'https://api.anthropic.com'],
                  ['API Version', '2023-06-01'],
                  ['Organization Reference', 'ORG-DEMO-2048'],
                  ['Credential Reference', '••••••••7A92 (Masked Demo Reference)'],
                  ['API Connectivity', 'Not verified — awaiting authorized account'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-[12.5px]"
                  >
                    <span className="text-[#73808A]">{k}</span>
                    <span className="font-medium text-[#27333D] tabular-nums">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'credentials' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <div className="text-[15px] font-medium text-[#27333D]">
                  Governed Credential Inventory
                </div>
                <div className="text-[12px] text-[#73808A]">
                  Masked demonstration references — live keys require an authorized backend vault
                </div>
              </div>
              <div className="rounded-[10px] border border-[#E1E4E2] bg-white overflow-hidden">
                <table className="w-full text-left text-[12.5px]">
                  <thead className="bg-[#F9F8F5] text-[#73808A] border-b border-[#E1E4E2]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Credential</th>
                      <th className="px-4 py-2.5 font-medium">Reference</th>
                      <th className="px-4 py-2.5 font-medium hidden sm:table-cell">Scope</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E1E4E2]">
                    {[
                      ['Production Research', '••••••••7A92', 'Administrator', 'Active in demo'],
                      ['Research Sandbox', '••••••••3B18', 'Restricted', 'Active in demo'],
                      ['Evaluation Pipeline', '••••••••9C41', 'Model Invocation', 'Active in demo'],
                      ['Legacy Pilot Reference', '••••••••0A14', 'Restricted', 'Revoked'],
                    ].map(([name, ref, scope, status]) => (
                      <tr key={name}>
                        <td className="px-4 py-2.5 font-medium text-[#27333D]">{name}</td>
                        <td className="px-4 py-2.5 font-mono text-[12px] text-[#536B7B]">{ref}</td>
                        <td className="px-4 py-2.5 text-[#73808A] hidden sm:table-cell">{scope}</td>
                        <td className="px-4 py-2.5">
                          <StatusBadge
                            label={status}
                            tone={status === 'Revoked' ? 'danger' : 'success'}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <div className="text-[15px] font-medium text-[#27333D]">
                  Security &amp; Ownership Posture
                </div>
                <div className="text-[12px] text-[#73808A]">
                  Simulated governance controls distinguishing demo state from live setup
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    title: 'Multi-Factor Authentication',
                    status: '5 of 6 enrolled (Demo)',
                    ok: true,
                  },
                  {
                    title: 'Credential Rotation Policy',
                    status: '90-day cycle active (Demo)',
                    ok: true,
                  },
                  {
                    title: 'Account Recovery Ownership',
                    status: 'Requires live provider verification',
                    ok: false,
                  },
                  {
                    title: 'Commercial Authorization',
                    status: 'Documentation required',
                    ok: false,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[10px] border border-[#E1E4E2] bg-white p-4 flex items-start gap-3"
                  >
                    {item.ok ? (
                      <CheckCircle2 className="h-4 w-4 text-[#718F7A] mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-[#B89563] mt-0.5 shrink-0" />
                    )}
                    <div>
                      <div className="text-[13px] font-medium text-[#27333D]">{item.title}</div>
                      <div className="text-[12px] text-[#73808A] mt-0.5">{item.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-medium text-[#27333D]">
                    Financial &amp; Budget Visibility
                  </div>
                  <div className="text-[12px] text-[#73808A]">
                    Direct billing ownership through your official provider account
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[#B78A72] tabular-nums">
                  64.2% of $2,000 threshold
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E1E4E2] bg-white p-4 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12px] text-[#73808A]">
                    Current Demonstration-Period Expenditure
                  </span>
                  <span className="text-[22px] font-medium text-[#27333D] tabular-nums">
                    $1,284.60
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#ECEFEF] overflow-hidden">
                  <div className="h-full rounded-full bg-[#536B7B]" style={{ width: '64.2%' }} />
                </div>
                <div className="flex justify-between text-[11.5px] text-[#73808A]">
                  <span>Previous period: $1,142.80</span>
                  <span>Warning alert at 75% ($1,500.00)</span>
                </div>
              </div>
            </div>
          )}

          {/* Bottom floating bar with Enter CTA */}
          <div className="mt-6 pt-4 border-t border-[#E1E4E2] flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-[#73808A]">
              Explore all 11 interactive enterprise management modules with live seeded controls.
            </span>
            <Link
              to="/app"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors"
            >
              Enter the Platform
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
