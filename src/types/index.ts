export type WorkspaceId = 'ws-enterprise' | 'ws-sandbox';

export interface Workspace {
  id: WorkspaceId;
  name: string;
  organization: string;
  organizationId: string;
  environment: 'Demonstration' | 'Sandbox Demonstration';
  region: string;
  owner: string;
}

export type ProviderStatus =
  | 'Configuration required'
  | 'Demo configuration saved locally'
  | 'Not configured';

export interface ProviderConfig {
  id: string;
  name: string;
  vendor: string;
  pathwayType: 'Official API' | 'Enterprise Cloud Gateway';
  featured: boolean;
  status: ProviderStatus;
  description: string;
  apiBaseUrl: string;
  apiVersion: string;
  defaultModel: string;
  availableModels: {
    id: string;
    label: string;
    classification: 'Currently documented Anthropic model' | 'Illustrative demo alias';
    enabled: boolean;
  }[];
  organizationReference: string;
  authMethod: string;
  credentialReference: string;
  environment: string;
  rateLimitRpm: number;
  dailyRequestCap: number;
  lastUpdated: string;
  connectivityStatus: 'Not verified';
  draftSaved?: boolean;
}

export type CredentialStatus = 'Active in demo' | 'Rotation due' | 'Revoked';

export interface CredentialRotationEntry {
  id: string;
  timestamp: string;
  actor: string;
  previousRef: string;
  newRef: string;
  note: string;
}

export interface ApiCredential {
  id: string;
  name: string;
  provider: string;
  maskedRef: string;
  environment: 'Production Research' | 'Research Sandbox' | 'Evaluation Pipeline' | 'Compliance Staging';
  createdDate: string;
  lastRotation: string;
  expirationPolicy: string;
  permissions: 'Administrator' | 'Restricted' | 'Model Invocation Only' | 'Read-Only Metadata';
  status: CredentialStatus;
  lifecycleStage: 'Created' | 'Assigned' | 'Reviewed' | 'Rotated' | 'Revoked';
  owner: string;
  rotationHistory: CredentialRotationEntry[];
}

export type RoleName =
  | 'Organization Administrator'
  | 'Technical Administrator'
  | 'Research Team'
  | 'Read-only Auditor';

export type PermissionKey =
  | 'viewProviderConfig'
  | 'manageCredentials'
  | 'configureModels'
  | 'viewBilling'
  | 'manageOrganization'
  | 'viewAuditLogs';

export type RolePermissionMatrix = Record<RoleName, Record<PermissionKey, boolean>>;

export interface ModelAccessPolicy {
  id: string;
  name: string;
  description: string;
  assignedRoles: RoleName[];
  allowedModels: string[];
  environmentScope: 'Production Research' | 'Research Sandbox' | 'All Environments';
  maxTokensPerRequest: number;
  dailyRequestBudget: number;
  status: 'Active in demo' | 'Draft';
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: RoleName;
  department: string;
  title: string;
  status: 'Active' | 'Invited (Demo)' | 'Deactivated';
  lastActive: string;
  mfaEnabled: boolean;
  reportsTo?: string;
}

export interface SecurityControl {
  id: string;
  title: string;
  subtitle: string;
  category: 'Authentication' | 'Access Governance' | 'Session Protection' | 'Credentials' | 'Recovery' | 'Alerts';
  enabled: boolean;
  demoStateLabel: string;
  liveRequirementNote: string;
  lastReviewed: string;
}

export interface SecurityEvent {
  id: string;
  type: string;
  timestamp: string;
  user: string;
  description: string;
  severity: 'Low' | 'Medium' | 'Informational';
  ipAddress: string;
  resource: string;
  resolution: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  date: string; // YYYY-MM-DD
  user: string;
  event: string;
  category: 'Credentials' | 'Permissions' | 'Provider' | 'Billing' | 'Security' | 'Organization' | 'Compliance';
  resource: string;
  result: 'Recorded (Demo)' | 'Review Required' | 'Blocked (Policy)';
  details: string;
  actorRole: RoleName;
}

export interface UsageDayPoint {
  date: string; // YYYY-MM-DD
  label: string;
  requests: number;
  successful: number;
  failed: number;
  cost: number;
  provider: 'Anthropic Claude' | 'Secondary Sandbox';
  environment: 'Production Research' | 'Research Sandbox' | 'Evaluation Pipeline';
  model: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  period: string;
  issueDate: string;
  amount: number;
  status: 'Illustrative Paid' | 'Current Cycle (Est.)';
  provider: string;
  requestsCount: number;
  lineItems: {
    description: string;
    usage: string;
    unitRate: string;
    subtotal: number;
  }[];
}

export interface BudgetSettings {
  monthlyThreshold: number;
  warningPercentage: number;
  emailNotifications: boolean;
  slackDigestDemo: boolean;
  reviewFrequency: 'Weekly' | 'Bi-weekly' | 'Monthly';
  billingContact: string;
  invoiceEmail: string;
  paymentMethodRef: string;
  invoiceCadence: 'Monthly consolidated (Illustrative)' | 'Departmental cost center (Illustrative)';
}

export type ComplianceStatus =
  | 'Not reviewed'
  | 'Documentation required'
  | 'Under review'
  | 'Verified';

export interface ComplianceChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
  status: ComplianceStatus;
  owner: string;
  lastUpdated: string;
  note: string;
}

export interface VaultDocument {
  id: string;
  name: string;
  category: 'Commercial Authorization' | 'Account Ownership' | 'Security & DPA' | 'Billing & Procurement';
  issuingOrg: string;
  uploadDate: string;
  reviewStatus: ComplianceStatus;
  expirationDate: string;
  fileSize: string;
  isUserUploaded?: boolean;
  contentPreview: string;
  blobUrl?: string;
}

export type OwnershipAnswer = 'Pending' | 'Confirmed' | 'Requires Review';

export interface OwnershipQuestion {
  id: string;
  question: string;
  guidance: string;
  status: OwnershipAnswer;
}

export interface AppSettings {
  general: {
    organizationName: string;
    workspaceName: string;
    timezone: string;
    language: string;
    dateFormat: 'YYYY-MM-DD' | 'MMM DD, YYYY' | 'DD/MM/YYYY';
  };
  appearance: {
    theme: 'light' | 'dark';
    compactInterface: boolean;
    reducedMotion: boolean;
  };
  notifications: {
    securityAlerts: boolean;
    billingNotifications: boolean;
    credentialRotationReminders: boolean;
    administrativeChanges: boolean;
  };
  preferences: {
    defaultDashboardView: 'Executive Overview' | 'Infrastructure Operations' | 'Financial Summary';
    analyticsPeriod: '7d' | '30d' | '90d';
    tableDensity: 'Comfortable' | 'Compact';
  };
}

export interface DemoNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: 'Security' | 'Provider' | 'Billing' | 'Compliance';
  read: boolean;
  route: string;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'warning' | 'error' | 'info';
}
