import React from 'react';
import { getRiskMeta } from '../utils/scoringEngine';
import { useLanguage } from '../context/LanguageContext';

export default function RiskBadge({ score, riskMeta, size = 'sm', showDot = true }) {
  const { pick } = useLanguage();
  const meta = riskMeta || getRiskMeta(score);

  const sizeClass =
    size === 'lg'
      ? 'px-3.5 py-1.5 text-sm font-bold'
      : size === 'xs'
        ? 'px-2 py-0.5 text-[11px] font-semibold'
        : 'px-2.5 py-1 text-xs font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border whitespace-nowrap ${meta.bgClass} ${sizeClass}`}
    >
      {showDot && (
        <span
          className="h-1.5 w-1.5 rounded-full shrink-0"
          style={{ backgroundColor: meta.color }}
        />
      )}
      {pick(meta.label)}
    </span>
  );
}
