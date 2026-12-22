import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  KeyRound,
  SlidersHorizontal,
  Users,
  Shield,
  ScrollText,
  BarChart3,
  Receipt,
  FileCheck2,
  Settings,
  Search,
  Bell,
  HelpCircle,
  ChevronDown,
  Menu,
  X,
  LogOut,
  RotateCcw,
  ExternalLink,
  Check,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { AetherWordmark, BrandMark } from '../shared/BrandMark';
import { useDemo } from '../../context/DemoContext';
import { Modal } from '../modals/Modal';

interface NavGroup {
  label: string;
  items: {
    label: string;
    to: string;
    end?: boolean;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'OVERVIEW',
    items: [{ label: 'Dashboard', to: '/app', end: true, icon: LayoutDashboard }],
  },
  {
    label: 'INFRASTRUCTURE',
    items: [
      { label: 'Integrations', to: '/app/integrations', icon: Layers },
      { label: 'API Credentials', to: '/app/credentials', icon: KeyRound },
      { label: 'Model Access', to: '/app/permissions', icon: SlidersHorizontal },
    ],
  },
  {
    label: 'ORGANIZATION',
    items: [
      { label: 'Team & Roles', to: '/app/organization', icon: Users },
      { label: 'Security Center', to: '/app/security', icon: Shield },
      { label: 'Audit Logs', to: '/app/audit-logs', icon: ScrollText },
    ],
  },
  {
    label: 'FINANCE',
    items: [
      { label: 'Usage Analytics', to: '/app/analytics', icon: BarChart3 },
      { label: 'Billing', to: '/app/billing', icon: Receipt },
    ],
  },
  {
    label: 'GOVERNANCE',
    items: [{ label: 'Compliance Center', to: '/app/compliance', icon: FileCheck2 }],
  },
  {
    label: 'SYSTEM',
    items: [{ label: 'Settings', to: '/app/settings', icon: Settings }],
  },
];

const ROUTE_TITLES: Record<string, string> = {
  '/app': 'Dashboard Overview',
  '/app/integrations': 'Provider Integrations',
  '/app/credentials': 'API Credentials',
  '/app/permissions': 'Model Access Policies',
  '/app/organization': 'Team & Organization',
  '/app/security': 'Security Center',
  '/app/audit-logs': 'Audit Logs',
  '/app/analytics': 'Usage Analytics',
  '/app/billing': 'Billing & Cost Management',
  '/app/compliance': 'Compliance & Authorization Center',
  '/app/settings': 'Settings',
};

