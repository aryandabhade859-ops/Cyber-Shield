import React from 'react';
import { getRiskMeta } from '../utils/scoringEngine';
import { useLanguage } from '../context/LanguageContext';

/**
 * Animated radial SVG Security Score Gauge (0–100)
 */
export default function ScoreGauge({ score = 0, size = 180, strokeWidth = 14, dark = false }) {
  const { pick } = useLanguage();
  const clamped = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  const meta = getRiskMeta(clamped);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-label={`Security score ${clamped} out of 100 — ${meta.label.en}`}
    >
      <svg width={size} height={size} className="-rotate-90">
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}
          strokeWidth={strokeWidth}
        />
        {/* Active progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={meta.color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.4s ease',
            filter: `drop-shadow(0 0 6px ${meta.color}55)`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
        <span
          className={`font-extrabold tracking-tight leading-none ${dark ? 'text-white' : 'text-navy'}`}
          style={{ fontSize: Math.round(size * 0.25) }}
        >
          {clamped}
          <span
            className={`font-bold ${dark ? 'text-slate-400' : 'text-slate-400'}`}
            style={{ fontSize: Math.round(size * 0.11) }}
          >
            %
          </span>
        </span>
        <span
          className="mt-1.5 font-semibold leading-tight"
          style={{ color: meta.color, fontSize: Math.max(11, Math.round(size * 0.072)) }}
        >
          {pick(meta.shortLabel)}
        </span>
      </div>
    </div>
  );
}
