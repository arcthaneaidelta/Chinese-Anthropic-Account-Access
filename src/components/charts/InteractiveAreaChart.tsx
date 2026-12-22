import React, { useMemo, useState } from 'react';
import type { UsageDayPoint } from '../../types';
import { formatCurrency, formatNumber } from '../../utils/export';

interface InteractiveAreaChartProps {
  data: UsageDayPoint[];
  metric: 'requests' | 'cost';
  height?: number;
  strokeColor?: string;
}

export const InteractiveAreaChart: React.FC<InteractiveAreaChartProps> = ({
  data,
  metric,
  height = 240,
  strokeColor = '#536B7B',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const padLeft = 56;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 32;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const { maxVal, points, linePath, areaPath, yTicks } = useMemo(() => {
    if (!data.length) {
      return { maxVal: 1, points: [], linePath: '', areaPath: '', yTicks: [0] };
    }
    const vals = data.map((d) => (metric === 'requests' ? d.requests : d.cost));
    const rawMax = Math.max(...vals, 1);
    const niceMax = rawMax * 1.15;

    const pts = data.map((d, i) => {
      const val = metric === 'requests' ? d.requests : d.cost;
      const x =
        data.length === 1
          ? padLeft + plotW / 2
          : padLeft + (i / (data.length - 1)) * plotW;
      const y = padTop + plotH - (val / niceMax) * plotH;
      return { x, y, val, item: d };
    });

    const line = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');

    const area =
      pts.length > 0
        ? `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
        : '';

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => niceMax * t);
    return { maxVal: niceMax, points: pts, linePath: line, areaPath: area, yTicks: ticks };
  }, [data, metric, plotW, plotH]);

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;
  const xLabelStep = Math.max(1, Math.floor(data.length / 6));

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={metric === 'requests' ? 'Daily API requests chart' : 'Daily estimated expenditure chart'}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <defs>
          <linearGradient id={`areaGrad-${metric}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.16" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines & Y ticks */}
        {yTicks.map((tick, idx) => {
          const y = padTop + plotH - (tick / maxVal) * plotH;
          const label =
            metric === 'requests'
              ? tick >= 1000
                ? `${(tick / 1000).toFixed(1)}k`
                : `${Math.round(tick)}`
              : `$${Math.round(tick)}`;
          return (
            <g key={idx}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray={idx === 0 ? undefined : '2 3'}
              />
              <text
                x={padLeft - 10}
                y={y + 3.5}
                textAnchor="end"
                className="fill-[var(--text-secondary)] text-[10px] tabular-nums"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        {areaPath && <path d={areaPath} fill={`url(#areaGrad-${metric})`} />}

        {/* Main line */}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}

        {/* X axis labels */}
        {points.map((p, idx) => {
          const show = idx === 0 || idx === points.length - 1 || idx % xLabelStep === 0;
          if (!show) return null;
          return (
            <text
              key={p.item.date}
              x={p.x}
              y={height - 8}
              textAnchor={idx === 0 ? 'start' : idx === points.length - 1 ? 'end' : 'middle'}
              className="fill-[var(--text-secondary)] text-[10px]"
            >
              {p.item.label}
            </text>
          );
        })}

        {/* Hover guide line and point */}
        {activePoint && (
          <g>
            <line
              x1={activePoint.x}
              x2={activePoint.x}
              y1={padTop}
              y2={padTop + plotH}
              stroke="#B78A72"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="4.5"
              fill="var(--surface)"
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        )}

        {/* Interactive invisible hit strips */}
        {points.map((p, idx) => {
          const stripW = plotW / Math.max(points.length, 1);
          return (
            <rect
              key={p.item.date}
              x={p.x - stripW / 2}
              y={padTop}
              width={stripW}
              height={plotH}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setHoveredIdx(idx)}
            />
          );
        })}
      </svg>

      {/* Floating crisp tooltip */}
      {activePoint && (
        <div
          className="pointer-events-none absolute top-2 z-20 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 shadow-[0_8px_24px_rgba(39,51,61,0.1)] text-[12px]"
          style={{
            left:
              activePoint.x / width > 0.65
                ? `calc(${(activePoint.x / width) * 100}% - 190px)`
                : `calc(${(activePoint.x / width) * 100}% + 12px)`,
          }}
        >
          <div className="font-medium text-[var(--text-primary)] mb-1">
            {activePoint.item.label}, 2026
          </div>
          <div className="flex items-center justify-between gap-5 text-[var(--text-secondary)]">
            <span>API Requests</span>
            <span className="font-medium text-[var(--text-primary)] tabular-nums">
              {formatNumber(activePoint.item.requests)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-5 text-[var(--text-secondary)] mt-0.5">
            <span>Estimated Cost</span>
            <span className="font-medium text-[#B78A72] tabular-nums">
              {formatCurrency(activePoint.item.cost)}
            </span>
          </div>
          <div className="mt-1 pt-1 border-t border-[var(--border-subtle)] text-[10.5px] text-[var(--text-secondary)]">
            {activePoint.item.environment} · {activePoint.item.model}
          </div>
        </div>
      )}
    </div>
  );
};
