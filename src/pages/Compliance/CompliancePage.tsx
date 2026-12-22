import React, { useRef, useState } from 'react';
import {
  Upload,
  FileText,
  Download,
  Eye,
  Scale,
  ShieldCheck,
  AlertCircle,
  Save,
} from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Modal } from '../../components/modals/Modal';
import type { ComplianceStatus, OwnershipAnswer, VaultDocument } from '../../types';
import { downloadTextFile } from '../../utils/export';

const COMPLIANCE_STATUSES: ComplianceStatus[] = [
  'Not reviewed',
  'Documentation required',
  'Under review',
  'Verified',
];

const OWNERSHIP_OPTIONS: OwnershipAnswer[] = ['Pending', 'Confirmed', 'Requires Review'];

export const CompliancePage: React.FC = () => {
  const {
    complianceChecklist,
    updateComplianceStatus,
    vaultDocuments,
    addVaultDocument,
    ownershipQuestions,
    updateOwnershipAnswer,
    commercialAuthRef,
    setCommercialAuthRef,
  } = useDemo();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [previewDoc, setPreviewDoc] = useState<VaultDocument | null>(null);
  const [authRefInput, setAuthRefInput] = useState(commercialAuthRef);
  const [uploadCategory, setUploadCategory] =
    useState<VaultDocument['category']>('Commercial Authorization');

  const confirmedCount = ownershipQuestions.filter((q) => q.status === 'Confirmed').length;
  const ownershipPct = Math.round((confirmedCount / ownershipQuestions.length) * 100);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const today = new Date().toISOString().slice(0, 10);

    addVaultDocument({
      name: file.name,
      category: uploadCategory,
      issuingOrg: 'Local Browser Upload (Session Only)',
      uploadDate: today,
      reviewStatus: 'Under review',
      expirationDate: 'To be determined',
      fileSize: `${sizeKb} KB`,
      isUserUploaded: true,
      blobUrl,
      contentPreview: `Local file selected from your device: ${file.name} (${sizeKb} KB, ${file.type || 'document'}). Stored strictly in local browser memory for this demonstration session and never uploaded to any server.`,
    });
    e.target.value = '';
  };

  const handleDownloadDoc = (doc: VaultDocument) => {
    if (doc.blobUrl) {
      const a = document.createElement('a');
      a.href = doc.blobUrl;
      a.download = doc.name;
      a.click();
      return;
    }
    downloadTextFile(doc.name, doc.contentPreview);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B78A72] mb-1">
            Governance &amp; Legal Clarity
          </div>
          <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
            Authorization &amp; Compliance
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1">
            Maintain a clear record of provider authorization, organizational ownership and
            operational requirements.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-[12px]">
          <span className="text-[var(--text-secondary)]">Anthropic Live Auth:</span>
          <StatusBadge label="Not Verified (Demo)" tone="warning" />
        </div>
      </div>

      {/* Commercial Authorization & Legal Clarity Card */}
      <div className="rounded-[12px] border border-[#536B7B]/35 bg-[var(--surface)] p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 max-w-3xl">
            <div className="h-9 w-9 rounded-[10px] bg-[#273641] text-[#F5F4F0] flex items-center justify-center shrink-0 mt-0.5">
              <Scale className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-[16.5px] font-medium text-[var(--text-primary)]">
                Commercial Authorization &amp; Contractual Assignment Notice
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                Official Anthropic API access must be governed under a legally authorized commercial
                arrangement belonging directly to your organization.{' '}
                <strong className="text-[var(--text-primary)]">
                  Account transfers, commercial agreement assignments, and any delegated
                  arrangements must be explicitly permitted by Anthropic and documented in writing.
                </strong>{' '}
                This demonstration interface does not verify, authorize, or execute any provider
                account transfer.
              </p>
            </div>
          </div>
        </div>

        {/* Written Authorization Reference Area */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label
              htmlFor="auth-ref-input"
              className="block text-[11.5px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)] mb-1.5"
            >
              Written Authorization / Commercial Order Reference (Local Demo Record)
            </label>
            <input
              id="auth-ref-input"
              type="text"
              value={authRefInput}
              onChange={(e) => setAuthRefInput(e.target.value)}
              placeholder="Enter internal legal archive reference ID..."
              className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono text-[13px] text-[var(--text-primary)] focus:border-[#536B7B] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setCommercialAuthRef(authRefInput)}
            className="inline-flex items-center justify-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save Reference
          </button>
        </div>
      </div>

      {/* Ownership Verification Section */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#536B7B]" />
              <h2 className="text-[16px] font-medium text-[var(--text-primary)]">
                Organizational Ownership Verification
              </h2>
            </div>
            <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
              Evaluate independent operational custody across all critical account control points
            </p>
          </div>
          <div className="sm:text-right">
            <div className="text-[22px] font-medium text-[var(--text-primary)] tabular-nums">
              {ownershipPct}%
            </div>
            <div className="text-[11px] text-[#8E6550] dark:text-[#D5AA92] font-medium">
              Demonstration checklist progress (not compliance certification)
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#536B7B] transition-all duration-300"
            style={{ width: `${ownershipPct}%` }}
          />
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {ownershipQuestions.map((q) => (
            <div
              key={q.id}
              className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="max-w-2xl">
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  {q.question}
                </div>
                <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">{q.guidance}</p>
              </div>
              <div className="inline-flex rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-0.5 text-[12px] shrink-0 self-start md:self-center">
                {OWNERSHIP_OPTIONS.map((opt) => {
                  const selected = q.status === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateOwnershipAnswer(q.id, opt)}
                      className={`rounded-[7px] px-2.5 py-1.5 font-medium transition-colors cursor-pointer ${
                        selected
                          ? opt === 'Confirmed'
                            ? 'bg-[#718F7A] text-white'
                            : opt === 'Requires Review'
                              ? 'bg-[#B89563] text-white'
                              : 'bg-[#273641] text-[#F5F4F0]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 9-Category Authorization Overview Checklist */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-medium text-[var(--text-primary)]">
              Authorization Overview Checklist (9 Governance Domains)
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)]">
              Fictional Meridian Research Group readiness tracker — actual provider verification is
              conducted outside this demo
            </p>
          </div>
          <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">
            {complianceChecklist.filter((i) => i.status === 'Verified').length} /{' '}
            {complianceChecklist.length} marked verified in demo
          </span>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {complianceChecklist.map((item, idx) => (
            <div
              key={item.id}
              className="px-5 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 max-w-3xl">
                <span className="font-mono text-[11.5px] text-[var(--text-secondary)] pt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-[#536B7B]">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      · Owner: {item.owner}
                    </span>
                  </div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)] mt-0.5">
                    {item.title}
                  </div>
                  <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
                    {item.description}
                  </p>
                  <div className="text-[11.5px] text-[#8E6550] dark:text-[#D5AA92] mt-1">
                    {item.note}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
                <StatusBadge
                  label={item.status}
                  tone={inferStatusTone(item.status)}
                />
                <select
                  value={item.status}
                  aria-label={`Update status for ${item.category}`}
                  onChange={(e) =>
                    updateComplianceStatus(item.id, e.target.value as ComplianceStatus)
                  }
                  className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] text-[var(--text-primary)] cursor-pointer"
                >
                  {COMPLIANCE_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documentation Vault */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-medium text-[var(--text-primary)]">
              Documentation Vault
            </h2>
            <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
              Archive internal charters, legal records, and upload local files for session preview.
              No signed third-party authorization documents are fabricated here.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <select
              value={uploadCategory}
              onChange={(e) =>
                setUploadCategory(e.target.value as VaultDocument['category'])
              }
              aria-label="Category for uploaded document"
              className="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[12.5px] text-[var(--text-primary)]"
            >
              <option>Commercial Authorization</option>
              <option>Account Ownership</option>
              <option>Security &amp; DPA</option>
              <option>Billing &amp; Procurement</option>
            </select>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFilePick}
              className="hidden"
              accept=".pdf,.txt,.md,.doc,.docx,.csv,.png,.jpg"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-[9px] bg-[#273641] px-4 py-2 text-[12.5px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Document
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[820px]">
            <thead className="bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3 font-medium">Document Name</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Issuing Organization</th>
                <th className="px-4 py-3 font-medium">Uploaded</th>
                <th className="px-4 py-3 font-medium">Review Status</th>
                <th className="px-4 py-3 font-medium">Expiration</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {vaultDocuments.map((doc) => (
                <tr key={doc.id} className="compact-row hover:bg-[var(--surface-subtle)]/70">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#536B7B] shrink-0" />
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">{doc.name}</div>
                        <div className="text-[11px] text-[var(--text-secondary)]">{doc.fileSize}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)]">{doc.category}</td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)]">{doc.issuingOrg}</td>
                  <td className="px-4 py-3.5 tabular-nums text-[12px] text-[var(--text-secondary)]">
                    {doc.uploadDate}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge
                      label={doc.reviewStatus}
                      tone={inferStatusTone(doc.reviewStatus)}
                    />
                  </td>
                  <td className="px-4 py-3.5 text-[12px] text-[var(--text-secondary)]">
                    {doc.expirationDate}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        title="Preview Document"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadDoc(doc)}
                        className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        title="Download Locally"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Document Preview Modal */}
      <Modal
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name ?? ''}
        subtitle={
          previewDoc ? `${previewDoc.category} · ${previewDoc.issuingOrg}` : ''
        }
        size="lg"
        footer={
          previewDoc ? (
            <button
              type="button"
              onClick={() => handleDownloadDoc(previewDoc)}
              className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download Copy
            </button>
          ) : null
        }
      >
        {previewDoc && (
          <div className="space-y-4">
            <div className="rounded-[10px] border border-[#B89563]/35 bg-[#B89563]/10 p-3.5 flex items-start gap-2.5 text-[12px] text-[var(--text-primary)]">
              <AlertCircle className="h-4 w-4 text-[#B89563] mt-0.5 shrink-0" />
              <span>
                Local document preview. Template files are illustrative placeholders and do not
                represent signed legal agreements with Anthropic.
              </span>
            </div>
            <pre className="whitespace-pre-wrap rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-primary)]">
              {previewDoc.contentPreview}
            </pre>
          </div>
        )}
      </Modal>
    </div>
  );
};
