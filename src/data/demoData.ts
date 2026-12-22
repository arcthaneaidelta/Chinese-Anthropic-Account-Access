import type {
  ApiCredential,
  AppSettings,
  AuditLogEntry,
  BudgetSettings,
  ComplianceChecklistItem,
  DemoNotification,
  InvoiceRecord,
  ModelAccessPolicy,
  OwnershipQuestion,
  ProviderConfig,
  RolePermissionMatrix,
  SecurityControl,
  SecurityEvent,
  TeamMember,
  UsageDayPoint,
  VaultDocument,
  Workspace,
} from '../types';

export const WORKSPACES: Workspace[] = [
  {
    id: 'ws-enterprise',
    name: 'Enterprise Research Environment',
    organization: 'Meridian Research Group',
    organizationId: 'ORG-DEMO-2048',
    environment: 'Demonstration',
    region: 'US-East (Illustrative)',
    owner: 'Alex Morgan',
  },
  {
    id: 'ws-sandbox',
    name: 'Applied AI Sandbox',
    organization: 'Meridian Research Group',
    organizationId: 'ORG-DEMO-2048',
    environment: 'Sandbox Demonstration',
    region: 'EU-Central (Illustrative)',
    owner: 'Alex Morgan',
  },
];

export const INITIAL_PROVIDERS: ProviderConfig[] = [
  {
    id: 'anthropic-claude',
    name: 'Anthropic Claude',
    vendor: 'Anthropic',
    pathwayType: 'Official API',
    featured: true,
    status: 'Configuration required',
    description:
      "Configure access to Anthropic's official API through your organization's authorized account.",
    apiBaseUrl: 'https://api.anthropic.com',
    apiVersion: '2023-06-01',
    defaultModel: 'claude-sonnet-4-20250514',
    availableModels: [
      {
        id: 'claude-sonnet-4-20250514',
        label: 'Claude Sonnet 4',
        classification: 'Currently documented Anthropic model',
        enabled: true,
      },
      {
        id: 'claude-opus-4-20250514',
        label: 'Claude Opus 4',
        classification: 'Currently documented Anthropic model',
        enabled: true,
      },
      {
        id: 'claude-3-5-haiku-20241022',
        label: 'Claude 3.5 Haiku',
        classification: 'Currently documented Anthropic model',
        enabled: true,
      },
      {
        id: 'meridian-research-profile-v1',
        label: 'Meridian Internal Routing Alias (Illustrative)',
        classification: 'Illustrative demo alias',
        enabled: false,
      },
    ],
    organizationReference: 'ORG-DEMO-2048',
    authMethod: 'Organization API Key Reference (Vault-Backed)',
    credentialReference: '••••••••7A92',
    environment: 'Production Research (Demo)',
    rateLimitRpm: 1000,
    dailyRequestCap: 15000,
    lastUpdated: '2026-12-19 14:20 UTC',
    connectivityStatus: 'Not verified',
    draftSaved: false,
  },
  {
    id: 'aws-bedrock-pathway',
    name: 'AWS Bedrock Pathway',
    vendor: 'Amazon Web Services',
    pathwayType: 'Enterprise Cloud Gateway',
    featured: false,
    status: 'Not configured',
    description:
      'Optional regional cloud gateway pathway for organizations routing foundation model workloads through existing AWS VPC agreements.',
    apiBaseUrl: 'https://bedrock-runtime.us-east-1.amazonaws.com',
    apiVersion: '2023-09-30',
    defaultModel: 'anthropic.claude-sonnet-4-v1',
    availableModels: [
      {
        id: 'anthropic.claude-sonnet-4-v1',
        label: 'Claude via Bedrock (Illustrative)',
        classification: 'Illustrative demo alias',
        enabled: false,
      },
    ],
    organizationReference: 'AWS-DEMO-UNLINKED',
    authMethod: 'IAM Role Federation (Not configured)',
    credentialReference: 'Unassigned',
    environment: 'Not assigned',
    rateLimitRpm: 0,
    dailyRequestCap: 0,
    lastUpdated: 'Never configured',
    connectivityStatus: 'Not verified',
  },
  {
    id: 'vertex-ai-pathway',
    name: 'Google Cloud Vertex AI',
    vendor: 'Google Cloud',
    pathwayType: 'Enterprise Cloud Gateway',
    featured: false,
    status: 'Not configured',
    description:
      'Optional enterprise cloud deployment pathway for organizations governing model invocations under Google Cloud IAM policies.',
    apiBaseUrl: 'https://us-central1-aiplatform.googleapis.com',
    apiVersion: 'v1',
    defaultModel: 'claude-sonnet-vertex-illustrative',
    availableModels: [
      {
        id: 'claude-sonnet-vertex-illustrative',
        label: 'Claude via Vertex (Illustrative)',
        classification: 'Illustrative demo alias',
        enabled: false,
      },
    ],
    organizationReference: 'GCP-DEMO-UNLINKED',
    authMethod: 'Workload Identity Federation (Not configured)',
    credentialReference: 'Unassigned',
    environment: 'Not assigned',
    rateLimitRpm: 0,
    dailyRequestCap: 0,
    lastUpdated: 'Never configured',
    connectivityStatus: 'Not verified',
  },
];

