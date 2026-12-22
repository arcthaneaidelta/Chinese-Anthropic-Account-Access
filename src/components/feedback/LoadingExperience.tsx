import React, { useEffect, useState } from 'react';
import { BrandMark } from '../shared/BrandMark';

interface LoadingExperienceProps {
  onComplete: () => void;
}

const STATUS_MESSAGES = [
  'Initializing interface',
  'Preparing enterprise environment',
  'Loading demonstration data',
  'Configuring workspace',
  'Workspace ready',
];

export const LoadingExperience: React.FC<LoadingExperienceProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalDuration = prefersReduced ? 550 : 2100;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / totalDuration);
      // Natural architectural ease-out progress
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, prefersReduced ? 120 : 380);
        }, prefersReduced ? 80 : 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const statusIdx = Math.min(
    STATUS_MESSAGES.length - 1,
    Math.floor((progress / 100) * STATUS_MESSAGES.length)
  );

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5F4F0] text-[#27333D] transition-opacity duration-400 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Preparing your AETHER workspace"
    >
      {/* Subtle architectural hairline frame */}
      <div className="pointer-events-none fixed inset-6 sm:inset-10 border border-[#E1E4E2]/80" />

      <div className="relative flex flex-col items-center text-center px-6 max-w-sm w-full">
        {/* Three-line geometric symbol */}
        <div className="mb-8">
          <BrandMark
            size={48}
            strokeColor="#27333D"
            accentColor="#B78A72"
            animated
          />
        </div>

        {/* Wordmark */}
        <div
          className="text-[19px] font-medium tracking-[0.32em] text-[#27333D] uppercase mb-2.5 animate-fade-in"
          style={{ animationDelay: '120ms' }}
        >
          AETHER
        </div>

        <p className="text-[13px] text-[#73808A] tracking-wide mb-8">
          Preparing your workspace
        </p>

        {/* Thin horizontal architectural progress indicator */}
        <div className="w-full max-w-[260px]">
          <div className="h-[1.5px] w-full bg-[#E1E4E2] overflow-hidden">
            <div
              className="h-full bg-[#536B7B] transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#73808A]">
            <span className="transition-opacity duration-200">
              {STATUS_MESSAGES[statusIdx]}
            </span>
            <span className="tabular-nums font-medium text-[#536B7B]">
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom environment caption */}
      <div className="fixed bottom-12 text-[10px] uppercase tracking-[0.2em] text-[#73808A]/80">
        Enterprise AI Access &amp; Governance · Demonstration Environment
      </div>
    </div>
  );
};
