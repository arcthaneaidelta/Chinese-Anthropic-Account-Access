import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_BUDGET_SETTINGS,
  INITIAL_COMPLIANCE_CHECKLIST,
  INITIAL_CREDENTIALS,
  INITIAL_INVOICES,
  INITIAL_MODEL_POLICIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_OWNERSHIP_QUESTIONS,
  INITIAL_PROVIDERS,
  INITIAL_ROLE_MATRIX,
  INITIAL_SECURITY_CONTROLS,
  INITIAL_SECURITY_EVENTS,
  INITIAL_SETTINGS,
  INITIAL_TEAM_MEMBERS,
  WORKSPACES,
} from '../data/demoData';
import type {
  ApiCredential,
  AppSettings,
  AuditLogEntry,
  BudgetSettings,
  ComplianceChecklistItem,
  ComplianceStatus,
  DemoNotification,
  InvoiceRecord,
  ModelAccessPolicy,
  OwnershipAnswer,
  OwnershipQuestion,
  PermissionKey,
  ProviderConfig,
  RoleName,
  RolePermissionMatrix,
  SecurityControl,
  SecurityEvent,
  TeamMember,
  ToastItem,
  VaultDocument,
  Workspace,
  WorkspaceId,
} from '../types';
import { INITIAL_VAULT_DOCUMENTS } from '../data/demoData';
import { generateDemoMaskedRef } from '../utils/export';

const SETTINGS_STORAGE_KEY = 'aether_demo_settings_v1';
const STATE_STORAGE_KEY = 'aether_demo_state_v1';

interface PersistedDemoState {
  activeWorkspaceId: WorkspaceId;
  providers: ProviderConfig[];
  credentials: ApiCredential[];
  roleMatrix: RolePermissionMatrix;
  modelPolicies: ModelAccessPolicy[];
  teamMembers: TeamMember[];
  securityControls: SecurityControl[];
  securityEvents: SecurityEvent[];
  auditLogs: AuditLogEntry[];
  budgetSettings: BudgetSettings;
  complianceChecklist: ComplianceChecklistItem[];
  ownershipQuestions: OwnershipQuestion[];
  commercialAuthRef: string;
}

interface DemoContextValue {
  // Workspace & Session
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  setActiveWorkspaceId: (id: WorkspaceId) => void;
  hasSeenIntro: boolean;
  completeIntro: () => void;
  hasLoadedDashboardOnce: boolean;
  markDashboardLoaded: () => void;

  // Domain Data
  providers: ProviderConfig[];
  credentials: ApiCredential[];
  roleMatrix: RolePermissionMatrix;
  modelPolicies: ModelAccessPolicy[];
  teamMembers: TeamMember[];
  securityControls: SecurityControl[];
  securityEvents: SecurityEvent[];
  auditLogs: AuditLogEntry[];
  budgetSettings: BudgetSettings;
  invoices: InvoiceRecord[];
  complianceChecklist: ComplianceChecklistItem[];
  vaultDocuments: VaultDocument[];
  ownershipQuestions: OwnershipQuestion[];
  commercialAuthRef: string;
  settings: AppSettings;
  notifications: DemoNotification[];
  toasts: ToastItem[];

  // Actions
  addToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Provider actions
  saveProviderDemoConfig: (
    providerId: string,
    updates: Partial<ProviderConfig>,
    isDraft?: boolean
  ) => void;

  // Credential actions
  createCredential: (input: {
    name: string;
    provider: string;
    environment: ApiCredential['environment'];
    permissions: ApiCredential['permissions'];
    expirationPolicy: string;
  }) => ApiCredential;
  rotateCredential: (id: string) => void;
  revokeCredential: (id: string) => void;

  // Permissions & Policies
  toggleRolePermission: (role: RoleName, perm: PermissionKey) => void;
  saveModelPolicy: (policy: Omit<ModelAccessPolicy, 'id' | 'updatedAt'> & { id?: string }) => void;
  duplicateModelPolicy: (id: string) => void;
  deleteModelPolicy: (id: string) => void;

  // Team
  inviteMember: (input: {
    name: string;
    email: string;
    role: RoleName;
    department: string;
  }) => void;
  updateMemberRole: (id: string, role: RoleName) => void;
  toggleMemberStatus: (id: string) => void;

  // Security
  toggleSecurityControl: (id: string) => void;

  // Billing
  updateBudgetSettings: (updates: Partial<BudgetSettings>) => void;

