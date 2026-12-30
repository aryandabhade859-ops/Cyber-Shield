import React from 'react';

export default function CyberShieldLogo({ dark = false, compact = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy shadow-md ring-1 ring-cyanbrand/30">
        <svg
          viewBox="0 0 48 48"
          className="h-6 w-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cs-shield-grad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2196F3" />
            </linearGradient>
          </defs>
          <path
            d="M24 5L9 11.5V22C9 31.8 15.3 40.6 24 43C32.7 40.6 39 31.8 39 22V11.5L24 5Z"
            fill="rgba(56,189,248,0.14)"
            stroke="url(#cs-shield-grad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 24.5L22 29L31 19"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyanbrand shadow-[0_0_8px_#38BDF8]" />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-lg font-extrabold tracking-tight ${
              dark ? 'text-white' : 'text-navy'
            }`}
          >
            Cyber<span className="text-electric">Shield</span>
          </span>
          <span
            className={`text-[10px] font-medium tracking-wide uppercase mt-0.5 ${
              dark ? 'text-cyanbrand/90' : 'text-slate-500'
            }`}
          >
            NGO &amp; SMB Defense
          </span>
        </div>
      )}
    </div>
  );
}
