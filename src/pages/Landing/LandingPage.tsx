import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Shield,
  KeyRound,
  Layers,
  Receipt,
  Lock,
  FileCheck2,
  UserCheck,
  Activity,
} from 'lucide-react';
import { MarketingNav } from '../../components/navigation/MarketingNav';
import { MarketingFooter } from '../../components/layout/MarketingFooter';
import { ConsultationSection } from '../../components/forms/ConsultationSection';
import { PlatformPreview } from './PlatformPreview';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { useReveal } from '../../hooks/useReveal';

const SECURITY_MATRIX_ROWS = [
  { role: 'Org Administrator', scope: 'Full Governance', auth: 'Hardware MFA', state: 'Owner' },
  { role: 'Technical Admin', scope: 'Provider & Keys', auth: 'Hardware MFA', state: 'Scoped' },
  { role: 'Research Team', scope: 'Model Invocation', auth: 'SSO Verified', state: 'Bounded' },
  { role: 'Read-Only Auditor', scope: 'Logs & Billing', auth: 'SSO Verified', state: 'Observed' },
];

export const LandingPage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [activeMatrixIdx, setActiveMatrixIdx] = useState(0);

  const overviewReveal = useReveal();
  const providerReveal = useReveal();
  const securityReveal = useReveal();
  const previewReveal = useReveal();
  const closingReveal = useReveal();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () =>
      setPrefersReducedMotion(
        mq.matches || document.documentElement.classList.contains('reduce-motion')
      );
    check();
    mq.addEventListener('change', check);
    return () => mq.removeEventListener('change', check);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveMatrixIdx((i) => (i + 1) % SECURITY_MATRIX_ROWS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#27333D]">
      <MarketingNav />

      {/* 5.2 CINEMATIC HERO SECTION */}
      <section className="relative w-full min-h-[760px] lg:min-h-[820px] flex items-end lg:items-center overflow-hidden bg-[#273641]">
        {/* Video or reduced-motion static poster */}
        <div className="absolute inset-0">
          {prefersReducedMotion ? (
            <img
              src="/media/hero-poster.jpg"
              alt="Modern architectural glass and concrete facade"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              className="h-full w-full object-cover scale-[1.02]"
              src="/media/hero-architecture.mp4"
              poster="/media/hero-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
          )}
          {/* Restrained dark translucent architectural overlay for high readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1D2932]/88 via-[#273641]/72 to-[#273641]/48" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D2932]/80 via-transparent to-[#1D2932]/40" />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 pt-32 pb-16 lg:py-28">
          <div className="max-w-[740px]">
            <div
              className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#ECEFEF]/85 mb-6 animate-fade-up"
              style={{ animationDelay: '60ms' }}
            >
              <span className="h-px w-6 bg-[#B78A72]" />
              Enterprise AI Infrastructure
            </div>

            <h1
              className="text-[44px] sm:text-[60px] lg:text-[72px] leading-[1.03] tracking-[-0.025em] text-[#F5F4F0] font-normal animate-fade-up"
              style={{ animationDelay: '140ms' }}
            >
              Take control of your
              <br />
              <span className="font-serif-editorial italic text-[50px] sm:text-[68px] lg:text-[82px] text-[#F5F4F0] font-normal">
                AI infrastructure.
              </span>
            </h1>

            <p
              className="mt-6 max-w-[580px] text-[16px] sm:text-[17.5px] leading-[1.6] text-[#ECEFEF]/82 animate-fade-up"
              style={{ animationDelay: '240ms' }}
            >
              One environment for managing AI provider integrations, API access, organizational
              permissions, usage visibility and enterprise governance.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 animate-fade-up"
              style={{ animationDelay: '340ms' }}
            >
              <Link
                to="/app"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#F5F4F0] px-6 py-3.5 text-[14px] font-medium text-[#27333D] hover:bg-white transition-colors"
              >
                Explore the Platform
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#infrastructure"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-white/8 px-6 py-3.5 text-[14px] font-medium text-[#F5F4F0] hover:bg-white/14 transition-colors"
              >
                Discover Our Approach
              </a>
            </div>

            {/* Trust indicators (factual, no fake certifications) */}
            <div
              className="mt-12 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 animate-fade-up"
              style={{ animationDelay: '440ms' }}
            >
              {[
                'Independent administration',
                'Credential governance',
                'Transparent usage visibility',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[13px] text-[#ECEFEF]/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B78A72] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5.3 INFRASTRUCTURE OVERVIEW SECTION (Asymmetrical Editorial Grid) */}
      <section id="infrastructure" className="py-24 bg-[#F5F4F0]">
        <div
          ref={overviewReveal.ref}
          className={`mx-auto max-w-[1360px] px-5 sm:px-8 reveal-section ${
            overviewReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-[680px] mb-14">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#536B7B] mb-3">
              Built for Operational Independence
            </div>
            <h2 className="text-[34px] sm:text-[46px] leading-[1.08] tracking-[-0.02em] text-[#27333D]">
              Everything under{' '}
              <span className="font-serif-editorial italic text-[#536B7B]">your control.</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#73808A]">
              Manage the operational layers of your enterprise AI environment without unnecessary
              complexity.
            </p>
          </div>

          {/* Asymmetrical 12-column architectural grid: 7/5 then 5/7 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Panel 1: Provider Integrations (7 cols) */}
            <Link
              to="/app/integrations"
              className="group lg:col-span-7 rounded-[12px] border border-[#E1E4E2] bg-white p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-[#91A5AA] hover:bg-[#FDFDFB] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#536B7B]">
                    <Layers className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    01 · Infrastructure Layer
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-medium text-[#27333D]">
                    Provider Integrations
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#73808A] max-w-[440px]">
                    Centralize supported AI provider configurations and manage integration
                    visibility across official organizational pathways.
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#73808A] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#27333D]" />
              </div>

              {/* Architectural provider connection diagram */}
              <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0]/75 p-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4">
                  <div className="rounded-[8px] border border-[#E1E4E2] bg-white p-3">
                    <div className="text-[10px] uppercase tracking-[0.12em] text-[#73808A]">
                      Organization
                    </div>
                    <div className="text-[13px] font-medium text-[#27333D] mt-0.5">
                      Meridian Research
                    </div>
                    <div className="text-[11px] text-[#73808A] tabular-nums">ORG-DEMO-2048</div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 text-center">
                    <div className="w-full flex items-center gap-1">
                      <span className="h-px flex-1 bg-[#91A5AA]" />
                      <span className="rounded-full border border-[#B78A72]/40 bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#8E6550]">
                        Policy Boundary
                      </span>
                      <span className="h-px flex-1 bg-[#91A5AA]" />
                    </div>
                    <span className="text-[10.5px] text-[#73808A]">Official API Pathway</span>
                  </div>
                  <div className="rounded-[8px] border border-[#536B7B]/30 bg-white p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-[#536B7B]">
                        Primary Provider
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B89563]" />
                    </div>
                    <div className="text-[13px] font-medium text-[#27333D] mt-0.5">
                      Anthropic Claude
                    </div>
                    <div className="text-[11px] text-[#8A6B3E]">Configuration required</div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Panel 2: API Governance (5 cols) */}
            <Link
              to="/app/credentials"
              className="group lg:col-span-5 rounded-[12px] border border-[#E1E4E2] bg-white p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-[#91A5AA] hover:bg-[#FDFDFB] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#536B7B]">
                    <KeyRound className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    02 · Credential Control
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-medium text-[#27333D]">
                    API Governance
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#73808A]">
                    Manage credential lifecycle, access permissions and model-level restrictions.
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#73808A] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#27333D]" />
              </div>

              {/* Credential lifecycle visual */}
              <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0]/75 p-4 space-y-2.5">
                {[
                  { name: 'Production Research', ref: '••••••••7A92', role: 'Admin' },
                  { name: 'Research Sandbox', ref: '••••••••3B18', role: 'Restricted' },
                ].map((c) => (
                  <div
                    key={c.ref}
                    className="flex items-center justify-between rounded-[8px] border border-[#E1E4E2] bg-white px-3.5 py-2.5 text-[12px]"
                  >
                    <div>
                      <div className="font-medium text-[#27333D]">{c.name}</div>
                      <div className="font-mono text-[11px] text-[#536B7B]">{c.ref}</div>
                    </div>
                    <span className="rounded-full bg-[#ECEFEF] px-2.5 py-0.5 text-[10.5px] font-medium text-[#536B7B]">
                      {c.role}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between px-1 pt-1 text-[10.5px] text-[#73808A]">
                  <span>Created</span>
                  <span>→</span>
                  <span>Assigned</span>
                  <span>→</span>
                  <span className="text-[#B78A72] font-medium">Rotated</span>
                  <span>→</span>
                  <span>Revoked</span>
                </div>
              </div>
            </Link>

            {/* Panel 3: Financial Visibility (5 cols) */}
            <Link
              to="/app/billing"
              className="group lg:col-span-5 rounded-[12px] border border-[#E1E4E2] bg-white p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-[#91A5AA] hover:bg-[#FDFDFB] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#536B7B]">
                    <Receipt className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    03 · Cost Transparency
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-medium text-[#27333D]">
                    Financial Visibility
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#73808A]">
                    Monitor usage patterns, cost allocation and expenditure across teams.
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#73808A] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#27333D]" />
              </div>

              {/* Compact analytical SVG sparkline */}
              <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0]/75 p-4">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-[11px] text-[#73808A]">30-Day Estimate (Demo)</span>
                  <span className="text-[18px] font-medium text-[#27333D] tabular-nums">
                    $1,284.60
                  </span>
                </div>
                <svg viewBox="0 0 280 64" className="w-full h-16" aria-hidden="true">
                  <path
                    d="M 4 50 L 34 44 L 64 46 L 94 34 L 124 38 L 154 28 L 184 31 L 214 21 L 244 24 L 276 14"
                    fill="none"
                    stroke="#536B7B"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 4 50 L 34 44 L 64 46 L 94 34 L 124 38 L 154 28 L 184 31 L 214 21 L 244 24 L 276 14 L 276 60 L 4 60 Z"
                    fill="#536B7B"
                    fillOpacity="0.1"
                  />
                  <circle cx="276" cy="14" r="3.5" fill="#B78A72" />
                </svg>
              </div>
            </Link>

            {/* Panel 4: Enterprise Security (7 cols) */}
            <Link
              to="/app/security"
              className="group lg:col-span-7 rounded-[12px] border border-[#E1E4E2] bg-white p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-[#91A5AA] hover:bg-[#FDFDFB] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#536B7B]">
                    <Shield className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    04 · Security &amp; Auditability
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-medium text-[#27333D]">
                    Enterprise Security
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#73808A] max-w-[460px]">
                    Understand administrative access, security configuration, ownership
                    verification and audit activity in one unified register.
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#73808A] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#27333D]" />
              </div>

              {/* Layered authorization diagram */}
              <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0]/75 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Identity Layer', desc: 'SSO & Hardware MFA', icon: UserCheck },
                  { label: 'Permission Layer', desc: 'Role & Model Policies', icon: Lock },
                  { label: 'Compliance Layer', desc: 'Audit & Ownership Vault', icon: FileCheck2 },
                ].map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.label}
                      className="rounded-[8px] border border-[#E1E4E2] bg-white p-3.5"
                    >
                      <Icon className="h-4 w-4 text-[#536B7B] mb-2" />
                      <div className="text-[12.5px] font-medium text-[#27333D]">{layer.label}</div>
                      <div className="text-[11.5px] text-[#73808A] mt-0.5">{layer.desc}</div>
                    </div>
                  );
                })}
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5.4 PROVIDER ECOSYSTEM SECTION */}
      <section id="providers" className="py-24 bg-[#ECEFEF]/70 border-y border-[#E1E4E2]">
        <div
          ref={providerReveal.ref}
          className={`mx-auto max-w-[1360px] px-5 sm:px-8 reveal-section ${
            providerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-[620px]">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#536B7B] mb-3">
                Provider Ecosystem
              </div>
              <h2 className="text-[34px] sm:text-[44px] leading-[1.08] tracking-[-0.02em] text-[#27333D]">
                Your providers.{' '}
                <span className="font-serif-editorial italic text-[#536B7B]">
                  One governed environment.
                </span>
              </h2>
            </div>
            <p className="text-[14px] text-[#73808A] max-w-[380px]">
              Official API integration pathways structured for client-owned accounts. No live
              provider accounts are pre-connected in this demonstration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Primary Featured Provider: Anthropic Claude */}
            <div className="lg:col-span-8 rounded-[12px] border border-[#CBD1CE] bg-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E1E4E2]">
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B78A72]">
                      Primary Integration Showcase
                    </div>
                    <h3 className="mt-1.5 text-[26px] font-medium text-[#27333D]">
                      Anthropic Claude
                    </h3>
                    <p className="text-[13.5px] text-[#73808A] mt-0.5">
                      Official API integration pathway.
                    </p>
                  </div>
                  <StatusBadge label="Configuration required" tone="warning" />
                </div>

                <div className="mt-6">
                  <div className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#73808A] mb-4">
                    Available Management Capabilities
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      'API endpoint configuration',
                      'Model selection & routing defaults',
                      'Credential reference management',
                      'Request usage visibility',
                      'Access policy configuration',
                    ].map((cap) => (
                      <div key={cap} className="flex items-center gap-2.5 text-[14px] text-[#27333D]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ECEFEF] text-[#536B7B] shrink-0">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E1E4E2] flex flex-wrap items-center justify-between gap-4">
                <span className="text-[12px] text-[#73808A]">
                  Requires client&apos;s own authorized Anthropic commercial API account.
                </span>
                <Link
                  to="/app/integrations"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#273641] px-5 py-2.5 text-[13.5px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors"
                >
                  Explore Integration
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Secondary Illustrative Pathways */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {[
                {
                  name: 'AWS Bedrock Pathway',
                  note: 'Regional cloud deployment pathway for VPC-isolated enterprise teams.',
                },
                {
                  name: 'Google Cloud Vertex AI',
                  note: 'Enterprise cloud IAM governance pathway for multi-region workloads.',
                },
              ].map((sec) => (
                <div
                  key={sec.name}
                  className="flex-1 rounded-[12px] border border-[#E1E4E2] bg-[#F9F8F5] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#73808A]">
                        Optional Pathway
                      </span>
                      <StatusBadge label="Not configured" tone="neutral" />
                    </div>
                    <h4 className="text-[17px] font-medium text-[#27333D]">{sec.name}</h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#73808A]">{sec.note}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E1E4E2]">
                    <Link
                      to="/app/integrations"
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#536B7B] hover:text-[#27333D] transition-colors"
                    >
                      Inspect pathway architecture
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 SECURITY & GOVERNANCE SECTION (#273641) */}
      <section id="security" className="py-24 bg-[#273641] text-[#F5F4F0]">
        <div
          ref={securityReveal.ref}
          className={`mx-auto max-w-[1360px] px-5 sm:px-8 reveal-section ${
            securityReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left principles */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B78A72] mb-3">
                  Security &amp; Governance
                </div>
                <h2 className="text-[34px] sm:text-[46px] leading-[1.08] tracking-[-0.02em] text-[#F5F4F0]">
                  Control should never be an{' '}
                  <span className="font-serif-editorial italic text-[#ECEFEF]">afterthought.</span>
                </h2>
              </div>

              <div className="divide-y divide-white/12 border-y border-white/12">
                {[
                  {
                    num: '01',
                    title: 'Administrative ownership',
                    desc: 'Primary organization credentials, recovery emails, and billing instruments remain strictly under client custody.',
                  },
                  {
                    num: '02',
                    title: 'Credential lifecycle governance',
                    desc: 'Clear visibility from issuance through scheduled rotation to immediate administrative revocation.',
                  },
                  {
                    num: '03',
                    title: 'Role-based permissions',
                    desc: 'Separate executive governance, technical operations, research consumption, and read-only auditing.',
                  },
                  {
                    num: '04',
                    title: 'Auditable activity',
                    desc: 'Every configuration review, policy edit, and access change recorded in an exportable operational ledger.',
                  },
                ].map((p) => (
                  <div key={p.num} className="py-5 flex items-start gap-5">
                    <span className="text-[12px] font-mono text-[#B78A72] pt-0.5">{p.num}</span>
                    <div>
                      <h3 className="text-[16px] font-medium text-[#F5F4F0]">{p.title}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#91A5AA]">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right subtle animated access-control visualization */}
            <div className="lg:col-span-6">
              <div className="rounded-[12px] border border-white/14 bg-[#1F2C35] p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-[#91A5AA]">
                      Access Control Matrix · Live Model
                    </div>
                    <div className="text-[15px] font-medium text-[#F5F4F0] mt-1">
                      Meridian Research Group Policy Boundary
                    </div>
                  </div>
                  <Activity className="h-4 w-4 text-[#B78A72]" />
                </div>

                <div className="space-y-2.5">
                  {SECURITY_MATRIX_ROWS.map((row, idx) => {
                    const active = idx === activeMatrixIdx;
                    return (
                      <button
                        key={row.role}
                        type="button"
                        onClick={() => setActiveMatrixIdx(idx)}
                        className={`w-full text-left rounded-[10px] border px-4 py-3.5 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#B78A72]/60 bg-white/7'
                            : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`h-2 w-2 rounded-full transition-colors ${
                                active ? 'bg-[#B78A72]' : 'bg-[#536B7B]'
                              }`}
                            />
                            <span className="text-[13.5px] font-medium text-[#F5F4F0]">
                              {row.role}
                            </span>
                          </div>
                          <span className="text-[11px] uppercase tracking-[0.12em] text-[#91A5AA]">
                            {row.state}
                          </span>
                        </div>
                        <div className="mt-2 pl-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] text-[#91A5AA]">
                          <span>Scope: {row.scope}</span>
                          <span>Verification: {row.auth}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#91A5AA]">
                  <span>Architectural illustration — no compliance certifications implied.</span>
                  <Link
                    to="/app/compliance"
                    className="inline-flex items-center gap-1.5 text-[#F5F4F0] hover:text-[#B78A72] transition-colors font-medium"
                  >
                    Open Compliance Center
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.6 INTERACTIVE PLATFORM PREVIEW */}
      <section id="preview" className="py-24 bg-[#F5F4F0]">
        <div
          ref={previewReveal.ref}
          className={`mx-auto max-w-[1360px] px-5 sm:px-8 reveal-section ${
            previewReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-[660px]">
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#536B7B] mb-3">
                Live Environment Preview
              </div>
              <h2 className="text-[34px] sm:text-[44px] leading-[1.08] tracking-[-0.02em] text-[#27333D]">
                Inspect the operating console{' '}
                <span className="font-serif-editorial italic text-[#536B7B]">before you enter.</span>
              </h2>
            </div>
            <Link
              to="/app"
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#27333D] hover:text-[#536B7B] transition-colors"
            >
              Launch Full Interactive Dashboard
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <PlatformPreview />
        </div>
      </section>

      {/* 5.7 CLOSING CTA */}
      <section className="py-20 bg-[#ECEFEF] border-t border-[#E1E4E2]">
        <div
          ref={closingReveal.ref}
          className={`mx-auto max-w-[960px] px-5 sm:px-8 text-center reveal-section ${
            closingReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#536B7B] mb-4">
            Your AI Infrastructure · Your Rules
          </div>
          <h2 className="text-[34px] sm:text-[48px] leading-[1.08] tracking-[-0.02em] text-[#27333D]">
            Build an AI environment you can{' '}
            <span className="font-serif-editorial italic text-[#536B7B]">actually control.</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#73808A] max-w-[620px] mx-auto">
            Bring provider access, administrative governance and operational visibility into one
            structured environment.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-6 py-3.5 text-[14px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/app"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#CBD1CE] bg-white px-6 py-3.5 text-[14px] font-medium text-[#27333D] hover:bg-[#F9F8F5] transition-colors"
            >
              Explore Platform Demo
            </Link>
          </div>
        </div>
      </section>

      {/* 18. ENTERPRISE CONSULTATION & FOOTER */}
      <ConsultationSection />
      <MarketingFooter />
    </div>
  );
};
