import React, { useState } from 'react';
import { Check, Copy, ArrowRight, Building2, Mail, ShieldCheck } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

interface ConsultationSectionProps {
  compactTop?: boolean;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  compactTop = false,
}) => {
  const { addToast } = useDemo();
  const [form, setForm] = useState({
    fullName: '',
    businessEmail: '',
    organization: '',
    requirements: '',
    method: 'Executive Architecture Review (Video)',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.businessEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail)) {
      next.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.organization.trim()) next.organization = 'Please specify your organization.';
    if (form.requirements.trim().length < 15) {
      next.requirements = 'Please describe your API access or governance priorities (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    addToast({
      title: 'Consultation brief recorded locally',
      description: 'Demonstration validation complete — no external email was sent.',
      variant: 'success',
    });
  };

  const handleCopyContact = async () => {
    const details =
      'AETHER Enterprise Architecture Desk (Demonstration)\nEmail: enterprise-advisory@aether-demo.example\nScope: Independent AI Provider Governance & Official API Onboarding';
    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
      addToast({
        title: 'Contact details copied',
        description: 'Demonstration advisory details copied to clipboard.',
        variant: 'info',
      });
      setTimeout(() => setCopied(false), 2600);
    } catch {
      addToast({
        title: 'Copy unavailable in this browser context',
        description: 'Advisory email: enterprise-advisory@aether-demo.example',
        variant: 'info',
      });
    }
  };

  return (
    <section
      id="consultation"
      className={`bg-[#F5F4F0] border-t border-[#E1E4E2] ${compactTop ? 'pt-14 pb-20' : 'py-24'}`}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#536B7B]">
              Enterprise Consultation
            </div>
            <h2 className="text-[36px] sm:text-[44px] leading-[1.08] tracking-[-0.02em] text-[#27333D]">
              Let&apos;s establish the{' '}
              <span className="font-serif-editorial italic text-[#536B7B]">right foundation.</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-[#73808A]">
              Tell us about your organization&apos;s API access requirements, administrative
              expectations and operational priorities.
            </p>

            <div className="pt-4 space-y-4 border-t border-[#E1E4E2]">
              <div className="flex items-start gap-3">
                <Building2 className="h-4 w-4 text-[#B78A72] mt-1 shrink-0" />
                <div>
                  <div className="text-[13px] font-medium text-[#27333D]">
                    Independent Account Architecture
                  </div>
                  <p className="text-[12.5px] text-[#73808A] mt-0.5">
                    Structured around direct client ownership of official provider accounts,
                    billing, and authentication recovery.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 text-[#536B7B] mt-1 shrink-0" />
                <div>
                  <div className="text-[13px] font-medium text-[#27333D]">
                    Authorized Commercial Pathways
                  </div>
                  <p className="text-[12.5px] text-[#73808A] mt-0.5">
                    Governance checklists aligned with explicit written provider consent and zero
                    retained third-party administrative access.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#73808A] mt-1 shrink-0" />
                <div>
                  <div className="text-[13px] font-medium text-[#27333D]">
                    Demonstration Contact Desk
                  </div>
                  <p className="text-[12.5px] text-[#73808A] mt-0.5">
                    enterprise-advisory@aether-demo.example
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right structured consultation form */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] border border-[#E1E4E2] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-5 animate-fade-in">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#718F7A]/15 text-[#4E6B57]">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-medium text-[#27333D]">
                      Consultation summary captured locally
                    </h3>
                    <p className="text-[13.5px] text-[#73808A] mt-1.5 leading-relaxed">
                      Thank you, <span className="text-[#27333D] font-medium">{form.fullName}</span>.
                      Your requirements brief for{' '}
                      <span className="text-[#27333D] font-medium">{form.organization}</span> has
                      been validated in this frontend demonstration.
                    </p>
                  </div>

                  <div className="rounded-[10px] border border-[#B89563]/35 bg-[#B89563]/8 p-4 text-[12.5px] text-[#6E532E]">
                    <strong>Demonstration Notice:</strong> Because AETHER operates as a frontend-only
                    demonstration without a backend server, no email has been transmitted. In a
                    production environment, this intake routes directly to your enterprise solutions
                    architect.
                  </div>

                  <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0] p-4 space-y-1.5 text-[12.5px]">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#73808A]">Business Email</span>
                      <span className="text-[#27333D] font-medium">{form.businessEmail}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#73808A]">Consultation Method</span>
                      <span className="text-[#27333D] font-medium">{form.method}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          fullName: '',
                          businessEmail: '',
                          organization: '',
                          requirements: '',
                          method: 'Executive Architecture Review (Video)',
                        });
                      }}
                      className="rounded-[10px] border border-[#E1E4E2] px-4 py-2.5 text-[13px] font-medium text-[#27333D] hover:bg-[#ECEFEF] transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyContact}
                      className="inline-flex items-center gap-2 rounded-[10px] bg-[#273641] px-4 py-2.5 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Details Copied' : 'Copy Contact Details'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-[12px] font-medium text-[#27333D] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-3.5 py-2.5 text-[13.5px] text-[#27333D] placeholder:text-[#73808A]/70 focus:border-[#536B7B] focus:bg-white focus:outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[11.5px] text-[#B87570]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-[12px] font-medium text-[#27333D] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={form.businessEmail}
                        onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                        placeholder="name@organization.com"
                        className="w-full rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-3.5 py-2.5 text-[13.5px] text-[#27333D] placeholder:text-[#73808A]/70 focus:border-[#536B7B] focus:bg-white focus:outline-none transition-colors"
                      />
                      {errors.businessEmail && (
                        <p className="mt-1 text-[11.5px] text-[#B87570]">{errors.businessEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-org"
                        className="block text-[12px] font-medium text-[#27333D] mb-1.5"
                      >
                        Organization *
                      </label>
                      <input
                        id="consult-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Meridian Research Group"
                        className="w-full rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-3.5 py-2.5 text-[13.5px] text-[#27333D] placeholder:text-[#73808A]/70 focus:border-[#536B7B] focus:bg-white focus:outline-none transition-colors"
                      />
                      {errors.organization && (
                        <p className="mt-1 text-[11.5px] text-[#B87570]">{errors.organization}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-method"
                        className="block text-[12px] font-medium text-[#27333D] mb-1.5"
                      >
                        Preferred Consultation Method
                      </label>
                      <select
                        id="consult-method"
                        value={form.method}
                        onChange={(e) => setForm({ ...form, method: e.target.value })}
                        className="w-full rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-3.5 py-2.5 text-[13.5px] text-[#27333D] focus:border-[#536B7B] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option>Executive Architecture Review (Video)</option>
                        <option>Security &amp; Compliance Briefing</option>
                        <option>Written Technical Specification</option>
                        <option>Direct Telephone Briefing</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-req"
                      className="block text-[12px] font-medium text-[#27333D] mb-1.5"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="consult-req"
                      rows={4}
                      value={form.requirements}
                      onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                      placeholder="Outline your target AI providers (e.g., official Anthropic Claude API), credential governance expectations, compliance priorities, and team size..."
                      className="w-full rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-3.5 py-2.5 text-[13.5px] text-[#27333D] placeholder:text-[#73808A]/70 focus:border-[#536B7B] focus:bg-white focus:outline-none transition-colors resize-none"
                    />
                    {errors.requirements && (
                      <p className="mt-1 text-[11.5px] text-[#B87570]">{errors.requirements}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-5 py-3 text-[13.5px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
                    >
                      Request a Consultation
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyContact}
                      className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-4 py-3 text-[13px] font-medium text-[#27333D] hover:bg-[#ECEFEF] transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-[#718F7A]" /> : <Copy className="h-3.5 w-3.5 text-[#73808A]" />}
                      {copied ? 'Copied' : 'Copy Contact Details'}
                    </button>
                  </div>

                  <p className="text-[11.5px] text-[#73808A]">
                    Frontend demonstration form: submitting validates inputs locally and displays a
                    confirmation preview without transmitting external messages.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