export const INITIAL_CREDENTIALS: ApiCredential[] = [
  {
    id: 'cred-001',
    name: 'Production Research',
    provider: 'Anthropic Claude',
    maskedRef: '••••••••7A92',
    environment: 'Production Research',
    createdDate: '2026-09-14',
    lastRotation: '2026-11-28',
    expirationPolicy: '90-day scheduled rotation',
    permissions: 'Administrator',
    status: 'Active in demo',
    lifecycleStage: 'Rotated',
    owner: 'Alex Morgan',
    rotationHistory: [
      {
        id: 'rot-101',
        timestamp: '2026-11-28 09:15 UTC',
        actor: 'Alex Morgan',
        previousRef: '••••••••4D10',
        newRef: '••••••••7A92',
        note: 'Quarterly scheduled credential reference rotation (demonstration record).',
      },
      {
        id: 'rot-100',
        timestamp: '2026-09-14 11:02 UTC',
        actor: 'Alex Morgan',
        previousRef: 'Initial issuance',
        newRef: '••••••••4D10',
        note: 'Initial demonstration credential reference registered.',
      },
    ],
  },
  {
    id: 'cred-002',
    name: 'Research Sandbox',
    provider: 'Anthropic Claude',
    maskedRef: '••••••••3B18',
    environment: 'Research Sandbox',
    createdDate: '2026-10-03',
    lastRotation: '2026-12-02',
    expirationPolicy: '60-day scheduled rotation',
    permissions: 'Restricted',
    status: 'Active in demo',
    lifecycleStage: 'Reviewed',
    owner: 'Elena Rostova',
    rotationHistory: [
      {
        id: 'rot-102',
        timestamp: '2026-12-02 15:40 UTC',
        actor: 'Marcus Vance',
        previousRef: '••••••••8E04',
        newRef: '••••••••3B18',
        note: 'Routine sandbox scope review and reference refresh.',
      },
    ],
  },
  {
    id: 'cred-003',
    name: 'Evaluation Pipeline',
    provider: 'Anthropic Claude',
    maskedRef: '••••••••9C41',
    environment: 'Evaluation Pipeline',
    createdDate: '2026-10-19',
    lastRotation: '2026-10-19',
    expirationPolicy: '90-day scheduled rotation',
    permissions: 'Model Invocation Only',
    status: 'Active in demo',
    lifecycleStage: 'Assigned',
    owner: 'Marcus Vance',
    rotationHistory: [
      {
        id: 'rot-103',
        timestamp: '2026-10-19 10:12 UTC',
        actor: 'Marcus Vance',
        previousRef: 'Initial issuance',
        newRef: '••••••••9C41',
        note: 'Scoped to automated benchmark evaluation runs (illustrative).',
      },
    ],
  },
  {
    id: 'cred-004',
    name: 'Compliance Telemetry Reader',
    provider: 'Anthropic Claude',
    maskedRef: '••••••••5F20',
    environment: 'Compliance Staging',
    createdDate: '2026-11-05',
    lastRotation: '2026-12-10',
    expirationPolicy: '90-day scheduled rotation',
    permissions: 'Read-Only Metadata',
    status: 'Active in demo',
    lifecycleStage: 'Reviewed',
    owner: 'Claire Sterling',
    rotationHistory: [
      {
        id: 'rot-104',
        timestamp: '2026-12-10 13:05 UTC',
        actor: 'Claire Sterling',
        previousRef: '••••••••1K88',
        newRef: '••••••••5F20',
        note: 'Verified read-only boundary during governance review.',
      },
    ],
  },
  {
    id: 'cred-005',
    name: 'Legacy Pilot Reference',
    provider: 'Anthropic Claude',
    maskedRef: '••••••••0A14',
    environment: 'Research Sandbox',
    createdDate: '2026-07-12',
    lastRotation: '2026-08-29',
    expirationPolicy: 'Decommissioned',
    permissions: 'Restricted',
    status: 'Revoked',
    lifecycleStage: 'Revoked',
    owner: 'Alex Morgan',
    rotationHistory: [
      {
        id: 'rot-105',
        timestamp: '2026-09-30 16:45 UTC',
        actor: 'Alex Morgan',
        previousRef: '••••••••0A14',
        newRef: 'Revoked',
        note: 'Retired after transition to centralized research governance model.',
      },
    ],
  },
];

export const INITIAL_ROLE_MATRIX: RolePermissionMatrix = {
  'Organization Administrator': {
    viewProviderConfig: true,
    manageCredentials: true,
    configureModels: true,
    viewBilling: true,
    manageOrganization: true,
    viewAuditLogs: true,
  },
  'Technical Administrator': {
    viewProviderConfig: true,
    manageCredentials: true,
    configureModels: true,
    viewBilling: false,
    manageOrganization: false,
    viewAuditLogs: true,
  },
  'Research Team': {
    viewProviderConfig: true,
    manageCredentials: false,
    configureModels: false,
    viewBilling: false,
    manageOrganization: false,
    viewAuditLogs: false,
  },
  'Read-only Auditor': {
    viewProviderConfig: true,
    manageCredentials: false,
    configureModels: false,
    viewBilling: true,
    manageOrganization: false,
    viewAuditLogs: true,
  },
};

