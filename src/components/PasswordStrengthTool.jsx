import React, { useMemo, useState } from 'react';
import { Lock, Eye, EyeOff, CheckCircle2, Circle, ShieldCheck } from 'lucide-react';
import { evaluatePasswordLocally } from '../utils/passwordStrength';
import { useLanguage } from '../context/LanguageContext';

/**
 * 100% client-side Password Strength Checker.
 * Never transmits or stores entered passwords anywhere!
 */
export default function PasswordStrengthTool({ compact = false }) {
  const { lang, pick } = useLanguage();
  const [sample, setSample] = useState('');
  const [show, setShow] = useState(false);

  const result = useMemo(() => evaluatePasswordLocally(sample), [sample]);

  const checklist = [
    { key: 'length12', en: '12+ characters', mr: '१२+ अक्षरे' },
    { key: 'upper', en: 'Uppercase (A-Z)', mr: 'मोठी अक्षरे (A-Z)' },
    { key: 'lower', en: 'Lowercase (a-z)', mr: 'लहान अक्षरे (a-z)' },
    { key: 'number', en: 'Number (0-9)', mr: 'अंक (0-9)' },
    { key: 'symbol', en: 'Symbol (!@#$)', mr: 'चिन्ह (!@#$)' },
    { key: 'noCommon', en: 'No common words', mr: 'सामान्य शब्द नाहीत' },
  ];

  return (
    <div className={compact ? '' : 'card-surface p-6'}>
      {!compact && (
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/10 text-electric">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy">
                {lang === 'mr' ? 'लोकल पासवर्ड ताकद तपासणी' : 'Local Password Strength Checker'}
              </h3>
              <p className="text-xs text-slate-500">
                {lang === 'mr'
                  ? 'फक्त नमुना पासवर्ड तपासा — खरा पासवर्ड कधीही टाकू नका.'
                  : 'Test a sample passphrase — never enter real banking passwords.'}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            {lang === 'mr' ? '१००% लोकल (ब्राउझरमध्ये)' : '100% Local in Browser'}
          </span>
        </div>
      )}

      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          placeholder={
            lang === 'mr'
              ? 'नमुना पासफ्रेज टाइप करा (उदा. Mango!River#2026)'
              : 'Try a sample passphrase (e.g., Mango!River#2026)'
          }
          autoComplete="off"
          spellCheck={false}
          className="input-field pr-11 font-mono text-sm"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy transition-colors"
          aria-label={show ? 'Hide sample password' : 'Show sample password'}
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {/* Strength bar */}
      <div className="mt-3 flex items-center justify-between text-xs font-semibold mb-1.5">
        <span style={{ color: result.color }}>{pick(result.label)}</span>
        <span className="text-slate-500">{result.percent}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${result.percent}%`, backgroundColor: result.color }}
        />
      </div>

      {/* Criteria grid */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {checklist.map((item) => {
          const ok = sample ? result.checks[item.key] : false;
          return (
            <div
              key={item.key}
              className={`flex items-center gap-1.5 text-xs font-medium ${
                ok ? 'text-emerald-600' : 'text-slate-400'
              }`}
            >
              {ok ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Circle className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{lang === 'mr' ? item.mr : item.en}</span>
            </div>
          );
        })}
      </div>

      {!compact && (
        <p className="mt-4 rounded-xl bg-surface px-3 py-2 text-[11px] text-slate-500 leading-relaxed">
          {lang === 'mr'
            ? 'गोपनीयता हमी: ही तपासणी पूर्णपणे तुमच्या डिव्हाइसच्या मेमरीमध्ये होते. कोणताही डेटा Firebase किंवा सर्व्हरवर पाठवला किंवा जतन केला जात नाही.'
            : 'Privacy Guarantee: This analyzer executes solely in your browser memory. Zero keystrokes are ever sent to Firebase, logged, or stored.'}
        </p>
      )}
    </div>
  );
}
