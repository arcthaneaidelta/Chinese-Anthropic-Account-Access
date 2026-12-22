import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X, ShieldAlert } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useDemo();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const iconColor =
          toast.variant === 'success'
            ? 'text-[#718F7A]'
            : toast.variant === 'warning'
              ? 'text-[#B89563]'
              : toast.variant === 'error'
                ? 'text-[#B87570]'
                : 'text-[#536B7B]';

        const Icon =
          toast.variant === 'success'
            ? CheckCircle2
            : toast.variant === 'warning'
              ? AlertTriangle
              : toast.variant === 'error'
                ? ShieldAlert
                : Info;

        return (
          <div
            key={toast.id}
            className="pointer-events-auto animate-toast-in flex items-start gap-3 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3 shadow-[0_8px_24px_rgba(39,51,61,0.08)]"
          >
            <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${iconColor}`} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-[var(--text-primary)] leading-snug">
                {toast.title}
              </p>
              {toast.description && (
                <p className="text-[12px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-0.5 rounded transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
