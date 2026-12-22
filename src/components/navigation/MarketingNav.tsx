import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { AetherWordmark } from '../shared/BrandMark';
import { Modal } from '../modals/Modal';

interface MarketingNavProps {
  solidByDefault?: boolean;
}

const NAV_LINKS = [
  { label: 'Platform', href: '/#infrastructure', sectionId: 'infrastructure' },
  { label: 'Integrations', href: '/#providers', sectionId: 'providers' },
  { label: 'Security', href: '/#security', sectionId: 'security' },
  { label: 'Governance', href: '/#preview', sectionId: 'preview' },
  { label: 'Resources', href: '/#consultation', sectionId: 'consultation' },
];

export const MarketingNav: React.FC<MarketingNavProps> = ({ solidByDefault = false }) => {
  const [scrolled, setScrolled] = useState(solidByDefault);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('infrastructure');
  const [signInOpen, setSignInOpen] = useState(false);
  const [signInEmail, setSignInEmail] = useState('alex.morgan@meridian-research.demo');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (solidByDefault) {
      setScrolled(true);
      return;
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.sectionId);
        if (!el) return { id: item.sectionId, top: Infinity };
        return { id: item.sectionId, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 900) {
        setActiveSection(offsets[0].id);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [solidByDefault]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDemoSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSignInOpen(false);
    navigate('/app');
  };

  const isLightHeader = scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isLightHeader
            ? 'bg-[#F5F4F0]/95 border-b border-[#E1E4E2]'
            : 'bg-transparent border-b border-white/10'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Left: Brand */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#536B7B] rounded"
          >
            <AetherWordmark light={!isLightHeader} size="md" />
          </Link>

          {/* Center: Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.sectionId && scrolled;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.sectionId)}
                  className={`relative text-[13.5px] font-medium transition-colors py-1 cursor-pointer ${
                    isLightHeader
                      ? isActive
                        ? 'text-[#27333D]'
                        : 'text-[#73808A] hover:text-[#27333D]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#B78A72]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Sign In & Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSignInOpen(true)}
              className={`px-3.5 py-2 text-[13.5px] font-medium rounded-[10px] transition-colors cursor-pointer ${
                isLightHeader
                  ? 'text-[#27333D] hover:bg-[#ECEFEF]'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Sign In
            </button>
            <Link
              to="/app"
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-medium rounded-[10px] transition-colors ${
                isLightHeader
                  ? 'bg-[#273641] text-[#F5F4F0] hover:bg-[#354856]'
                  : 'bg-[#F5F4F0] text-[#27333D] hover:bg-white'
              }`}
            >
              Explore Platform
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className={`lg:hidden p-2 rounded-[10px] transition-colors ${
              isLightHeader
                ? 'text-[#27333D] hover:bg-[#ECEFEF]'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#F5F4F0] pt-[72px] flex flex-col justify-between animate-fade-in">
          <div className="px-6 py-8 flex flex-col gap-2">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#73808A] mb-3">
              Navigation
            </div>
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className="text-left py-3.5 text-[20px] font-serif-editorial text-[#27333D] border-b border-[#E1E4E2] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#73808A]" />
              </button>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="text-left py-3.5 text-[20px] font-serif-editorial text-[#27333D] border-b border-[#E1E4E2] flex items-center justify-between"
            >
              <span>Enterprise Consultation</span>
              <ArrowUpRight className="h-4 w-4 text-[#73808A]" />
            </Link>
          </div>

          <div className="p-6 border-t border-[#E1E4E2] bg-white space-y-3">
            <Link
              to="/app"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#273641] px-5 py-3 text-[14px] font-medium text-[#F5F4F0]"
            >
              Explore Platform
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSignInOpen(true);
              }}
              className="w-full rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0] px-5 py-3 text-[14px] font-medium text-[#27333D]"
            >
              Sign In (Demo Workspace)
            </button>
          </div>
        </div>
      )}

      {/* Demonstration Sign In Modal */}
      <Modal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        title="Sign in to AETHER Demonstration"
        subtitle="Meridian Research Group · Enterprise Research Environment"
        size="sm"
      >
        <form onSubmit={handleDemoSignIn} className="space-y-4">
          <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F5F4F0] p-3.5 flex items-start gap-2.5 text-[12px] text-[#73808A]">
            <ShieldCheck className="h-4 w-4 text-[#536B7B] shrink-0 mt-0.5" />
            <span>
              This is a frontend-only demonstration workspace. No password or live provider
              credentials are transmitted or verified.
            </span>
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#27333D] mb-1.5">
              Demonstration Administrator
            </label>
            <input
              type="email"
              value={signInEmail}
              onChange={(e) => setSignInEmail(e.target.value)}
              className="w-full rounded-[10px] border border-[#E1E4E2] bg-white px-3.5 py-2.5 text-[13.5px] text-[#27333D] focus:border-[#536B7B] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#27333D] mb-1.5">
              Workspace Profile
            </label>
            <div className="rounded-[10px] border border-[#E1E4E2] bg-[#F9F8F5] px-3.5 py-2.5 text-[13px] text-[#73808A]">
              Meridian Research Group (ORG-DEMO-2048)
            </div>
          </div>
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setSignInOpen(false)}
              className="rounded-[10px] border border-[#E1E4E2] px-4 py-2 text-[13px] font-medium text-[#27333D] hover:bg-[#ECEFEF] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[10px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors"
            >
              Enter Demonstration Workspace
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};
