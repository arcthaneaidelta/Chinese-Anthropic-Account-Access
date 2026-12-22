import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { DemoProvider, useDemo } from './context/DemoContext';
import { LoadingExperience } from './components/feedback/LoadingExperience';
import { ToastContainer } from './components/feedback/ToastContainer';
import { LandingPage } from './pages/Landing/LandingPage';
import { ContactPage } from './pages/Landing/ContactPage';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Lazy-load internal dashboard pages for fast initial landing performance
const DashboardOverviewPage = lazy(() =>
  import('./pages/Dashboard/DashboardOverviewPage').then((m) => ({
    default: m.DashboardOverviewPage,
  }))
);
const IntegrationsPage = lazy(() =>
  import('./pages/Integrations/IntegrationsPage').then((m) => ({
    default: m.IntegrationsPage,
  }))
);
const CredentialsPage = lazy(() =>
  import('./pages/Credentials/CredentialsPage').then((m) => ({
    default: m.CredentialsPage,
  }))
);
const PermissionsPage = lazy(() =>
  import('./pages/Permissions/PermissionsPage').then((m) => ({
    default: m.PermissionsPage,
  }))
);
const OrganizationPage = lazy(() =>
  import('./pages/Organization/OrganizationPage').then((m) => ({
    default: m.OrganizationPage,
  }))
);
const SecurityPage = lazy(() =>
  import('./pages/Security/SecurityPage').then((m) => ({
    default: m.SecurityPage,
  }))
);
const AnalyticsPage = lazy(() =>
  import('./pages/Analytics/AnalyticsPage').then((m) => ({
    default: m.AnalyticsPage,
  }))
);
const BillingPage = lazy(() =>
  import('./pages/Billing/BillingPage').then((m) => ({
    default: m.BillingPage,
  }))
);
const CompliancePage = lazy(() =>
  import('./pages/Compliance/CompliancePage').then((m) => ({
    default: m.CompliancePage,
  }))
);
const AuditLogsPage = lazy(() =>
  import('./pages/AuditLogs/AuditLogsPage').then((m) => ({
    default: m.AuditLogsPage,
  }))
);
const SettingsPage = lazy(() =>
  import('./pages/Settings/SettingsPage').then((m) => ({
    default: m.SettingsPage,
  }))
);

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div className="space-y-5 py-4 animate-fade-in">
    <div className="h-8 w-56 rounded-lg skeleton-line" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="h-28 rounded-[12px] skeleton-line" />
      <div className="h-28 rounded-[12px] skeleton-line" />
      <div className="h-28 rounded-[12px] skeleton-line" />
    </div>
    <div className="h-64 rounded-[12px] skeleton-line" />
  </div>
);

const AppRoutes: React.FC = () => {
  const { hasSeenIntro, completeIntro } = useDemo();

  return (
    <>
      {!hasSeenIntro && <LoadingExperience onComplete={completeIntro} />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route path="/app" element={<DashboardLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<RouteFallback />}>
                <DashboardOverviewPage />
              </Suspense>
            }
          />
          <Route
            path="integrations"
            element={
              <Suspense fallback={<RouteFallback />}>
                <IntegrationsPage />
              </Suspense>
            }
          />
          <Route
            path="credentials"
            element={
              <Suspense fallback={<RouteFallback />}>
                <CredentialsPage />
              </Suspense>
            }
          />
          <Route
            path="permissions"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PermissionsPage />
              </Suspense>
            }
          />
          <Route
            path="organization"
            element={
              <Suspense fallback={<RouteFallback />}>
                <OrganizationPage />
              </Suspense>
            }
          />
          <Route
            path="security"
            element={
              <Suspense fallback={<RouteFallback />}>
                <SecurityPage />
              </Suspense>
            }
          />
          <Route
            path="analytics"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AnalyticsPage />
              </Suspense>
            }
          />
          <Route
            path="billing"
            element={
              <Suspense fallback={<RouteFallback />}>
                <BillingPage />
              </Suspense>
            }
          />
          <Route
            path="compliance"
            element={
              <Suspense fallback={<RouteFallback />}>
                <CompliancePage />
              </Suspense>
            }
          />
          <Route
            path="audit-logs"
            element={
              <Suspense fallback={<RouteFallback />}>
                <AuditLogsPage />
              </Suspense>
            }
          />
          <Route
            path="settings"
            element={
              <Suspense fallback={<RouteFallback />}>
                <SettingsPage />
              </Suspense>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <DemoProvider>
        <AppRoutes />
      </DemoProvider>
    </BrowserRouter>
  );
}

export default App;