export const INITIAL_MODEL_POLICIES: ModelAccessPolicy[] = [
  {
    id: 'pol-001',
    name: 'Core Research Analysis Policy',
    description:
      'Governs standard analytical workloads using Claude Sonnet 4 and Claude 3.5 Haiku across Production Research.',
    assignedRoles: ['Organization Administrator', 'Technical Administrator', 'Research Team'],
    allowedModels: ['Claude Sonnet 4', 'Claude 3.5 Haiku'],
    environmentScope: 'Production Research',
    maxTokensPerRequest: 8192,
    dailyRequestBudget: 8000,
    status: 'Active in demo',
    updatedAt: '2026-12-18',
  },
  {
    id: 'pol-002',
    name: 'Executive & Deep Synthesis Policy',
    description:
      'Restricted access policy authorizing high-context Claude Opus 4 invocations with explicit administrative oversight.',
    assignedRoles: ['Organization Administrator', 'Technical Administrator'],
    allowedModels: ['Claude Opus 4', 'Claude Sonnet 4'],
    environmentScope: 'Production Research',
    maxTokensPerRequest: 16384,
    dailyRequestBudget: 2500,
    status: 'Active in demo',
    updatedAt: '2026-12-14',
  },
  {
    id: 'pol-003',
    name: 'Sandbox Evaluation Boundary',
    description:
      'Isolates prompt testing and regression evaluations within the Research Sandbox with strict request caps.',
    assignedRoles: ['Technical Administrator', 'Research Team'],
    allowedModels: ['Claude 3.5 Haiku', 'Claude Sonnet 4'],
    environmentScope: 'Research Sandbox',
    maxTokensPerRequest: 4096,
    dailyRequestBudget: 5000,
    status: 'Active in demo',
    updatedAt: '2026-12-11',
  },
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'usr-001',
    name: 'Alex Morgan',
    email: 'alex.morgan@meridian-research.demo',
    role: 'Organization Administrator',
    department: 'Executive Operations',
    title: 'VP of Infrastructure & Governance',
    status: 'Active',
    lastActive: 'Active now',
    mfaEnabled: true,
  },
  {
    id: 'usr-002',
    name: 'Marcus Vance',
    email: 'm.vance@meridian-research.demo',
    role: 'Technical Administrator',
    department: 'Platform Engineering',
    title: 'Principal Systems Architect',
    status: 'Active',
    lastActive: '18 minutes ago',
    mfaEnabled: true,
    reportsTo: 'usr-001',
  },
  {
    id: 'usr-003',
    name: 'Claire Sterling',
    email: 'c.sterling@meridian-research.demo',
    role: 'Read-only Auditor',
    department: 'Legal & Compliance',
    title: 'Director of AI Governance',
    status: 'Active',
    lastActive: '2 hours ago',
    mfaEnabled: true,
    reportsTo: 'usr-001',
  },
  {
    id: 'usr-004',
    name: 'Elena Rostova',
    email: 'e.rostova@meridian-research.demo',
    role: 'Research Team',
    department: 'Quantitative Research',
    title: 'Lead Applied Scientist',
    status: 'Active',
    lastActive: '4 hours ago',
    mfaEnabled: true,
    reportsTo: 'usr-002',
  },
  {
    id: 'usr-005',
    name: 'David Chen',
    email: 'd.chen@meridian-research.demo',
    role: 'Research Team',
    department: 'Quantitative Research',
    title: 'Senior Research Analyst',
    status: 'Active',
    lastActive: 'Yesterday, 17:42 UTC',
    mfaEnabled: true,
    reportsTo: 'usr-002',
  },
  {
    id: 'usr-006',
    name: 'Hannah Lindqvist',
    email: 'h.lindqvist@meridian-research.demo',
    role: 'Read-only Auditor',
    department: 'Finance & Procurement',
    title: 'Enterprise FinOps Lead',
    status: 'Active',
    lastActive: '2 days ago',
    mfaEnabled: false,
    reportsTo: 'usr-003',
  },
];

