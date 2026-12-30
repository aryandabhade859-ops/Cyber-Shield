import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

export default function Tooltip({ text, position = 'top', children }) {
  const [open, setOpen] = useState(false);

  const posClass =
    position === 'bottom'
      ? 'top-full mt-2 left-1/2 -translate-x-1/2'
      : position === 'left'
        ? 'right-full mr-2 top-1/2 -translate-y-1/2'
        : 'bottom-full mb-2 left-1/2 -translate-x-1/2';

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center text-slate-400 hover:text-electric transition-colors focus:outline-none"
        aria-label={text}
      >
        {children || <HelpCircle className="h-4 w-4" />}
      </button>
      {open && (
        <span
          role="tooltip"
          className={`absolute z-40 w-64 rounded-xl bg-navy px-3 py-2 text-xs font-medium leading-relaxed text-slate-100 shadow-xl border border-white/10 pointer-events-none animate-fade-in ${posClass}`}
        >
          {text}
        </span>
      )}
    </span>
  );
}