export const DashboardLayout: React.FC = () => {
  const {
    workspaces,
    activeWorkspace,
    setActiveWorkspaceId,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    credentials,
    teamMembers,
    auditLogs,
    resetDemoData,
    addToast,
    settings,
  } = useDemo();

  const location = useLocation();
  const navigate = useNavigate();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [tabletCollapsed, setTabletCollapsed] = useState(false);
  const [wsDropdownOpen, setWsDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [demoNoticeOpen, setDemoNoticeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Enterprise Console';

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { type: string; title: string; subtitle: string; to: string }[] = [];

    for (const group of NAV_GROUPS) {
      for (const item of group.items) {
        if (item.label.toLowerCase().includes(q) || group.label.toLowerCase().includes(q)) {
          results.push({
            type: 'Page',
            title: item.label,
            subtitle: group.label,
            to: item.to,
          });
        }
      }
    }

    for (const cred of credentials) {
      if (
        cred.name.toLowerCase().includes(q) ||
        cred.maskedRef.toLowerCase().includes(q) ||
        cred.provider.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Credential',
          title: cred.name,
          subtitle: `${cred.provider} · ${cred.maskedRef}`,
          to: '/app/credentials',
        });
      }
    }

    for (const m of teamMembers) {
      if (
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Member',
          title: m.name,
          subtitle: `${m.role} · ${m.department}`,
          to: '/app/organization',
        });
      }
    }

    for (const log of auditLogs.slice(0, 8)) {
      if (
        log.event.toLowerCase().includes(q) ||
        log.resource.toLowerCase().includes(q) ||
        log.category.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Audit',
          title: log.event,
          subtitle: `${log.user} · ${log.timestamp}`,
          to: '/app/audit-logs',
        });
      }
    }

    return results.slice(0, 8);
  }, [searchQuery, credentials, teamMembers, auditLogs]);

  const closePopovers = () => {
    setWsDropdownOpen(false);
    setNotifOpen(false);
    setHelpOpen(false);
    setProfileOpen(false);
  };

  const handleSignOutDemo = () => {
    closePopovers();
    addToast({
      title: 'Signed out of demonstration session',
      description: 'Returned to the AETHER overview page.',
      variant: 'info',
    });
    navigate('/');
  };

  const renderSidebarNav = (collapsed = false, onNavigate?: () => void) => (
    <div className="flex h-full flex-col bg-[var(--surface)] border-r border-[var(--border-subtle)]">
      {/* Brand header */}
      <div className="h-[72px] flex items-center justify-between px-5 border-b border-[var(--border-subtle)] shrink-0">
        <Link
          to="/"
          className="focus:outline-none"
          title="Return to AETHER homepage"
        >
          {collapsed ? (
            <BrandMark size={24} strokeColor="var(--text-primary)" accentColor="#B78A72" />
          ) : (
            <AetherWordmark size="sm" />
          )}
        </Link>
        <button
          type="button"
          onClick={() => setTabletCollapsed((c) => !c)}
          className="hidden md:inline-flex xl:hidden rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      {/* Organization badge */}
      {!collapsed && (
        <div className="px-4 pt-4 pb-2 shrink-0">
          <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2.5">
            <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Organization
            </div>
            <div className="text-[12.5px] font-medium text-[var(--text-primary)] truncate mt-0.5">
              {settings.general.organizationName}
            </div>
            <div className="text-[11px] text-[var(--text-secondary)] truncate">
              {activeWorkspace.organizationId}
            </div>
          </div>
        </div>
      )}

      {/* Navigation list */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5" aria-label="Platform sidebar">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `group flex items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-[13px] font-medium transition-colors ${
                        collapsed ? 'justify-center' : ''
                      } ${
                        isActive
                          ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive
                              ? 'text-[#B78A72]'
                              : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                          }`}
                        />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Workspace Status & Admin Profile */}
      <div className="border-t border-[var(--border-subtle)] p-3.5 shrink-0 space-y-2.5">
        {!collapsed && (
          <button
            type="button"
            onClick={() => setDemoNoticeOpen(true)}
            className="w-full flex items-center justify-between rounded-[9px] border border-[#B78A72]/30 bg-[#B78A72]/8 px-3 py-2 text-left hover:bg-[#B78A72]/14 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B78A72] shrink-0" />
              <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#8E6550] dark:text-[#D5AA92] truncate">
                Demo Environment
              </span>
            </div>
            <span className="text-[10.5px] text-[var(--text-secondary)]">Info</span>
          </button>
        )}

        <Link
          to="/app/settings"
          onClick={onNavigate}
          className={`flex items-center gap-2.5 rounded-[9px] p-1.5 hover:bg-[var(--surface-subtle)] transition-colors ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="h-8 w-8 rounded-full bg-[#273641] text-[#F5F4F0] flex items-center justify-center text-[11.5px] font-medium shrink-0">
            AM
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-[12.5px] font-medium text-[var(--text-primary)] truncate">
                Alex Morgan
              </div>
              <div className="text-[11px] text-[var(--text-secondary)] truncate">
                Administrator
              </div>
            </div>
          )}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex">
      {/* Desktop / Tablet Fixed Sidebar */}
      <aside
        className={`hidden md:block fixed top-0 bottom-0 left-0 z-30 transition-[width] duration-200 ${
          tabletCollapsed ? 'w-[72px] xl:w-[252px]' : 'w-[252px]'
        }`}
      >
        {renderSidebarNav(tabletCollapsed)}
      </aside>

      {/* Mobile Slide-Out Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-[#273641]/45"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[272px] max-w-[85vw] h-full">
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="absolute top-5 right-4 z-20 rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
              aria-label="Close navigation drawer"
            >
              <X className="h-4 w-4" />
            </button>
            {renderSidebarNav(false, () => setMobileNavOpen(false))}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-[padding] duration-200 ${
          tabletCollapsed ? 'md:pl-[72px] xl:pl-[252px]' : 'md:pl-[252px]'
        }`}
      >
        {/* Top Header (72px) */}
        <header className="sticky top-0 z-20 h-[72px] border-b border-[var(--border-subtle)] bg-[var(--surface)]/95 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu + Breadcrumb + Workspace Selector */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="md:hidden rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-2 text-[12.5px] min-w-0">
              <Link
                to="/app"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                AETHER
              </Link>
              <span className="text-[var(--border-strong)]">/</span>
              <span className="font-medium text-[var(--text-primary)] truncate">
                {pageTitle}
              </span>
            </div>

            {/* Workspace Selector */}
            <div className="relative ml-0 sm:ml-2">
              <button
                type="button"
                onClick={() => {
                  const next = !wsDropdownOpen;
                  closePopovers();
                  setWsDropdownOpen(next);
                }}
                className="inline-flex items-center gap-2 rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors max-w-[200px] sm:max-w-[240px] cursor-pointer"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#536B7B] shrink-0" />
                <span className="truncate">{activeWorkspace.name}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[var(--text-secondary)] shrink-0" />
              </button>

              {wsDropdownOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-[11px] border border-[var(--border-subtle)] bg-[var(--surface)] p-1.5 shadow-[0_14px_32px_rgba(39,51,61,0.12)] z-40 animate-fade-in">
                  <div className="px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Switch Workspace (Demo)
                  </div>
                  {workspaces.map((ws) => {
                    const selected = ws.id === activeWorkspace.id;
                    return (
                      <button
                        key={ws.id}
                        type="button"
                        onClick={() => {
                          setActiveWorkspaceId(ws.id);
                          setWsDropdownOpen(false);
                        }}
                        className={`w-full flex items-start justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--bg-secondary)]'
                            : 'hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-medium text-[var(--text-primary)] truncate">
                            {ws.name}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">
                            {ws.environment} · {ws.region}
                          </div>
                        </div>
                        {selected && <Check className="h-3.5 w-3.5 text-[#536B7B] mt-0.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Search + Demo Pill + Notifications + Help + Profile */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Search */}
            <div className="relative hidden lg:block w-60 xl:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-secondary)]" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pages, keys, users..."
                aria-label="Search workspace"
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] pl-9 pr-3 py-1.5 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/80 focus:border-[#536B7B] focus:bg-[var(--surface)] focus:outline-none transition-colors"
              />

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 mt-2 w-80 rounded-[11px] border border-[var(--border-subtle)] bg-[var(--surface)] p-1.5 shadow-[0_14px_32px_rgba(39,51,61,0.12)] z-40">
                  {searchResults.length === 0 ? (
                    <div className="px-3 py-4 text-center text-[12px] text-[var(--text-secondary)]">
                      No matching pages or demonstration records.
                    </div>
                  ) : (
                    searchResults.map((res, idx) => (
                      <button
                        key={`${res.to}-${idx}`}
                        type="button"
                        onMouseDown={() => {
                          navigate(res.to);
                          setSearchQuery('');
                          setSearchFocused(false);
                        }}
                        className="w-full flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[12.5px] font-medium text-[var(--text-primary)] truncate">
                            {res.title}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)] truncate">
                            {res.subtitle}
                          </div>
                        </div>
                        <span className="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] shrink-0">
                          {res.type}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Persistent DEMO ENVIRONMENT Pill */}
            <button
              type="button"
              onClick={() => setDemoNoticeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#B78A72]/40 bg-[#B78A72]/10 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#8E6550] dark:text-[#D5AA92] hover:bg-[#B78A72]/16 transition-colors cursor-pointer"
              title="View demonstration environment notice"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#B78A72]" />
              Demo Environment
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !notifOpen;
                  closePopovers();
                  setNotifOpen(next);
                }}
                className="relative rounded-[9px] p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#B78A72]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[0_16px_40px_rgba(39,51,61,0.14)] z-40 overflow-hidden animate-fade-in">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
                    <span className="text-[13px] font-medium text-[var(--text-primary)]">
                      Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11.5px] font-medium text-[#536B7B] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border-subtle)]">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          navigate(n.route);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer ${
                          n.read ? 'opacity-75' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[12.5px] font-medium text-[var(--text-primary)]">
                            {n.title}
                          </span>
                          {!n.read && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#B78A72] mt-1.5 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11.5px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                          {n.description}
                        </p>
                        <div className="text-[10.5px] text-[var(--text-secondary)] mt-1.5">
                          {n.category} · {n.timestamp}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Help */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !helpOpen;
                  closePopovers();
                  setHelpOpen(next);
                }}
                className="rounded-[9px] p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                aria-label="Help and documentation"
              >
                <HelpCircle className="h-4 w-4" />
              </button>

              {helpOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-4 shadow-[0_16px_40px_rgba(39,51,61,0.14)] z-40 space-y-3 animate-fade-in">
                  <div className="text-[13px] font-medium text-[var(--text-primary)]">
                    AETHER Demonstration Guide
                  </div>
                  <p className="text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    All controls, wizards, permission matrices, credential lifecycles, and CSV
                    exports are interactive using seeded Meridian Research Group data.
                  </p>
                  <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col gap-1.5 text-[12px]">
                    <Link
                      to="/app/compliance"
                      onClick={() => setHelpOpen(false)}
                      className="text-[#536B7B] hover:underline"
                    >
                      Review Authorization &amp; Compliance →
                    </Link>
                    <Link
                      to="/contact"
                      onClick={() => setHelpOpen(false)}
                      className="text-[#536B7B] hover:underline"
                    >
                      Schedule Enterprise Consultation →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !profileOpen;
                  closePopovers();
                  setProfileOpen(next);
                }}
                className="flex items-center gap-2 rounded-[9px] p-1 pr-2 hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
                aria-label="Account menu"
              >
                <div className="h-8 w-8 rounded-full bg-[#273641] text-[#F5F4F0] flex items-center justify-center text-[11.5px] font-medium">
                  AM
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-[var(--text-secondary)] hidden sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-1.5 shadow-[0_16px_40px_rgba(39,51,61,0.14)] z-40 animate-fade-in">
                  <div className="px-3 py-2.5 border-b border-[var(--border-subtle)]">
                    <div className="text-[13px] font-medium text-[var(--text-primary)]">
                      Alex Morgan
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)] truncate">
                      alex.morgan@meridian-research.demo
                    </div>
                  </div>
                  <div className="py-1 space-y-0.5">
                    <Link
                      to="/app/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                    >
                      <Settings className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                      Account Settings
                    </Link>
                    <Link
                      to="/"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                      Marketing Overview
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        resetDemoData();
                      }}
                      className="w-full flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[12.5px] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                      Reset Demo Data
                    </button>
                  </div>
                  <div className="pt-1 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={handleSignOutDemo}
                      className="w-full flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[12.5px] text-[#B87570] hover:bg-[#B87570]/10 cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out (Demo)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Scrollable Content Container */}
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Outlet />
        </main>
      </div>

      {/* Demo Environment Disclaimer Modal */}
      <Modal
        open={demoNoticeOpen}
        onClose={() => setDemoNoticeOpen(false)}
        title="AETHER Demonstration Environment"
        subtitle="Meridian Research Group · ORG-DEMO-2048"
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setDemoNoticeOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--border-subtle)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Seeded Data
            </button>
            <button
              type="button"
              onClick={() => setDemoNoticeOpen(false)}
              className="rounded-[9px] bg-[#273641] px-4 py-2 text-[12.5px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
            >
              Continue Exploring
            </button>
          </>
        }
      >
        <div className="space-y-3 text-[13px] leading-relaxed text-[var(--text-secondary)]">
          <p>
            You are interacting with a frontend-only enterprise SaaS demonstration illustrating how
            an organization can independently govern official AI provider integrations, credentials,
            model policies, expenditure, and legal compliance records.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              All metrics, credentials (<code className="text-[12px]">••••••••7A92</code>),
              invoices, users, and audit events are fictional demonstration records.
            </li>
            <li>
              This demo does <strong>not</strong> own, provision, transfer, verify, or authorize an
              actual Anthropic account.
            </li>
            <li>
              Interactive changes persist locally in your browser so you can test workflows
              realistically without transmitting data externally.
            </li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};