export const INITIAL_SECURITY_CONTROLS: SecurityControl[] = [
  {
    id: 'sec-mfa',
    title: 'Multi-Factor Authentication (MFA)',
    subtitle: 'Require phishing-resistant MFA for all organizational console sign-ins.',
    category: 'Authentication',
    enabled: true,
    demoStateLabel: 'Configured in demo (5 of 6 members enrolled)',
    liveRequirementNote: 'Live enforcement requires an identity provider (Okta/Entra ID) and official Anthropic organization SSO.',
    lastReviewed: '2026-12-18',
  },
  {
    id: 'sec-admin-review',
    title: 'Administrator Access Review',
    subtitle: 'Enforce quarterly attestation of Organization and Technical Administrator privileges.',
    category: 'Access Governance',
    enabled: true,
    demoStateLabel: 'Configured in demo (Next review: Jan 15, 2027)',
    liveRequirementNote: 'Actual privilege enforcement requires backend RBAC synchronization.',
    lastReviewed: '2026-12-12',
  },
  {
    id: 'sec-sessions',
    title: 'Session Timeout & Idle Lock',
    subtitle: 'Automatically expire inactive administrative sessions after 30 minutes.',
    category: 'Session Protection',
    enabled: true,
    demoStateLabel: 'Configured in demo (30-minute idle threshold)',
    liveRequirementNote: 'Simulated locally; live session revocation depends on server-side token issuance.',
    lastReviewed: '2026-12-15',
  },
  {
    id: 'sec-rotation',
    title: 'Credential Rotation Policy',
    subtitle: 'Flag API credential references older than 90 days for mandatory administrative rotation.',
    category: 'Credentials',
    enabled: true,
    demoStateLabel: 'Configured in demo (90-day policy active)',
    liveRequirementNote: 'Live key rotation must be performed via authorized Anthropic organization API controls.',
    lastReviewed: '2026-12-10',
  },
  {
    id: 'sec-recovery',
    title: 'Account Recovery Governance',
    subtitle: 'Restrict root account recovery solely to verified Meridian Research Group corporate domains.',
    category: 'Recovery',
    enabled: false,
    demoStateLabel: 'Requires live provider verification',
    liveRequirementNote: 'Must be configured directly inside the official Anthropic organization account settings.',
    lastReviewed: '2026-12-01',
  },
  {
    id: 'sec-login-alerts',
    title: 'Anomalous Login Notifications',
    subtitle: 'Notify security administrators immediately when sign-ins originate from unrecognized networks.',
    category: 'Alerts',
    enabled: true,
    demoStateLabel: 'Configured in demo (Alert routing simulated)',
    liveRequirementNote: 'Email/SIEM delivery requires live notification infrastructure.',
    lastReviewed: '2026-12-19',
  },
];

export const INITIAL_SECURITY_EVENTS: SecurityEvent[] = [
  {
    id: 'evt-01',
    type: 'MFA Enrollment Pending',
    timestamp: '2026-12-21 16:40 UTC',
    user: 'Hannah Lindqvist',
    description: 'Read-only Auditor account has not yet completed secondary hardware key registration in demo directory.',
    severity: 'Medium',
    ipAddress: '198.51.100.42 (Demo)',
    resource: 'Identity Directory / usr-006',
    resolution: 'Reminder queued in demonstration workflow.',
  },
  {
    id: 'evt-02',
    type: 'Provider Connectivity Unverified',
    timestamp: '2026-12-20 09:12 UTC',
    user: 'System Governance Check',
    description: 'Anthropic Claude official API pathway remains in configuration-required demonstration state without live credentials.',
    severity: 'Low',
    ipAddress: 'Internal Check',
    resource: 'Provider / anthropic-claude',
    resolution: 'Expected in demonstration environment; awaiting client authorized account onboarding.',
  },
  {
    id: 'evt-03',
    type: 'Credential Scope Reviewed',
    timestamp: '2026-12-18 14:05 UTC',
    user: 'Alex Morgan',
    description: 'Verified least-privilege boundaries across 4 active demonstration credential references.',
    severity: 'Informational',
    ipAddress: '198.51.100.14 (Demo)',
    resource: 'API Credentials',
    resolution: 'Recorded in governance history.',
  },
  {
    id: 'evt-04',
    type: 'Session Policy Updated',
    timestamp: '2026-12-15 11:22 UTC',
    user: 'Marcus Vance',
    description: 'Confirmed 30-minute idle timeout requirement for administrative console profiles.',
    severity: 'Informational',
    ipAddress: '198.51.100.19 (Demo)',
    resource: 'Security Center / Sessions',
    resolution: 'Applied to local demonstration state.',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud-1012',
    timestamp: '2026-12-22 08:15 UTC',
    date: '2026-12-22',
    user: 'Alex Morgan',
    event: 'Provider configuration reviewed',
    category: 'Provider',
    resource: 'Anthropic Claude (Official API Pathway)',
    result: 'Recorded (Demo)',
    details: 'Reviewed API base endpoint, model policy defaults, and organization reference ORG-DEMO-2048. No live connection initiated.',
    actorRole: 'Organization Administrator',
  },
  {
    id: 'aud-1011',
    timestamp: '2026-12-21 17:48 UTC',
    date: '2026-12-21',
    user: 'Claire Sterling',
    event: 'Compliance checklist updated',
    category: 'Compliance',
    resource: 'Commercial Authorization Record',
    result: 'Review Required',
    details: 'Marked Contractual Transfer Approval as Documentation required pending written Anthropic commercial confirmation.',
    actorRole: 'Read-only Auditor',
  },
  {
    id: 'aud-1010',
    timestamp: '2026-12-21 14:22 UTC',
    date: '2026-12-21',
    user: 'Marcus Vance',
    event: 'Workspace permission updated',
    category: 'Permissions',
    resource: 'Model Access / Core Research Analysis Policy',
    result: 'Recorded (Demo)',
    details: 'Confirmed 8,192 max tokens per request and daily request allocation for Research Team role.',
    actorRole: 'Technical Administrator',
  },
  {
    id: 'aud-1009',
    timestamp: '2026-12-20 11:05 UTC',
    date: '2026-12-20',
    user: 'Hannah Lindqvist',
    event: 'Billing threshold modified',
    category: 'Billing',
    resource: 'Monthly Budget Control ($2,000.00)',
    result: 'Recorded (Demo)',
    details: 'Adjusted early warning threshold to 75% of monthly demonstration budget ($1,500.00 alert trigger).',
    actorRole: 'Read-only Auditor',
  },
  {
    id: 'aud-1008',
    timestamp: '2026-12-19 16:30 UTC',
    date: '2026-12-19',
    user: 'Alex Morgan',
    event: 'Security policy reviewed',
    category: 'Security',
    resource: 'Security Center / Account Recovery',
    result: 'Review Required',
    details: 'Flagged account recovery domain ownership for verification once official provider account is provisioned.',
    actorRole: 'Organization Administrator',
  },
  {
    id: 'aud-1007',
    timestamp: '2026-12-18 10:14 UTC',
    date: '2026-12-18',
    user: 'Marcus Vance',
    event: 'API credential created',
    category: 'Credentials',
    resource: 'Compliance Telemetry Reader (••••••••5F20)',
    result: 'Recorded (Demo)',
    details: 'Registered read-only metadata credential reference in local demonstration inventory.',
    actorRole: 'Technical Administrator',
  },
  {
    id: 'aud-1006',
    timestamp: '2026-12-16 09:40 UTC',
    date: '2026-12-16',
    user: 'Alex Morgan',
    event: 'Team member role verified',
    category: 'Organization',
    resource: 'Elena Rostova — Research Team',
    result: 'Recorded (Demo)',
    details: 'Confirmed Quantitative Research access boundaries and MFA enrollment status.',
    actorRole: 'Organization Administrator',
  },
  {
    id: 'aud-1005',
    timestamp: '2026-12-14 15:11 UTC',
    date: '2026-12-14',
    user: 'Elena Rostova',
    event: 'Restricted model request blocked',
    category: 'Permissions',
    resource: 'Claude Opus 4 — Research Sandbox',
    result: 'Blocked (Policy)',
    details: 'Demonstration policy simulation blocked Opus invocation outside authorized Production Research scope.',
    actorRole: 'Research Team',
  },
  {
    id: 'aud-1004',
    timestamp: '2026-12-10 13:05 UTC',
    date: '2026-12-10',
    user: 'Claire Sterling',
    event: 'Credential reference rotated',
    category: 'Credentials',
    resource: 'Compliance Telemetry Reader (••••••••5F20)',
    result: 'Recorded (Demo)',
    details: 'Rotated demonstration credential reference from ••••••••1K88 to ••••••••5F20.',
    actorRole: 'Read-only Auditor',
  },
  {
    id: 'aud-1003',
    timestamp: '2026-12-02 15:40 UTC',
    date: '2026-12-02',
    user: 'Marcus Vance',
    event: 'Credential reference rotated',
    category: 'Credentials',
    resource: 'Research Sandbox (••••••••3B18)',
    result: 'Recorded (Demo)',
    details: 'Completed 60-day sandbox credential rotation in local demonstration state.',
    actorRole: 'Technical Administrator',
  },
];

