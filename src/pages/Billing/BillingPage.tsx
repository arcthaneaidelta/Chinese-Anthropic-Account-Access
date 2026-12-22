import React, { useState } from 'react';
import { CreditCard, FileText, Download, Printer, Info, Save } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { MODEL_USAGE_DISTRIBUTION, SEEDED_USAGE_90D } from '../../data/demoData';
import { InteractiveAreaChart } from '../../components/charts/InteractiveAreaChart';
import { StatusBadge, inferStatusTone } from '../../components/shared/StatusBadge';
import { Modal } from '../../components/modals/Modal';
import type { InvoiceRecord } from '../../types';
import { downloadTextFile, formatCurrency, formatNumber } from '../../utils/export';

export const BillingPage: React.FC = () => {
  const { budgetSettings, updateBudgetSettings, invoices, addToast } = useDemo();
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);
  const [form, setForm] = useState(budgetSettings);

  const last30 = SEEDED_USAGE_90D.slice(-30);
  const currentPeriodCost = 1284.6;
  const utilizationPct = Math.min(100, Math.round((currentPeriodCost / form.monthlyThreshold) * 100));
  const warningAmount = (form.monthlyThreshold * form.warningPercentage) / 100;

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    updateBudgetSettings(form);
  };

  const handleExportInvoiceHtml = (inv: InvoiceRecord) => {
    const html = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>${inv.invoiceNumber} — AETHER Demonstration Statement</title>
<style>
  body { font-family: Inter, -apple-system, sans-serif; color: #27333D; padding: 48px; max-width: 780px; margin: 0 auto; background: #fff; }
  .banner { background: #F5F4F0; border: 1px solid #B78A72; padding: 12px 16px; border-radius: 8px; font-size: 12px; margin-bottom: 28px; color: #8E6550; }
  h1 { font-size: 22px; margin: 0 0 4px; }
  .meta { color: #73808A; font-size: 13px; margin-bottom: 28px; }
  table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
  th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #E1E4E2; }
  th { background: #F9F8F5; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #73808A; }
  .right { text-align: right; font-variant-numeric: tabular-nums; }
  .total { font-size: 18px; font-weight: 600; text-align: right; margin-top: 24px; }
</style></head>
<body>
  <div class="banner"><strong>ILLUSTRATIVE DEMONSTRATION STATEMENT</strong> — Not an official Anthropic invoice. No real payment was processed.</div>
  <h1>AETHER · Financial Visibility Statement</h1>
  <div class="meta">Statement Reference: ${inv.invoiceNumber} · Period: ${inv.period}<br/>Organization: Meridian Research Group (ORG-DEMO-2048) · Issued: ${inv.issueDate}</div>
  <table>
    <thead><tr><th>Description</th><th>Usage</th><th>Rate Basis</th><th class="right">Subtotal</th></tr></thead>
    <tbody>
      ${inv.lineItems
        .map(
          (li) =>
            `<tr><td>${li.description}</td><td>${li.usage}</td><td>${li.unitRate}</td><td class="right">${formatCurrency(li.subtotal)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>
  <div class="total">Illustrative Total: ${formatCurrency(inv.amount)}</div>
</body></html>`;

    downloadTextFile(`${inv.invoiceNumber}-demonstration.html`, html, 'text/html;charset=utf-8');
    addToast({
      title: 'Demonstration statement exported',
      description: `Downloaded printable HTML/PDF statement (${inv.invoiceNumber}).`,
      variant: 'success',
    });
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
          Billing &amp; Financial Visibility
        </h1>
        <p className="text-[14px] text-[var(--text-secondary)] mt-1">
          Monitor expenditure, budget thresholds, and direct organizational billing governance.
        </p>
      </div>

      {/* 4 Overview KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Current Demo-Period Expenditure',
            value: '$1,284.60',
            sub: 'Dec 1 – Dec 22, 2026 (Illustrative)',
          },
          {
            label: 'Estimated Monthly Expenditure',
            value: '$1,410.00',
            sub: 'Projected at current daily run-rate',
          },
          {
            label: 'Previous Period Expenditure',
            value: '$1,142.80',
            sub: 'Nov 1 – Nov 30, 2026 (+12.4%)',
          },
          {
            label: 'Average Daily Cost',
            value: '$42.82',
            sub: 'Across 30-day seeded baseline',
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
          >
            <div className="text-[12px] text-[var(--text-secondary)]">{card.label}</div>
            <div className="mt-2 text-[26px] font-medium text-[var(--text-primary)] tabular-nums">
              {card.value}
            </div>
            <div className="mt-1 text-[11.5px] text-[var(--text-secondary)]">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Cost Trend + Model-Level Cost Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)] mb-1">
            30-Day Expenditure Trend
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)] mb-4">
            Illustrative daily cost accumulation across Meridian Research Group
          </p>
          <InteractiveAreaChart data={last30} metric="cost" strokeColor="#B78A72" />
        </div>

        <div className="lg:col-span-4 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-[15.5px] font-medium text-[var(--text-primary)] mb-1">
              Model-Level Cost Distribution
            </h2>
            <p className="text-[12px] text-[var(--text-secondary)] mb-5">
              Current period share ($1,284.60 total)
            </p>
            <div className="space-y-4">
              {MODEL_USAGE_DISTRIBUTION.map((m) => {
                const costPct = Math.round((m.cost / currentPeriodCost) * 100);
                return (
                  <div key={m.model} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium text-[var(--text-primary)]">{m.model}</span>
                      <span className="tabular-nums font-medium text-[var(--text-primary)]">
                        {formatCurrency(m.cost)}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${costPct}%`, backgroundColor: m.color }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[var(--text-secondary)] tabular-nums">
                      <span>{formatNumber(m.requests)} requests</span>
                      <span>{costPct}% of spend</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] text-[11.5px] text-[var(--text-secondary)]">
            Illustrative tiered estimation — official billing originates solely from your provider
            account.
          </div>
        </div>
      </div>

      {/* Payment Configuration & Budget Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Payment Configuration Panel */}
        <div className="lg:col-span-5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
                Payment Configuration
              </h2>
              <p className="text-[12px] text-[var(--text-secondary)] mt-0.5">
                Independent direct-to-provider billing ownership
              </p>
            </div>
            <CreditCard className="h-4 w-4 text-[#536B7B] shrink-0 mt-1" />
          </div>

          <div className="rounded-[10px] border border-[#536B7B]/30 bg-[#536B7B]/8 p-4 flex items-start gap-2.5 text-[12.5px] text-[var(--text-primary)]">
            <Info className="h-4 w-4 text-[#536B7B] mt-0.5 shrink-0" />
            <span>
              <strong>Payment management is available through the official provider account.</strong>{' '}
              AETHER never stores live payment cards or bank credentials.
            </span>
          </div>

          <dl className="divide-y divide-[var(--border-subtle)] text-[13px]">
            {[
              ['Payment Method Reference', budgetSettings.paymentMethodRef],
              ['Billing Contact', budgetSettings.billingContact],
              ['Invoice Delivery Email', budgetSettings.invoiceEmail],
              ['Invoice Preferences', budgetSettings.invoiceCadence],
              [
                'Spending Notifications',
                budgetSettings.emailNotifications ? 'Enabled (Demo)' : 'Paused (Demo)',
              ],
            ].map(([k, v]) => (
              <div key={k} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[var(--text-secondary)]">{k}</dt>
                <dd className="font-medium text-[var(--text-primary)] sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Interactive Budget Controls */}
        <form
          onSubmit={handleSaveBudget}
          className="lg:col-span-7 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
                Budget Controls &amp; Thresholds
              </h2>
              <p className="text-[12px] text-[var(--text-secondary)]">
                Configure internal cost governance thresholds in local demonstration state
              </p>
            </div>
            <span className="text-[12.5px] font-medium text-[#B78A72] tabular-nums">
              {utilizationPct}% of {formatCurrency(form.monthlyThreshold)}
            </span>
          </div>

          {/* Visual utilization progress */}
          <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 space-y-2">
            <div className="flex justify-between text-[12px]">
              <span className="text-[var(--text-secondary)]">Current cycle utilization</span>
              <span className="font-medium text-[var(--text-primary)] tabular-nums">
                {formatCurrency(currentPeriodCost)} / {formatCurrency(form.monthlyThreshold)}
              </span>
            </div>
            <div className="relative h-2.5 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#536B7B] transition-all"
                style={{ width: `${utilizationPct}%` }}
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#B89563]"
                style={{ left: `${form.warningPercentage}%` }}
                title={`Warning threshold: ${form.warningPercentage}%`}
              />
            </div>
            <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
              Warning notification triggers at {form.warningPercentage}% (
              {formatCurrency(warningAmount)})
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Monthly Threshold (USD)
              </label>
              <input
                type="number"
                min={500}
                max={100000}
                step={100}
                value={form.monthlyThreshold}
                onChange={(e) =>
                  setForm({ ...form, monthlyThreshold: Number(e.target.value) || 500 })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] tabular-nums text-[var(--text-primary)]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Warning Percentage (%)
              </label>
              <input
                type="number"
                min={25}
                max={95}
                step={5}
                value={form.warningPercentage}
                onChange={(e) =>
                  setForm({ ...form, warningPercentage: Number(e.target.value) || 75 })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] tabular-nums text-[var(--text-primary)]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[var(--text-primary)] mb-1.5">
                Cost Review Frequency
              </label>
              <select
                value={form.reviewFrequency}
                onChange={(e) =>
                  setForm({
                    ...form,
                    reviewFrequency: e.target.value as typeof form.reviewFrequency,
                  })
                }
                className="w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] text-[var(--text-primary)]"
              >
                <option>Weekly</option>
                <option>Bi-weekly</option>
                <option>Monthly</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-5 text-[12.5px]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.emailNotifications}
                  onChange={(e) => setForm({ ...form, emailNotifications: e.target.checked })}
                  className="accent-[#536B7B]"
                />
                <span>Threshold Email Alerts</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.slackDigestDemo}
                  onChange={(e) => setForm({ ...form, slackDigestDemo: e.target.checked })}
                  className="accent-[#536B7B]"
                />
                <span>FinOps Weekly Digest (Demo)</span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[13px] font-medium text-[#F5F4F0] hover:bg-[#354856] transition-colors cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Budget Controls
            </button>
          </div>
        </form>
      </div>

      {/* Billing History Table */}
      <div className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-subtle)]">
          <h2 className="text-[15.5px] font-medium text-[var(--text-primary)]">
            Billing History (Fictional Demonstration Statements)
          </h2>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Click any statement to inspect line items or export a simulated invoice document
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[700px]">
            <thead className="bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
              <tr className="compact-row">
                <th className="px-5 py-3 font-medium">Statement</th>
                <th className="px-4 py-3 font-medium">Billing Period</th>
                <th className="px-4 py-3 font-medium">Requests</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Amount</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="compact-row hover:bg-[var(--surface-subtle)]/70">
                  <td className="px-5 py-3.5 font-mono text-[12.5px] font-medium text-[var(--text-primary)]">
                    {inv.invoiceNumber}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)]">{inv.period}</td>
                  <td className="px-4 py-3.5 tabular-nums text-[var(--text-secondary)]">
                    {formatNumber(inv.requestsCount)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge
                      label={inv.status}
                      tone={inferStatusTone(inv.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium tabular-nums text-[var(--text-primary)]">
                    {formatCurrency(inv.amount)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(inv)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#536B7B]" />
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Detail Modal */}
      <Modal
        open={selectedInvoice !== null}
        onClose={() => setSelectedInvoice(null)}
        title={selectedInvoice ? `Statement ${selectedInvoice.invoiceNumber}` : ''}
        subtitle={
          selectedInvoice
            ? `${selectedInvoice.period} · Illustrative Demonstration Statement`
            : ''
        }
        size="lg"
        footer={
          selectedInvoice ? (
            <>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--border-subtle)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => handleExportInvoiceHtml(selectedInvoice)}
                className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#273641] px-4 py-2 text-[12.5px] font-medium text-[#F5F4F0] hover:bg-[#354856] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Export Statement
              </button>
            </>
          ) : null
        }
      >
        {selectedInvoice && (
          <div className="space-y-5 text-[13px]">
            <div className="rounded-[10px] border border-[#B78A72]/35 bg-[#B78A72]/10 p-3.5 text-[12px] text-[#8E6550] dark:text-[#D5AA92]">
              Demonstration invoice record for Meridian Research Group (ORG-DEMO-2048). Not an
              official Anthropic billing statement.
            </div>

            <div className="overflow-x-auto rounded-[10px] border border-[var(--border-subtle)]">
              <table className="w-full text-left text-[12.5px]">
                <thead className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Line Item</th>
                    <th className="px-4 py-2.5 font-medium">Usage</th>
                    <th className="px-4 py-2.5 font-medium text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {selectedInvoice.lineItems.map((li) => (
                    <tr key={li.description}>
                      <td className="px-4 py-3 text-[var(--text-primary)]">{li.description}</td>
                      <td className="px-4 py-3 text-[var(--text-secondary)] tabular-nums">
                        {li.usage}
                      </td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums text-[var(--text-primary)]">
                        {formatCurrency(li.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
              <span className="text-[var(--text-secondary)]">Total Illustrative Expenditure</span>
              <span className="text-[20px] font-medium tabular-nums text-[var(--text-primary)]">
                {formatCurrency(selectedInvoice.amount)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