  // Compliance
  updateComplianceStatus: (id: string, status: ComplianceStatus) => void;
  addVaultDocument: (doc: Omit<VaultDocument, 'id'>) => void;
  updateOwnershipAnswer: (id: string, status: OwnershipAnswer) => void;
  setCommercialAuthRef: (ref: string) => void;

  // Settings & Reset
  updateSettings: <K extends keyof AppSettings>(
    section: K,
    updates: Partial<AppSettings[K]>
  ) => void;
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return INITIAL_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      general: { ...INITIAL_SETTINGS.general, ...parsed.general },
      appearance: { ...INITIAL_SETTINGS.appearance, ...parsed.appearance },
      notifications: { ...INITIAL_SETTINGS.notifications, ...parsed.notifications },
      preferences: { ...INITIAL_SETTINGS.preferences, ...parsed.preferences },
    };
  } catch {
    return INITIAL_SETTINGS;
  }
}

function loadDemoState(): PersistedDemoState | null {
  try {
    const raw = localStorage.getItem(STATE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedDemoState;
  } catch {
    return null;
  }
}

function nowTimestamp(): { timestamp: string; date: string } {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const hh = String(now.getUTCHours()).padStart(2, '0');
  const mm = String(now.getUTCMinutes()).padStart(2, '0');
  return { timestamp: `${date} ${hh}:${mm} UTC`, date };
}

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const persisted = loadDemoState();

  const [hasSeenIntro, setHasSeenIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('aether_intro_done') === '1';
    } catch {
      return false;
    }
  });
  const [hasLoadedDashboardOnce, setHasLoadedDashboardOnce] = useState(false);

  const [activeWorkspaceId, setActiveWorkspaceIdState] = useState<WorkspaceId>(
    persisted?.activeWorkspaceId ?? 'ws-enterprise'
  );
  const [providers, setProviders] = useState<ProviderConfig[]>(
    persisted?.providers ?? INITIAL_PROVIDERS
  );
  const [credentials, setCredentials] = useState<ApiCredential[]>(
    persisted?.credentials ?? INITIAL_CREDENTIALS
  );
  const [roleMatrix, setRoleMatrix] = useState<RolePermissionMatrix>(
    persisted?.roleMatrix ?? INITIAL_ROLE_MATRIX
  );
  const [modelPolicies, setModelPolicies] = useState<ModelAccessPolicy[]>(
    persisted?.modelPolicies ?? INITIAL_MODEL_POLICIES
  );
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(
    persisted?.teamMembers ?? INITIAL_TEAM_MEMBERS
  );
  const [securityControls, setSecurityControls] = useState<SecurityControl[]>(
    persisted?.securityControls ?? INITIAL_SECURITY_CONTROLS
  );
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>(
    persisted?.securityEvents ?? INITIAL_SECURITY_EVENTS
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(
    persisted?.auditLogs ?? INITIAL_AUDIT_LOGS
  );
  const [budgetSettings, setBudgetSettings] = useState<BudgetSettings>(
    persisted?.budgetSettings ?? INITIAL_BUDGET_SETTINGS
  );
  const [invoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [complianceChecklist, setComplianceChecklist] = useState<ComplianceChecklistItem[]>(
    persisted?.complianceChecklist ?? INITIAL_COMPLIANCE_CHECKLIST
  );
  const [vaultDocuments, setVaultDocuments] = useState<VaultDocument[]>(INITIAL_VAULT_DOCUMENTS);
  const [ownershipQuestions, setOwnershipQuestions] = useState<OwnershipQuestion[]>(
    persisted?.ownershipQuestions ?? INITIAL_OWNERSHIP_QUESTIONS
  );
  const [commercialAuthRef, setCommercialAuthRefState] = useState<string>(
    persisted?.commercialAuthRef ?? 'PENDING-ANTHROPIC-WRITTEN-AUTH'
  );
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [notifications, setNotifications] = useState<DemoNotification[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Apply appearance settings to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', settings.appearance.theme === 'dark');
    root.classList.toggle('compact', settings.appearance.compactInterface);
    root.classList.toggle('reduce-motion', settings.appearance.reducedMotion);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  // Persist safe non-secret demo state
  useEffect(() => {
    try {
      const payload: PersistedDemoState = {
        activeWorkspaceId,
        providers,
        credentials,
        roleMatrix,
        modelPolicies,
        teamMembers,
        securityControls,
        securityEvents,
        auditLogs,
        budgetSettings,
        complianceChecklist,
        ownershipQuestions,
        commercialAuthRef,
      };
      localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [
    activeWorkspaceId,
    providers,
    credentials,
    roleMatrix,
    modelPolicies,
    teamMembers,
    securityControls,
    securityEvents,
    auditLogs,
    budgetSettings,
    complianceChecklist,
    ownershipQuestions,
    commercialAuthRef,
  ]);

  const addToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const appendAudit = useCallback(
    (
      event: string,
      category: AuditLogEntry['category'],
      resource: string,
      details: string,
      result: AuditLogEntry['result'] = 'Recorded (Demo)'
    ) => {
      const { timestamp, date } = nowTimestamp();
      const entry: AuditLogEntry = {
        id: `aud-${Date.now().toString().slice(-5)}`,
        timestamp,
        date,
        user: 'Alex Morgan',
        event,
        category,
        resource,
        result,
        details,
        actorRole: 'Organization Administrator',
      };
      setAuditLogs((prev) => [entry, ...prev]);
    },
    []
  );

  const completeIntro = useCallback(() => {
    setHasSeenIntro(true);
    try {
      sessionStorage.setItem('aether_intro_done', '1');
    } catch {
      // Ignore
    }
  }, []);

  const markDashboardLoaded = useCallback(() => {
    setHasLoadedDashboardOnce(true);
  }, []);

  const activeWorkspace =
    WORKSPACES.find((w) => w.id === activeWorkspaceId) ?? WORKSPACES[0];

  const setActiveWorkspaceId = useCallback(
    (id: WorkspaceId) => {
      setActiveWorkspaceIdState(id);
      const ws = WORKSPACES.find((w) => w.id === id);
      if (ws) {
        addToast({
          title: `Switched workspace to ${ws.name}`,
          description: `${ws.organization} · ${ws.environment}`,
          variant: 'info',
        });
      }
    },
    [addToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const saveProviderDemoConfig = useCallback(
    (providerId: string, updates: Partial<ProviderConfig>, isDraft = false) => {
      const { timestamp } = nowTimestamp();
      setProviders((prev) =>
        prev.map((p) => {
          if (p.id !== providerId) return p;
          return {
            ...p,
            ...updates,
            status: isDraft ? 'Configuration required' : 'Demo configuration saved locally',
            connectivityStatus: 'Not verified',
            draftSaved: isDraft,
            lastUpdated: timestamp,
          };
        })
      );
      appendAudit(
        isDraft ? 'Provider configuration draft saved' : 'Demo provider configuration completed',
        'Provider',
        updates.name ?? 'Anthropic Claude',
        isDraft
          ? 'Saved draft integration parameters locally. Live connectivity not attempted.'
          : 'Demo configuration saved locally. Live provider verification is not performed.'
      );
      addToast({
        title: isDraft ? 'Configuration draft saved' : 'Demo configuration saved locally',
        description: 'Live provider verification is not performed in this demonstration.',
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const createCredential = useCallback(
    (input: {
      name: string;
      provider: string;
      environment: ApiCredential['environment'];
      permissions: ApiCredential['permissions'];
      expirationPolicy: string;
    }) => {
      const { timestamp, date } = nowTimestamp();
      const maskedRef = generateDemoMaskedRef();
      const newCred: ApiCredential = {
        id: `cred-${Date.now().toString().slice(-4)}`,
        name: input.name,
        provider: input.provider,
        maskedRef,
        environment: input.environment,
        createdDate: date,
        lastRotation: date,
        expirationPolicy: input.expirationPolicy,
        permissions: input.permissions,
        status: 'Active in demo',
        lifecycleStage: 'Created',
        owner: 'Alex Morgan',
        rotationHistory: [
          {
            id: `rot-${Date.now()}`,
            timestamp,
            actor: 'Alex Morgan',
            previousRef: 'Initial issuance',
            newRef: maskedRef,
            note: 'Local demonstration credential reference created (non-functional).',
          },
        ],
      };
      setCredentials((prev) => [newCred, ...prev]);
      appendAudit(
        'API credential created',
        'Credentials',
        `${newCred.name} (${maskedRef})`,
        `Registered local demonstration credential reference with ${newCred.permissions} scope.`
      );
      addToast({
        title: 'Demo credential reference created',
        description: `${newCred.name} (${maskedRef}) added to local inventory.`,
        variant: 'success',
      });
      return newCred;
    },
    [appendAudit, addToast]
  );

  const rotateCredential = useCallback(
    (id: string) => {
      const { timestamp, date } = nowTimestamp();
      const newRef = generateDemoMaskedRef();
      let targetName = '';
      setCredentials((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          targetName = c.name;
          return {
            ...c,
            maskedRef: newRef,
            lastRotation: date,
            lifecycleStage: 'Rotated',
            rotationHistory: [
              {
                id: `rot-${Date.now()}`,
                timestamp,
                actor: 'Alex Morgan',
                previousRef: c.maskedRef,
                newRef,
                note: 'Manual credential reference rotation simulated locally.',
              },
              ...c.rotationHistory,
            ],
          };
        })
      );
      appendAudit(
        'Credential reference rotated',
        'Credentials',
        `${targetName || id} (${newRef})`,
        'Updated local rotation history and generated new fictional masked suffix.'
      );
      addToast({
        title: 'Credential reference rotated',
        description: `New demonstration reference: ${newRef}`,
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const revokeCredential = useCallback(
    (id: string) => {
      const { timestamp } = nowTimestamp();
      let targetName = '';
      setCredentials((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          targetName = `${c.name} (${c.maskedRef})`;
          return {
            ...c,
            status: 'Revoked',
            lifecycleStage: 'Revoked',
            expirationPolicy: 'Revoked in demo',
            rotationHistory: [
              {
                id: `rot-${Date.now()}`,
                timestamp,
                actor: 'Alex Morgan',
                previousRef: c.maskedRef,
                newRef: 'Revoked',
                note: 'Credential reference marked revoked in local demonstration state.',
              },
              ...c.rotationHistory,
            ],
          };
        })
      );
      appendAudit(
        'API credential revoked',
        'Credentials',
        targetName || id,
        'Marked credential reference as revoked in local demonstration inventory.'
      );
      addToast({
        title: 'Credential revoked in demo',
        description: 'Live key revocation requires an authorized provider backend.',
        variant: 'warning',
      });
    },
    [appendAudit, addToast]
  );

  const toggleRolePermission = useCallback(
    (role: RoleName, perm: PermissionKey) => {
      setRoleMatrix((prev) => {
        const nextVal = !prev[role][perm];
        appendAudit(
          'Workspace permission updated',
          'Permissions',
          `${role} · ${perm}`,
          `Set ${perm} to ${nextVal ? 'Allowed' : 'Restricted'} in demonstration permissions matrix.`
        );
        return {
          ...prev,
          [role]: {
            ...prev[role],
            [perm]: nextVal,
          },
        };
      });
      addToast({
        title: 'Permission matrix updated',
        description: `${role} access rule updated in demonstration state.`,
        variant: 'info',
      });
    },
    [appendAudit, addToast]
  );

  const saveModelPolicy = useCallback(
    (policy: Omit<ModelAccessPolicy, 'id' | 'updatedAt'> & { id?: string }) => {
      const { date } = nowTimestamp();
      if (policy.id) {
        setModelPolicies((prev) =>
          prev.map((p) => (p.id === policy.id ? { ...policy, id: p.id, updatedAt: date } : p))
        );
        appendAudit(
          'Model access policy updated',
          'Permissions',
          policy.name,
          `Updated model access policy across ${policy.environmentScope}.`
        );
        addToast({ title: 'Policy updated', description: policy.name, variant: 'success' });
      } else {
        const newPolicy: ModelAccessPolicy = {
          ...policy,
          id: `pol-${Date.now().toString().slice(-4)}`,
          updatedAt: date,
        };
        setModelPolicies((prev) => [newPolicy, ...prev]);
        appendAudit(
          'Model access policy created',
          'Permissions',
          policy.name,
          `Created demonstration model access policy for ${policy.allowedModels.join(', ')}.`
        );
        addToast({ title: 'Policy created', description: policy.name, variant: 'success' });
      }
    },
    [appendAudit, addToast]
  );

  const duplicateModelPolicy = useCallback(
    (id: string) => {
      const { date } = nowTimestamp();
      setModelPolicies((prev) => {
        const found = prev.find((p) => p.id === id);
        if (!found) return prev;
        const copy: ModelAccessPolicy = {
          ...found,
          id: `pol-${Date.now().toString().slice(-4)}`,
          name: `${found.name} (Copy)`,
          status: 'Draft',
          updatedAt: date,
        };
        return [copy, ...prev];
      });
      addToast({
        title: 'Policy duplicated',
        description: 'Created a draft copy in demonstration state.',
        variant: 'info',
      });
    },
    [addToast]
  );

  const deleteModelPolicy = useCallback(
    (id: string) => {
      const found = modelPolicies.find((p) => p.id === id);
      setModelPolicies((prev) => prev.filter((p) => p.id !== id));
      if (found) {
        appendAudit(
          'Model access policy deleted',
          'Permissions',
          found.name,
          'Removed policy from local demonstration configuration.'
        );
      }
      addToast({ title: 'Policy deleted', variant: 'warning' });
    },
    [modelPolicies, appendAudit, addToast]
  );

  const inviteMember = useCallback(
    (input: { name: string; email: string; role: RoleName; department: string }) => {
      const newMember: TeamMember = {
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: input.name,
        email: input.email,
        role: input.role,
        department: input.department,
        title: input.department + ' Member',
        status: 'Invited (Demo)',
        lastActive: 'Invitation pending',
        mfaEnabled: false,
        reportsTo: 'usr-001',
      };
      setTeamMembers((prev) => [...prev, newMember]);
      appendAudit(
        'Team member invited (Demo)',
        'Organization',
        `${input.name} (${input.role})`,
        `Recorded local demonstration invitation for ${input.email}. No actual email sent.`
      );
      addToast({
        title: 'Demo invitation recorded',
        description: `${input.name} added to directory (no live email dispatched).`,
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const updateMemberRole = useCallback(
    (id: string, role: RoleName) => {
      let name = '';
      setTeamMembers((prev) =>
        prev.map((m) => {
          if (m.id !== id) return m;
          name = m.name;
          return { ...m, role };
        })
      );
      appendAudit(
        'Member role changed',
        'Organization',
        `${name || id} → ${role}`,
        'Updated organizational role assignment in demonstration directory.'
      );
      addToast({
        title: 'Member role updated',
        description: `${name} assigned to ${role}.`,
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const toggleMemberStatus = useCallback(
    (id: string) => {
      let name = '';
      let nextStatus: TeamMember['status'] = 'Deactivated';
      setTeamMembers((prev) =>
        prev.map((m) => {
          if (m.id !== id) return m;
          name = m.name;
          nextStatus = m.status === 'Deactivated' ? 'Active' : 'Deactivated';
          return { ...m, status: nextStatus };
        })
      );
      appendAudit(
        nextStatus === 'Deactivated' ? 'Member account deactivated' : 'Member account reactivated',
        'Organization',
        name || id,
        `Updated member account status to ${nextStatus} in local demonstration state.`
      );
      addToast({
        title: nextStatus === 'Deactivated' ? 'Account deactivated in demo' : 'Account reactivated',
        description: `${name} is now ${nextStatus}.`,
        variant: nextStatus === 'Deactivated' ? 'warning' : 'success',
      });
    },
    [appendAudit, addToast]
  );

  const toggleSecurityControl = useCallback(
    (id: string) => {
      const { date } = nowTimestamp();
      let label = '';
      let nextEnabled = false;
      setSecurityControls((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          label = c.title;
          nextEnabled = !c.enabled;
          return {
            ...c,
            enabled: nextEnabled,
            lastReviewed: date,
            demoStateLabel: nextEnabled
              ? 'Enabled in local demonstration state'
              : 'Disabled in local demonstration state',
          };
        })
      );
      appendAudit(
        'Security control updated',
        'Security',
        label || id,
        `Toggled demonstration control to ${nextEnabled ? 'Enabled' : 'Disabled'}. Does not modify any live provider account.`
      );
      addToast({
        title: 'Security setting updated (Demo)',
        description: `${label} ${nextEnabled ? 'enabled' : 'disabled'} locally.`,
        variant: 'info',
      });
    },
    [appendAudit, addToast]
  );

  const updateBudgetSettings = useCallback(
    (updates: Partial<BudgetSettings>) => {
      setBudgetSettings((prev) => ({ ...prev, ...updates }));
      appendAudit(
        'Billing threshold modified',
        'Billing',
        'Budget & Notification Controls',
        'Updated local demonstration budget parameters.'
      );
      addToast({
        title: 'Budget controls saved',
        description: 'Demonstration billing parameters updated locally.',
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const updateComplianceStatus = useCallback(
    (id: string, status: ComplianceStatus) => {
      const { date } = nowTimestamp();
      let title = '';
      setComplianceChecklist((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          title = item.category;
          return { ...item, status, lastUpdated: date };
        })
      );
      appendAudit(
        'Compliance status updated',
        'Compliance',
        title || id,
        `Updated checklist item status to "${status}" (demonstration record).`
      );
      addToast({
        title: 'Checklist status updated',
        description: `${title}: ${status}`,
        variant: 'info',
      });
    },
    [appendAudit, addToast]
  );

  const addVaultDocument = useCallback(
    (doc: Omit<VaultDocument, 'id'>) => {
      const created: VaultDocument = {
        ...doc,
        id: `doc-${Date.now().toString().slice(-4)}`,
      };
      setVaultDocuments((prev) => [created, ...prev]);
      appendAudit(
        'Document added to compliance vault',
        'Compliance',
        created.name,
        `Attached local file reference (${created.fileSize}) in browser session only.`
      );
      addToast({
        title: 'Document added locally',
        description: `${created.name} is available for local session preview.`,
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const updateOwnershipAnswer = useCallback(
    (id: string, status: OwnershipAnswer) => {
      setOwnershipQuestions((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status } : q))
      );
      addToast({
        title: 'Ownership item updated',
        description: `Marked as "${status}" in demonstration checklist.`,
        variant: 'info',
      });
    },
    [addToast]
  );

  const setCommercialAuthRef = useCallback(
    (ref: string) => {
      setCommercialAuthRefState(ref);
      appendAudit(
        'Commercial authorization reference updated',
        'Compliance',
        ref || 'Cleared reference',
        'Updated written authorization reference field in local demo state.'
      );
      addToast({
        title: 'Authorization reference saved locally',
        variant: 'success',
      });
    },
    [appendAudit, addToast]
  );

  const updateSettings = useCallback(
    <K extends keyof AppSettings>(section: K, updates: Partial<AppSettings[K]>) => {
      setSettings((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          ...updates,
        },
      }));
      addToast({
        title: 'Preferences saved',
        description: 'Stored safely in local browser preferences.',
        variant: 'success',
      });
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    try {
      localStorage.removeItem(STATE_STORAGE_KEY);
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setActiveWorkspaceIdState('ws-enterprise');
    setProviders(INITIAL_PROVIDERS);
    setCredentials(INITIAL_CREDENTIALS);
    setRoleMatrix(INITIAL_ROLE_MATRIX);
    setModelPolicies(INITIAL_MODEL_POLICIES);
    setTeamMembers(INITIAL_TEAM_MEMBERS);
    setSecurityControls(INITIAL_SECURITY_CONTROLS);
    setSecurityEvents(INITIAL_SECURITY_EVENTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setBudgetSettings(INITIAL_BUDGET_SETTINGS);
    setComplianceChecklist(INITIAL_COMPLIANCE_CHECKLIST);
    setVaultDocuments(INITIAL_VAULT_DOCUMENTS);
    setOwnershipQuestions(INITIAL_OWNERSHIP_QUESTIONS);
    setCommercialAuthRefState('PENDING-ANTHROPIC-WRITTEN-AUTH');
    setSettings(INITIAL_SETTINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    addToast({
      title: 'Demonstration data restored',
      description: 'All seeded Meridian Research Group records have been reset.',
      variant: 'info',
    });
  }, [addToast]);

  return (
    <DemoContext.Provider
      value={{
        workspaces: WORKSPACES,
        activeWorkspace,
        setActiveWorkspaceId,
        hasSeenIntro,
        completeIntro,
        hasLoadedDashboardOnce,
        markDashboardLoaded,
        providers,
        credentials,
        roleMatrix,
        modelPolicies,
        teamMembers,
        securityControls,
        securityEvents,
        auditLogs,
        budgetSettings,
        invoices,
        complianceChecklist,
        vaultDocuments,
        ownershipQuestions,
        commercialAuthRef,
        settings,
        notifications,
        toasts,
        addToast,
        dismissToast,
        markNotificationRead,
        markAllNotificationsRead,
        saveProviderDemoConfig,
        createCredential,
        rotateCredential,
        revokeCredential,
        toggleRolePermission,
        saveModelPolicy,
        duplicateModelPolicy,
        deleteModelPolicy,
        inviteMember,
        updateMemberRole,
        toggleMemberStatus,
        toggleSecurityControl,
        updateBudgetSettings,
        updateComplianceStatus,
        addVaultDocument,
        updateOwnershipAnswer,
        setCommercialAuthRef,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}
