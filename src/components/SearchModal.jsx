import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, ClipboardCheck, Lightbulb, X, ArrowRight } from 'lucide-react';
import { AWARENESS_MODULES } from '../data/awarenessContent';
import { ASSESSMENT_QUESTIONS } from '../data/questions';
import { RECOMMENDATION_LIBRARY } from '../utils/recommendationEngine';
import { useLanguage } from '../context/LanguageContext';

export default function SearchModal({ open, onClose }) {
  const { pick, lang } = useLanguage();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const index = useMemo(() => {
    const items = [];
    AWARENESS_MODULES.forEach((m) => {
      items.push({
        id: `mod_${m.id}`,
        type: 'awareness',
        icon: BookOpen,
        badge: lang === 'mr' ? 'जागरूकता धडा' : 'Awareness Guide',
        title: pick(m.title),
        subtitle: pick(m.summary),
        searchText: `${m.title.en} ${m.title.mr} ${m.summary.en} ${m.summary.mr} ${m.tag.en}`.toLowerCase(),
        route: `/awareness?topic=${m.id}`,
      });
    });

    ASSESSMENT_QUESTIONS.forEach((q) => {
      items.push({
        id: `q_${q.id}`,
        type: 'question',
        icon: ClipboardCheck,
        badge: lang === 'mr' ? 'मूल्यांकन प्रश्न' : 'Assessment Question',
        title: pick(q.question),
        subtitle: pick(q.tooltip),
        searchText: `${q.question.en} ${q.question.mr} ${q.tooltip.en} ${q.categoryId}`.toLowerCase(),
        route: `/assessment?category=${q.categoryId}`,
      });
    });

    Object.entries(RECOMMENDATION_LIBRARY).forEach(([qId, rec]) => {
      items.push({
        id: `rec_${qId}`,
        type: 'recommendation',
        icon: Lightbulb,
        badge: lang === 'mr' ? 'सुरक्षा उपाय' : 'Recommendation',
        title: pick(rec.title),
        subtitle: pick(rec.summary),
        searchText: `${rec.title.en} ${rec.title.mr} ${rec.summary.en} ${rec.summary.mr} ${rec.priority}`.toLowerCase(),
        route: '/recommendations',
      });
    });

    return items;
  }, [lang, pick]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return index.slice(0, 8);
    return index.filter((item) => item.searchText.includes(trimmed)).slice(0, 12);
  }, [index, query]);

  if (!open) return null;

  const handleSelect = (route) => {
    onClose();
    navigate(route);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-navy-950/60 backdrop-blur-sm px-4 pt-16 sm:pt-24 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 text-electric shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'mr'
                ? 'फिशिंग, MFA, बॅकअप, पासवर्ड किंवा प्रश्न शोधा...'
                : 'Search phishing, MFA, backups, passwords, questions...'
            }
            className="w-full text-sm text-navy placeholder:text-slate-400 outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-navy"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              {lang === 'mr' ? 'कोणतेही निकाल आढळले नाहीत.' : 'No results match your search.'}
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.route)}
                    className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-navy group-hover:text-electric">
                          {item.title}
                        </span>
                        <span className="hidden sm:inline-flex shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slate-300 group-hover:text-electric transition-colors" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-surface/60 px-4 py-2 text-[11px] text-slate-500">
          <span>
            {lang === 'mr' ? 'थेट उघडण्यासाठी क्लिक करा' : 'Click any result to jump directly'}
          </span>
          <span className="font-mono">ESC</span>
        </div>
      </div>
    </div>
  );
}