// Deterministic 90-day seeded usage dataset where the most recent 30 days sum to
// EXACTLY 128,450 requests and $1,284.60 estimated cost so Dashboard, Analytics, and Billing stay 100% coherent!
function buildSeededUsage(): UsageDayPoint[] {
  const models = ['Claude Sonnet 4', 'Claude 3.5 Haiku', 'Claude Opus 4'];
  const envs: UsageDayPoint['environment'][] = [
    'Production Research',
    'Research Sandbox',
    'Evaluation Pipeline',
  ];

  // Base date: 2026-12-22 going backwards 90 days
  const endDate = new Date('2026-12-22T00:00:00Z');
  const raw: UsageDayPoint[] = [];

  for (let i = 89; i >= 0; i--) {
    const d = new Date(endDate);
    d.setUTCDate(d.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });

    // Smooth deterministic enterprise weekday/weekend wave
    const dayOfWeek = d.getUTCDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const trend = 0.86 + ((89 - i) / 89) * 0.28;
    const wave = Math.sin(i * 0.42) * 0.12 + Math.cos(i * 0.19) * 0.08;
    const baseReq = isWeekend ? 2650 : 4850;
    const requests = Math.round(baseReq * trend * (1 + wave));
    const failed = Math.max(4, Math.round(requests * (0.004 + ((i * 7) % 5) * 0.0008)));
    const successful = requests - failed;
    const cost = Number((requests * 0.01).toFixed(2));

    raw.push({
      date: iso,
      label,
      requests,
      successful,
      failed,
      cost,
      provider: i % 11 === 0 ? 'Secondary Sandbox' : 'Anthropic Claude',
      environment: envs[i % 3],
      model: models[i % 3],
    });
  }

  // Normalize last 30 days (indices 60..89) so sum(requests) === 128,450 and sum(cost) === 1,284.60
  const last30 = raw.slice(60);
  const currentReqSum = last30.reduce((s, p) => s + p.requests, 0);
  const targetReq = 128450;
  const scale = targetReq / currentReqSum;

  let runningReq = 0;
  let runningCost = 0;
  for (let idx = 60; idx < 90; idx++) {
    const p = raw[idx];
    if (idx < 89) {
      const scaledReq = Math.round(p.requests * scale);
      const scaledFail = Math.max(3, Math.round(scaledReq * 0.0045));
      const scaledCost = Number((scaledReq * 0.01).toFixed(2));
      p.requests = scaledReq;
      p.failed = scaledFail;
      p.successful = scaledReq - scaledFail;
      p.cost = scaledCost;
      runningReq += scaledReq;
      runningCost = Number((runningCost + scaledCost).toFixed(2));
    } else {
      const remReq = targetReq - runningReq;
      const remFail = Math.max(4, Math.round(remReq * 0.0045));
      const remCost = Number((1284.6 - runningCost).toFixed(2));
      p.requests = remReq;
      p.failed = remFail;
      p.successful = remReq - remFail;
      p.cost = remCost;
    }
  }

  return raw;
}

