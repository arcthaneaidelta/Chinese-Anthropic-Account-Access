import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AetherWordmark } from '../shared/BrandMark';
import { Modal } from '../modals/Modal';

type LegalDoc = 'privacy' | 'terms' | 'security' | null;

export const MarketingFooter: React.FC = () => {
  const [legalModal, setLegalModal] = useState<LegalDoc>(null);

  return (
    <footer className="bg-[#273641] text-[#ECEFEF] border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          {/* Column 1 */}
          <div className="space-y-4">
            <AetherWordmark light size="md" />
            <p className="text-[13.5px] leading-relaxed text-[#91A5AA] max-w-[260px]">
              Enterprise AI infrastructure, governed with clarity.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[10.5px] uppercase tracking-[0.14em] text-[#B78A72]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B78A72]" />
              Demonstration Environment
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#91A5AA] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link to="/app" className="text-[#ECEFEF]/85 hover:text-white transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/app/integrations"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Integrations
                </Link>
              </li>
              <li>
                <Link
                  to="/app/credentials"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  API Management
                </Link>
              </li>
              <li>
                <Link
                  to="/app/analytics"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#91A5AA] mb-4">
              Governance
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  to="/app/security"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Security
                </Link>
              </li>
              <li>
                <Link
                  to="/app/compliance"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Compliance
                </Link>
              </li>
              <li>
                <Link
                  to="/app/permissions"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Access Policies
                </Link>
              </li>
              <li>
                <Link
                  to="/app/audit-logs"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Audit History
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#91A5AA] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <Link
                  to="/contact"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/#consultation"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Consultation
                </a>
              </li>
              <li>
                <Link
                  to="/app/compliance"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  to="/app/billing"
                  className="text-[#ECEFEF]/85 hover:text-white transition-colors"
                >
                  Financial Visibility
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#91A5AA]">
          <div>
            Copyright 2026 AETHER. Frontend architectural demonstration — not affiliated with or
            authorized by Anthropic.
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('security')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Security
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={
          legalModal === 'privacy'
            ? 'Demonstration Privacy Notice'
            : legalModal === 'terms'
              ? 'Demonstration Scope & Terms'
              : 'Security Architecture Notice'
        }
        subtitle="AETHER Frontend Demonstration Environment"
        size="md"
      >
        <div className="space-y-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
          {legalModal === 'privacy' && (
            <>
              <p>
                AETHER runs entirely in your browser as a frontend-only demonstration. No personal
                data, consultation submissions, API credentials, or payment information are sent to
                any external server.
              </p>
              <p>
                Non-sensitive interface preferences (such as theme, layout density, and seeded demo
                record modifications) are stored locally in your browser&apos;s{' '}
                <code className="text-[12px] px-1.5 py-0.5 rounded bg-[var(--bg-secondary)]">
                  localStorage
                </code>{' '}
                and can be cleared at any time from Settings.
              </p>
            </>
          )}
          {legalModal === 'terms' && (
            <>
              <p>
                This environment demonstrates enterprise governance workflows for independently
                managed official AI API access. All organizations, team directories, usage metrics,
                invoices, and masked credential references are fictional demonstration data.
              </p>
              <p>
                AETHER does not provision, transfer, verify, or authorize an actual Anthropic
                account. Any commercial Anthropic agreement, account transfer, or delegated access
                must be executed directly with Anthropic under written authorization.
              </p>
            </>
          )}
          {legalModal === 'security' && (
            <>
              <p>
                In a production deployment, live credential custody, SSO/MFA enforcement, billing
                controls, and audit logging require an authorized backend infrastructure and direct
                integration with your organization&apos;s official AI provider account.
              </p>
              <p>
                No real API keys or secrets should ever be entered into this frontend demonstration.
              </p>
            </>
          )}
        </div>
      </Modal>
    </footer>
  );
};
