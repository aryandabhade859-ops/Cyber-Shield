import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lightbulb,
  CheckCircle2,
  Circle,
  FileDown,
  ArrowRight,
  Search,
  ClipboardCheck,
  Sparkles,
  Clock,
  IndianRupee,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import {
  generateRecommendations,
  getRecommendationCounts,
  PRIORITY_META,
} from '../utils/recommendationEngine';
import { ASSESSMENT_CATEGORIES } from '../data/questions';
import { downloadSecurityReportPDF } from '../utils/pdfGenerator';
import LoadingSpinner from '../components/LoadingSpinner';

export default function RecommendationsPage() {
  const { user, fetchOrgAssessments, toggleChecklistItem, isDemoMode } = useAuth();
  const { lang, pick, t } = useLanguage();
  const { showToast } = useToast();

  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const list = await fetchOrgAssessments(user?.id);
        if (active) setAssessment(list[0] || null);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user?.id, fetchOrgAssessments]);

  const recommendations = useMemo(
    () => (assessment ? generateRecommendations(assessment.answers || {}) : []),
    [assessment]
  );

  const counts = useMemo(() => getRecommendationCounts(recommendations), [recommendations]);
  const completedSet = useMemo(
    () => new Set(assessment?.completedChecklist || []),
    [assessment]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recommendations.filter((r) => {
      if (priorityFilter !== 'all' && r.priority !== priorityFilter) return false;
      if (!q) return true;
      return `${r.title.en} ${r.title.mr} ${r.summary.en} ${r.summary.mr} ${r.categoryId}`
        .toLowerCase()
        .includes(q);
    });
  }, [recommendations, priorityFilter, query]);

  const handleToggleDone = async (recId) => {
    if (!assessment) return;
    await toggleChecklistItem(assessment.id, recId);
    setAssessment((prev) => {
      if (!prev) return prev;
      const next = new Set(prev.completedChecklist || []);
      if (next.has(recId)) next.delete(recId);
      else next.add(recId);
      return { ...prev, completedChecklist: Array.from(next) };
    });
  };

  if (loading) return <LoadingSpinner label={t('common.loading')} />;

  if (!assessment) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="card-surface p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-electric/10 text-electric mb-4">
            <Lightbulb className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-navy">
            {lang === 'mr' ? 'शिफारसींसाठी प्रथम मूल्यांकन करा' : 'Complete an Assessment First'}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {lang === 'mr'
              ? 'तुमच्या संस्थेच्या उत्तरांवर आधारित वैयक्तिक शिफारसी पाहण्यासाठी स्वयं-मूल्यांकन पूर्ण करा.'
              : 'Take the 5-minute self-assessment to generate personalized, prioritized security recommendations.'}
          </p>
          <Link to="/assessment" className="btn-primary mt-6">
            <ClipboardCheck className="h-4 w-4" />
            {t('common.startAssessment')}
          </Link>
        </div>
      </div>
    );
  }

  const completedCount = recommendations.filter((r) => completedSet.has(r.id)).length;
  const completionPct =
    recommendations.length > 0 ? Math.round((completedCount / recommendations.length) * 100) : 100;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="inline-flex rounded-full bg-electric/10 px-3 py-1 text-xs font-bold text-electric uppercase tracking-wider">
            {lang === 'mr' ? 'स्मार्ट शिफारस प्रणाली' : 'Smart Recommendation System'}
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
            {lang === 'mr' ? 'वैयक्तिक सायबर सुरक्षा कृती आराखडा' : 'Personalized Action Plan'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {lang === 'mr'
              ? `${user?.name} साठी प्राधान्यक्रमानुसार तयार केलेले मोफत व व्यावहारिक उपाय.`
              : `Prioritized free and low-cost fixes generated from ${user?.name}’s latest assessment.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            downloadSecurityReportPDF({
              organization: user,
              assessment,
              isDemoMode,
            });
            showToast('PDF Action Checklist downloaded!', 'success');
          }}
          className="btn-primary shrink-0"
        >
          <FileDown className="h-4 w-4" />
          {t('common.downloadPdf')}
        </button>
      </div>

      {/* Priority KPI Pills */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { key: 'all', label: lang === 'mr' ? 'सर्व उपाय' : 'All Actions', val: counts.total, color: 'text-navy' },
          { key: 'critical', label: pick(PRIORITY_META.critical.label), val: counts.critical, color: 'text-red-600' },
          { key: 'high', label: pick(PRIORITY_META.high.label), val: counts.high, color: 'text-orange-600' },
          { key: 'medium', label: pick(PRIORITY_META.medium.label), val: counts.medium, color: 'text-amber-600' },
          { key: 'low', label: pick(PRIORITY_META.low.label), val: counts.low, color: 'text-sky-600' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setPriorityFilter(item.key)}
            className={`card-surface p-4 text-left transition-all ${
              priorityFilter === item.key ? 'ring-2 ring-electric border-electric' : 'hover:border-slate-300'
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 truncate">
              {item.label}
            </p>
            <p className={`mt-1 text-2xl font-extrabold ${item.color}`}>{item.val}</p>
          </button>
        ))}
      </div>

      {/* Progress Banner + Search */}
      <div className="card-surface p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className="text-navy">
              {lang === 'mr' ? 'सुधारणा चेकलिस्ट प्रगती' : 'Improvement Checklist Progress'}
            </span>
            <span className="text-electric">
              {completedCount}/{recommendations.length} ({completionPct}%)
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-electric to-emerald-500 transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('nav.searchPlaceholder')}
            className="input-field pl-10 !py-2"
          />
        </div>
      </div>

      {/* Recommendations List */}
      {recommendations.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-emerald-500 mb-3" />
          <h2 className="text-xl font-bold text-navy">
            {lang === 'mr' ? 'सर्व मूलभूत उपाय मजबूत आहेत!' : 'All Assessed Controls Are Strong!'}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {lang === 'mr'
              ? 'दर ३ ते ६ महिन्यांनी पुन्हा मूल्यांकन करून सुरक्षा टिकवून ठेवा.'
              : 'Re-run your self-assessment every 3–6 months to stay ahead of evolving threats.'}
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card-surface p-10 text-center text-sm text-slate-500">
          {t('common.noResults')}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((rec) => {
            const done = completedSet.has(rec.id);
            const cat = ASSESSMENT_CATEGORIES.find((c) => c.id === rec.categoryId);
            const steps = pick(rec.steps) || [];

            return (
              <div
                key={rec.id}
                className={`card-surface border-l-4 p-5 sm:p-6 transition-all ${
                  done ? 'border-l-emerald-500 bg-emerald-50/20 opacity-90' : rec.priorityMeta.borderClass
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${rec.priorityMeta.badgeClass}`}
                      >
                        {pick(rec.priorityMeta.label)}
                      </span>
                      {cat && (
                        <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {pick(cat.label)}
                        </span>
                      )}
                      {rec.isNotSure && (
                        <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                          {lang === 'mr' ? 'खात्री नसल्याने जोडले' : 'Marked “Not Sure”'}
                        </span>
                      )}
                      <span className="rounded-full bg-electric/10 px-2.5 py-0.5 text-[11px] font-bold text-electric">
                        +{rec.impactPoints} pts
                      </span>
                    </div>

                    <h3
                      className={`text-lg font-extrabold ${
                        done ? 'text-slate-500 line-through' : 'text-navy'
                      }`}
                    >
                      {pick(rec.title)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pick(rec.summary)}</p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-electric" />
                        {pick(rec.effort)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                        {pick(rec.cost)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleDone(rec.id)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'border-slate-200 bg-white text-navy hover:border-electric hover:text-electric'
                    }`}
                  >
                    {done ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        {t('common.completed')}
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" />
                        {t('common.markDone')}
                      </>
                    )}
                  </button>
                </div>

                {/* Action Steps */}
                <div className="mt-4 rounded-xl bg-surface/80 p-4 border border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {lang === 'mr' ? 'कसे करावे (सोप्या पायऱ्या)' : 'Step-by-Step Action Checklist'}
                  </p>
                  <ul className="space-y-1.5">
                    {steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <ArrowRight className="h-3.5 w-3.5 text-electric shrink-0 mt-1" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