export const SEEDED_USAGE_90D: UsageDayPoint[] = buildSeededUsage();

export const MODEL_USAGE_DISTRIBUTION = [
  { model: 'Claude Sonnet 4', share: 58, requests: 74501, cost: 745.06, color: '#536B7B' },
  { model: 'Claude 3.5 Haiku', share: 29, requests: 37250, cost: 223.5, color: '#91A5AA' },
  { model: 'Claude Opus 4', share: 13, requests: 16699, cost: 316.04, color: '#B78A72' },
];

export const ENVIRONMENT_USAGE_BREAKDOWN = [
  { environment: 'Production Research', share: 64, requests: 82208, cost: 822.14, color: '#536B7B' },
  { environment: 'Research Sandbox', share: 23, requests: 29544, cost: 295.46, color: '#91A5AA' },
  { environment: 'Evaluation Pipeline', share: 13, requests: 16698, cost: 167.0, color: '#B78A72' },
];

export const INITIAL_BUDGET_SETTINGS: BudgetSettings = {
  monthlyThreshold: 2000,
  warningPercentage: 75,
  emailNotifications: true,
  slackDigestDemo: false,
  reviewFrequency: 'Weekly',
  billingContact: 'Hannah Lindqvist — FinOps (Demo)',
  invoiceEmail: 'ap-billing@meridian-research.demo',
  paymentMethodRef: 'Corporate ACH Reference •••• 4812 (Demonstration Only)',
  invoiceCadence: 'Monthly consolidated (Illustrative)',
};

export const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'inv-2026-12',
    invoiceNumber: 'INV-DEMO-2026-12',
    period: 'Dec 1 – Dec 22, 2026 (Current)',
    issueDate: '2026-12-22',
    amount: 1284.6,
    status: 'Current Cycle (Est.)',
    provider: 'Anthropic Claude (Illustrative)',
    requestsCount: 128450,
    lineItems: [
      { description: 'Claude Sonnet 4 — Input & Output Token Allocation (Demo)', usage: '74,501 requests', unitRate: 'Illustrative tiered rate', subtotal: 745.06 },
      { description: 'Claude Opus 4 — Deep Synthesis Allocation (Demo)', usage: '16,699 requests', unitRate: 'Illustrative tiered rate', subtotal: 316.04 },
      { description: 'Claude 3.5 Haiku — High-Throughput Screening (Demo)', usage: '37,250 requests', unitRate: 'Illustrative tiered rate', subtotal: 223.5 },
    ],
  },
  {
    id: 'inv-2026-11',
    invoiceNumber: 'INV-DEMO-2026-11',
    period: 'Nov 1 – Nov 30, 2026',
    issueDate: '2026-12-01',
    amount: 1142.8,
    status: 'Illustrative Paid',
    provider: 'Anthropic Claude (Illustrative)',
    requestsCount: 114280,
    lineItems: [
      { description: 'Claude Sonnet 4 — Production Research (Demo)', usage: '66,282 requests', unitRate: 'Illustrative tiered rate', subtotal: 662.82 },
      { description: 'Claude Opus 4 — Deep Synthesis (Demo)', usage: '14,856 requests', unitRate: 'Illustrative tiered rate', subtotal: 281.18 },
      { description: 'Claude 3.5 Haiku — Sandbox & Eval (Demo)', usage: '33,142 requests', unitRate: 'Illustrative tiered rate', subtotal: 198.8 },
    ],
  },
  {
    id: 'inv-2026-10',
    invoiceNumber: 'INV-DEMO-2026-10',
    period: 'Oct 1 – Oct 31, 2026',
    issueDate: '2026-11-01',
    amount: 986.4,
    status: 'Illustrative Paid',
    provider: 'Anthropic Claude (Illustrative)',
    requestsCount: 98640,
    lineItems: [
      { description: 'Claude Sonnet 4 — Production Research (Demo)', usage: '57,211 requests', unitRate: 'Illustrative tiered rate', subtotal: 572.11 },
      { description: 'Claude Opus 4 — Deep Synthesis (Demo)', usage: '12,823 requests', unitRate: 'Illustrative tiered rate', subtotal: 242.69 },
      { description: 'Claude 3.5 Haiku — Sandbox & Eval (Demo)', usage: '28,606 requests', unitRate: 'Illustrative tiered rate', subtotal: 171.6 },
    ],
  },
  {
    id: 'inv-2026-09',
    invoiceNumber: 'INV-DEMO-2026-09',
    period: 'Sep 1 – Sep 30, 2026',
    issueDate: '2026-10-01',
    amount: 814.25,
    status: 'Illustrative Paid',
    provider: 'Anthropic Claude (Illustrative)',
    requestsCount: 81425,
    lineItems: [
      { description: 'Claude Sonnet 4 — Initial Pilot (Demo)', usage: '49,669 requests', unitRate: 'Illustrative tiered rate', subtotal: 496.69 },
      { description: 'Claude 3.5 Haiku — Sandbox Screening (Demo)', usage: '31,756 requests', unitRate: 'Illustrative tiered rate', subtotal: 317.56 },
    ],
  },
];

