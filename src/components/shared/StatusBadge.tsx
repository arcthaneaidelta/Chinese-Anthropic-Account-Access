import React from 'react';

type BadgeTone = 'neutral' | 'brand' | 'copper' | 'success' | 'warning' | 'danger';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
  brand:
    'bg-[#536B7B]/10 text-[#536B7B] dark:text-[#A4BAC8] border-[#536B7B]/20',
  copper:
    'bg-[#B78A72]/12 text-[#8E6550] dark:text-[#D5AA92] border-[#B78A72]/30',
  success:
    'bg-[#718F7A]/12 text-[#4E6B57] dark:text-[#96B8A0] border-[#718F7A]/30',
  warning:
    'bg-[#B89563]/14 text-[#8A6B3E] dark:text-[#D7B685] border-[#B89563]/30',
  danger:
    'bg-[#B87570]/14 text-[#8E4E4A] dark:text-[#D99B96] border-[#B87570]/30',
};

const DOT_MAP: Record<BadgeTone, string> = {
  neutral: 'bg-[#73808A]',
  brand: 'bg-[#536B7B]',
  copper: 'bg-[#B78A72]',
  success: 'bg-[#718F7A]',
  warning: 'bg-[#B89563]',
  danger: 'bg-[#B87570]',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = 'neutral',
  dot = true,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${TONE_MAP[tone]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${DOT_MAP[tone]}`} />}
      {label}
    </span>
  );
};

export function inferStatusTone(status: string): BadgeTone {
  const s = status.toLowerCase();
  if (s.includes('revoked') || s.includes('blocked') || s.includes('deactivated')) return 'danger';
  if (
    s.includes('configuration required') ||
    s.includes('documentation required') ||
    s.includes('requires review') ||
    s.includes('review required') ||
    s.includes('medium') ||
    s.includes('pending')
  ) {
    return 'warning';
  }
  if (
    s.includes('verified') ||
    s.includes('confirmed') ||
    s.includes('active') ||
    s.includes('paid') ||
    s.includes('recorded')
  ) {
    return 'success';
  }
  if (s.includes('demo configuration') || s.includes('under review') || s.includes('current')) {
    return 'copper';
  }
  if (s.includes('invited') || s.includes('low')) return 'brand';
  return 'neutral';
}
