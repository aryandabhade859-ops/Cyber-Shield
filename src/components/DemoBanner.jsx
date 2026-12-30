import React, { useState } from 'react';
import { FlaskConical, Info, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function DemoBanner() {
  const { isDemoMode } = useAuth();
  const { lang } = useLanguage();
  const [showInfo, setShowInfo] = useState(false);

  if (!isDemoMode) return null;

  return (
    <div className="relative bg-navy-900 text-slate-200 border-b border-cyanbrand/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-cyanbrand/15 px-2 py-0.5 font-semibold text-cyanbrand shrink-0">
            <FlaskConical className="h-3 w-3" />
            {lang === 'mr' ? 'डेमो मोड' : 'DEMO MODE'}
          </span>
          <span className="truncate text-slate-300">
            {lang === 'mr'
              ? 'स्थानिक नमुना डेटा व localStorage वापरून सुरू आहे. Firebase जोडण्यासाठी .env तयार करा.'
              : 'Running with local sample data & localStorage. Add Firebase keys in .env for live cloud sync.'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowInfo((v) => !v)}
          className="inline-flex items-center gap-1 text-cyanbrand hover:text-white transition-colors shrink-0 font-medium"
        >
          <Info className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{lang === 'mr' ? 'अधिक माहिती' : 'Setup Info'}</span>
        </button>
      </div>

      {showInfo && (
        <div className="absolute right-4 top-full z-50 mt-1 w-80 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-xl animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-navy">
              {lang === 'mr' ? 'डेमो मोडबद्दल' : 'About Demo Mode'}
            </h4>
            <button
              type="button"
              onClick={() => setShowInfo(false)}
              className="text-slate-400 hover:text-navy"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="leading-relaxed mb-2">
            No Firebase credentials were detected in <code className="bg-slate-100 px-1 rounded">.env</code>.
            Every feature (assessment, scoring, recommendations, PDF reports, admin console) is fully functional using browser <code className="bg-slate-100 px-1 rounded">localStorage</code>.
          </p>
          <div className="rounded-lg bg-surface p-2.5 space-y-1 text-[11px] font-mono text-navy">
            <div>Org Demo: demo@sevagram.org</div>
            <div>Admin Demo: admin@cybershield.demo</div>
          </div>
        </div>
      )}
    </div>
  );
}