export const INITIAL_COMPLIANCE_CHECKLIST: ComplianceChecklistItem[] = [
  {
    id: 'cmp-01',
    category: 'Provider account ownership',
    title: 'Direct Organizational Registration with Anthropic',
    description: 'Confirm the official Anthropic Console organization is registered directly under Meridian Research Group legal entity.',
    status: 'Under review',
    owner: 'Alex Morgan',
    lastUpdated: '2026-12-19',
    note: 'Demonstration record — live account ownership is verified outside this demo.',
  },
  {
    id: 'cmp-02',
    category: 'Official API access',
    title: 'Authorized Production API Endpoint Allocation',
    description: 'Verify API access is provisioned solely through official Anthropic commercial API endpoints.',
    status: 'Documentation required',
    owner: 'Marcus Vance',
    lastUpdated: '2026-12-18',
    note: 'Awaiting live API onboarding documentation.',
  },
  {
    id: 'cmp-03',
    category: 'Commercial authorization',
    title: 'Executed Commercial Terms & Enterprise Agreement',
    description: 'Maintain record of applicable Anthropic commercial terms, acceptable use policy, and any enterprise addendum.',
    status: 'Documentation required',
    owner: 'Claire Sterling',
    lastUpdated: '2026-12-21',
    note: 'Actual Anthropic commercial authorization is NOT verified in this demonstration.',
  },
  {
    id: 'cmp-04',
    category: 'Billing ownership',
    title: 'Independent Corporate Billing Method & Tax Entity',
    description: 'Ensure invoices, payment methods, and spend limits are directly owned and funded by the client organization.',
    status: 'Under review',
    owner: 'Hannah Lindqvist',
    lastUpdated: '2026-12-17',
    note: 'FinOps review in progress (illustrative).',
  },
  {
    id: 'cmp-05',
    category: 'Administrative control',
    title: 'Exclusive Client Organization Administrator Privileges',
    description: 'Confirm primary organization owner and admin seats belong exclusively to internal employees.',
    status: 'Under review',
    owner: 'Alex Morgan',
    lastUpdated: '2026-12-20',
    note: 'Internal role matrix drafted for review.',
  },
  {
    id: 'cmp-06',
    category: 'Credential ownership',
    title: 'Internal Secret Vault & Key Lifecycle Custody',
    description: 'API keys are generated, vaulted, rotated, and revoked exclusively within client-controlled infrastructure.',
    status: 'Not reviewed',
    owner: 'Marcus Vance',
    lastUpdated: '2026-12-15',
    note: 'Pending live secret management integration.',
  },
  {
    id: 'cmp-07',
    category: 'Recovery permissions',
    title: 'Corporate Domain Recovery & Break-Glass Ownership',
    description: 'Confirm account recovery email, SSO domain claim, and emergency recovery codes remain solely with the organization.',
    status: 'Not reviewed',
    owner: 'Alex Morgan',
    lastUpdated: '2026-12-14',
    note: 'To be completed during live provider account setup.',
  },
  {
    id: 'cmp-08',
    category: 'Third-party access review',
    title: 'Removal of External or Implementation Partner Access',
    description: 'Verify no external consultants, agencies, or third-party intermediaries retain standing administrative access.',
    status: 'Not reviewed',
    owner: 'Claire Sterling',
    lastUpdated: '2026-12-12',
    note: 'Scheduled as final sign-off gate prior to production handover.',
  },
  {
    id: 'cmp-09',
    category: 'Contractual transfer approval',
    title: 'Written Provider Consent for Any Transfer or Assignment',
    description: 'Where an existing account or commercial arrangement is reassigned, obtain explicit prior written authorization from Anthropic.',
    status: 'Documentation required',
    owner: 'Claire Sterling',
    lastUpdated: '2026-12-21',
    note: 'No account transfer is executed or authorized by this demonstration interface.',
  },
];

export const INITIAL_VAULT_DOCUMENTS: VaultDocument[] = [
  {
    id: 'doc-01',
    name: 'Meridian_AI_Governance_Charter_Template.txt',
    category: 'Account Ownership',
    issuingOrg: 'Meridian Research Group (Internal Draft)',
    uploadDate: '2026-12-10',
    reviewStatus: 'Under review',
    expirationDate: '2027-12-10',
    fileSize: '42 KB',
    contentPreview:
      'ILLUSTRATIVE DEMONSTRATION TEMPLATE — NOT AN OFFICIAL AUTHORIZATION DOCUMENT.\n\nOrganization: Meridian Research Group (ORG-DEMO-2048)\nScope: Internal governance requirements for independently managed official AI API access.\n\n1. All provider accounts must be registered directly to Meridian Research Group.\n2. Billing, recovery emails, SSO domains, and API key custody remain exclusively internal.\n3. Any commercial assignment or account transfer requires explicit written approval from Anthropic.',
  },
  {
    id: 'doc-02',
    name: 'Commercial_Authorization_Checklist_Placeholder.txt',
    category: 'Commercial Authorization',
    issuingOrg: 'Legal & Procurement (Placeholder)',
    uploadDate: '2026-12-16',
    reviewStatus: 'Documentation required',
    expirationDate: 'Pending execution',
    fileSize: '18 KB',
    contentPreview:
      'PLACEHOLDER RECORD — NO SIGNED ANTHROPIC AGREEMENT IS STORED HERE.\n\nUse this vault slot during production onboarding to archive executed commercial terms, enterprise order forms, or written transfer approvals issued directly by Anthropic.',
  },
  {
    id: 'doc-03',
    name: 'FinOps_Budget_Allocation_Policy_v1.txt',
    category: 'Billing & Procurement',
    issuingOrg: 'Meridian Finance & Procurement',
    uploadDate: '2026-12-04',
    reviewStatus: 'Under review',
    expirationDate: '2027-06-30',
    fileSize: '31 KB',
    contentPreview:
      'ILLUSTRATIVE FINOPS POLICY — DEMONSTRATION DATA.\n\nMonthly Budget Threshold: $2,000.00 (Demo)\nWarning Notification: 75% utilization\nReview Cadence: Weekly executive cost visibility review.',
  },
  {
    id: 'doc-04',
    name: 'Security_Access_Boundary_Review_Draft.txt',
    category: 'Security & DPA',
    issuingOrg: 'Meridian Information Security',
    uploadDate: '2026-12-14',
    reviewStatus: 'Not reviewed',
    expirationDate: '2027-12-14',
    fileSize: '54 KB',
    contentPreview:
      'ILLUSTRATIVE SECURITY REVIEW DRAFT.\n\nCovers role-based model permissions, mandatory phishing-resistant MFA, 90-day API credential rotation policy, and zero retained third-party administrative access.',
  },
];

export const INITIAL_OWNERSHIP_QUESTIONS: OwnershipQuestion[] = [
  {
    id: 'own-01',
    question: 'Does the organization control the official account email?',
    guidance: 'Account registration and primary notifications must route to a corporate distribution list on Meridian Research Group domains.',
    status: 'Confirmed',
  },
  {
    id: 'own-02',
    question: 'Does the organization control authentication methods?',
    guidance: 'SAML SSO and phishing-resistant MFA policies should be administered exclusively by Meridian IT Security.',
    status: 'Confirmed',
  },
  {
    id: 'own-03',
    question: 'Does the organization control billing?',
    guidance: 'Direct corporate payment method, invoicing entity, and spend caps managed within the official provider portal.',
    status: 'Pending',
  },
  {
    id: 'own-04',
    question: 'Does the organization control API keys?',
    guidance: 'Keys provisioned and rotated exclusively by internal administrators and vaulted in client-owned secret storage.',
    status: 'Pending',
  },
  {
    id: 'own-05',
    question: 'Are recovery permissions under organizational control?',
    guidance: 'No external recovery phone numbers, personal emails, or third-party backup administrators retained.',
    status: 'Requires Review',
  },
  {
    id: 'own-06',
    question: 'Are any external administrative permissions retained?',
    guidance: 'Confirm zero standing access by vendors, contractors, or implementation partners after handoff.',
    status: 'Requires Review',
  },
];

export const INITIAL_SETTINGS: AppSettings = {
  general: {
    organizationName: 'Meridian Research Group',
    workspaceName: 'Enterprise Research Environment',
    timezone: 'UTC (Coordinated Universal Time)',
    language: 'English (United States)',
    dateFormat: 'YYYY-MM-DD',
  },
  appearance: {
    theme: 'light',
    compactInterface: false,
    reducedMotion: false,
  },
  notifications: {
    securityAlerts: true,
    billingNotifications: true,
    credentialRotationReminders: true,
    administrativeChanges: true,
  },
  preferences: {
    defaultDashboardView: 'Executive Overview',
    analyticsPeriod: '30d',
    tableDensity: 'Comfortable',
  },
};

export const INITIAL_NOTIFICATIONS: DemoNotification[] = [
  {
    id: 'not-01',
    title: 'Anthropic Claude pathway requires configuration',
    description: 'Complete the local demonstration wizard to review target endpoint and model settings.',
    timestamp: '12 minutes ago',
    category: 'Provider',
    read: false,
    route: '/app/integrations',
  },
  {
    id: 'not-02',
    title: 'Commercial authorization documentation pending',
    description: 'Contractual transfer approval and commercial terms require review in Compliance Center.',
    timestamp: '2 hours ago',
    category: 'Compliance',
    read: false,
    route: '/app/compliance',
  },
  {
    id: 'not-03',
    title: 'MFA enrollment reminder for Hannah Lindqvist',
    description: '1 of 6 directory members has not completed hardware MFA enrollment in demo state.',
    timestamp: 'Yesterday',
    category: 'Security',
    read: false,
    route: '/app/security',
  },
  {
    id: 'not-04',
    title: 'Monthly usage reached 64% of demo threshold',
    description: 'Estimated current-cycle cost is $1,284.60 against the $2,000.00 illustrative threshold.',
    timestamp: '2 days ago',
    category: 'Billing',
    read: true,
    route: '/app/billing',
  },
];
