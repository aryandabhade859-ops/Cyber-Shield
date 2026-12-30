import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  KeyRound,
  Laptop,
  ShieldCheck,
  Database,
  Users,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  FileDown,
  Info,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { ASSESSMENT_CATEGORIES, ASSESSMENT_QUESTIONS } from '../data/questions';
import { calculateAssessmentScore } from '../utils/scoringEngine';
import { downloadSecurityReportPDF } from '../utils/pdfGenerator';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import Tooltip from '../components/Tooltip';
import ScoreGauge from '../components/ScoreGauge';
import RiskBadge from '../components/RiskBadge';

const DRAFT_KEY = 'cybershield_assessment_draft';

const ICON_MAP = {
  KeyRound,
  Laptop,
  ShieldCheck,
  Database,
  Users,
};

export default function AssessmentPage() {
  const { user, saveAssessment, isDemoMode } = useAuth();
  const { lang, pick, t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [answers, setAnswers] = useState(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [activeCatIndex, setActiveCatIndex] = useState(() => {
    const param = searchParams.get('category');
    if (param) {
      const idx = ASSESSMENT_CATEGORIES.findIndex((c) => c.id === param);
      if (idx >= 0) return idx;
    }
    return 0;
  });

  const [submitting, setSubmitting] = useState(false);
  const [completedRecord, setCompletedRecord] = useState(null);

  // Sync URL ?category= jump
  useEffect(() => {
    const param = searchParams.get('category');
    if (param) {
      const idx = ASSESSMENT_CATEGORIES.findIndex((c) => c.id === param);
      if (idx >= 0) setActiveCatIndex(idx);
    }
  }, [searchParams]);

  // Persist draft automatically
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
    } catch {
      // ignore
    }
  }, [answers]);

  const activeCategory = ASSESSMENT_CATEGORIES[activeCatIndex];
  const categoryQuestions = useMemo(
    () => ASSESSMENT_QUESTIONS.filter((q) => q.categoryId === activeCategory.id),
    [activeCategory.id]
  );

  const liveResult = useMemo(() => calculateAssessmentScore(answers), [answers]);
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const answeredCount = Object.keys(answers).filter((k) => Boolean(answers[k])).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);
  const allAnswered = answeredCount === totalQuestions;

  const setAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const resetDraft = () => {
    setAnswers({});
    setActiveCatIndex(0);
    setCompletedRecord(null);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    showToast(lang === 'mr' ? 'मूल्यांकन रीसेट केले.' : 'Assessment answers cleared.', 'info');
  };

  const handleSubmit = async () => {
    if (!allAnswered) {
      // Jump to first unanswered category
      const firstMissing = ASSESSMENT_QUESTIONS.find((q) => !answers[q.id]);
      if (firstMissing) {
        const idx = ASSESSMENT_CATEGORIES.findIndex((c) => c.id === firstMissing.categoryId);
        if (idx >= 0) setActiveCatIndex(idx);
      }
      showToast(
        lang === 'mr'
          ? `कृपया सबमिट करण्यापूर्वी सर्व ${totalQuestions} प्रश्नांची उत्तरे द्या.`
          : `Please answer all ${totalQuestions} questions before submitting.`,
        'warning'
      );
      return;
    }

    setSubmitting(true);
    try {
      let saved;
      if (user) {
        saved = await saveAssessment(answers);
      } else {
        // Guest preview mode — compute full result & allow instant PDF download!
        const scored = calculateAssessmentScore(answers);
        saved = {
          id: `guest_${Date.now()}`,
          orgName: lang === 'mr' ? 'अतिथी संस्था (Guest)' : 'Guest Organization',
          orgType: 'NGO / Small Business',
          date: new Date().toISOString(),
          answers,
          overallScore: scored.overallScore,
          riskLevel: scored.riskLevel,
          riskKey: scored.riskKey,
          categoryScores: scored.categoryScores,
          completedChecklist: [],
        };
      }
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // ignore
      }
      setCompletedRecord(saved);
      showToast(
        lang === 'mr'
          ? 'मूल्यांकन पूर्ण झाले! तुमचा सुरक्षा स्कोअर तयार आहे.'
          : 'Assessment complete! Your security score & recommendations are ready.',
        'success'
      );
    } catch (err) {
      showToast(err.message || 'Could not save assessment.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // ---------------- COMPLETION SUMMARY VIEW ----------------
  if (completedRecord) {
    const scored = calculateAssessmentScore(completedRecord.answers);
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
        <div className="card-surface overflow-hidden">
          <div className="bg-hero-gradient px-6 py-8 sm:px-10 text-white text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyanbrand/20 px-3 py-1 text-xs font-bold text-cyanbrand mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'mr' ? 'मूल्यांकन पूर्ण झाले' : 'Assessment Complete'}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {completedRecord.orgName} — {lang === 'mr' ? 'सुरक्षा निकाल' : 'Security Snapshot'}
            </h1>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-8">
              <ScoreGauge score={scored.overallScore} size={170} strokeWidth={14} dark />
              <div className="text-left max-w-sm space-y-3">
                <RiskBadge score={scored.overallScore} size="lg" />
                <p className="text-sm text-slate-200 leading-relaxed">
                  {pick(scored.riskMeta.description)}
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-slate-300">
                  <span className="rounded-lg bg-white/10 px-2.5 py-1">
                    {scored.strengths.length} {lang === 'mr' ? 'मजबूत सवयी' : 'Strengths'}
                  </span>
                  <span className="rounded-lg bg-white/10 px-2.5 py-1">
                    {scored.weaknesses.length} {lang === 'mr' ? 'सुधारणा आवश्यक' : 'Gaps Found'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Category Breakdown */}
            <div>
              <h2 className="text-base font-bold text-navy mb-4">
                {lang === 'mr' ? 'श्रेणीनिहाय गुण' : 'Category-Wise Breakdown'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {scored.categoryScores.map((cat) => (
                  <div key={cat.id} className="rounded-xl border border-slate-200 bg-surface/60 p-3.5 text-center">
                    <p className="text-xs font-semibold text-slate-600 truncate">
                      {pick(cat.shortLabel)}
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold" style={{ color: cat.riskMeta.color }}>
                      {cat.score}%
                    </p>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${cat.score}%`, backgroundColor: cat.riskMeta.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800">
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              <p>{pick(scored.disclaimer)}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="btn-primary"
                  >
                    {lang === 'mr' ? 'सुरक्षा डॅशबोर्ड पहा' : 'Open Security Dashboard'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/recommendations')}
                    className="btn-secondary"
                  >
                    {t('common.viewRecommendations')}
                  </button>
                </>
              ) : (
                <Link to="/auth?mode=register" className="btn-primary">
                  {lang === 'mr' ? 'हा अहवाल जतन करण्यासाठी खाते तयार करा' : 'Register to Save History'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              <button
                type="button"
                onClick={() =>
                  downloadSecurityReportPDF({
                    organization: user || { name: completedRecord.orgName, type: completedRecord.orgType },
                    assessment: completedRecord,
                    isDemoMode,
                  })
                }
                className="btn-secondary border-electric/40 text-electric hover:bg-electric/5"
              >
                <FileDown className="h-4 w-4" />
                {t('common.downloadPdf')}
              </button>

              <button type="button" onClick={resetDraft} className="btn-secondary">
                <RotateCcw className="h-4 w-4" />
                {t('common.retake')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- INTERACTIVE QUESTIONNAIRE VIEW ----------------
  const options = [
    {
      value: 'yes',
      label: t('common.yes'),
      icon: CheckCircle2,
      activeClass: 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-500/20',
      idleClass: 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300',
    },
    {
      value: 'no',
      label: t('common.no'),
      icon: XCircle,
      activeClass: 'border-red-500 bg-red-50 text-red-700 ring-2 ring-red-500/20',
      idleClass: 'border-slate-200 bg-white text-slate-600 hover:border-red-300',
    },
    {
      value: 'not_sure',
      label: t('common.notSure'),
      icon: HelpCircle,
      activeClass: 'border-amber-500 bg-amber-50 text-amber-700 ring-2 ring-amber-500/20',
      idleClass: 'border-slate-200 bg-white text-slate-600 hover:border-amber-300',
    },
  ];

  const ActiveIcon = ICON_MAP[activeCategory.icon] || ShieldCheck;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex rounded-full bg-electric/10 px-3 py-1 text-xs font-bold text-electric uppercase tracking-wider">
            {lang === 'mr' ? 'स्वयं-मूल्यांकन' : 'Cybersecurity Self-Assessment'}
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-navy">
            {lang === 'mr'
              ? 'तुमच्या संस्थेची सुरक्षा पातळी तपासा'
              : 'Evaluate Your Organization’s Security Posture'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {lang === 'mr'
              ? 'कृपया कधीही खरे पासवर्ड प्रविष्ट करू नका — फक्त तुमच्या सवयींबद्दल उत्तरे द्या.'
              : 'Answer honestly using Yes / No / Not Sure. We never ask for actual passwords.'}
          </p>
        </div>

        {/* Live Score & Progress Chip */}
        <div className="card-surface px-4 py-3 flex items-center gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {lang === 'mr' ? 'प्रगती' : 'Progress'}
            </p>
            <p className="text-base font-extrabold text-navy">
              {answeredCount}/{totalQuestions}{' '}
              <span className="text-xs font-medium text-slate-400">({progressPct}%)</span>
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {lang === 'mr' ? 'अंदाजित गुण' : 'Live Score'}
            </p>
            <p
              className="text-base font-extrabold"
              style={{ color: answeredCount > 0 ? liveResult.riskMeta.color : '#64748B' }}
            >
              {answeredCount > 0 ? `${liveResult.overallScore}%` : '—'}
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden mb-6">
        <div
          className="h-full rounded-full bg-gradient-to-r from-electric to-cyanbrand transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Category Stepper Sidebar */}
        <aside className="lg:col-span-4 space-y-2">
          {ASSESSMENT_CATEGORIES.map((cat, idx) => {
            const Icon = ICON_MAP[cat.icon] || ShieldCheck;
            const catQs = ASSESSMENT_QUESTIONS.filter((q) => q.categoryId === cat.id);
            const catDone = catQs.filter((q) => Boolean(answers[q.id])).length;
            const isActive = idx === activeCatIndex;
            const isComplete = catDone === catQs.length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCatIndex(idx)}
                className={`w-full flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-electric bg-white shadow-card ring-2 ring-electric/15'
                    : 'border-slate-200/80 bg-white/70 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isComplete
                      ? 'bg-emerald-50 text-emerald-600'
                      : isActive
                        ? 'bg-electric text-white'
                        : 'bg-surface text-slate-600'
                  }`}
                >
                  {isComplete ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-bold truncate ${isActive ? 'text-navy' : 'text-slate-700'}`}>
                    {pick(cat.label)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {catDone}/{catQs.length} {lang === 'mr' ? 'उत्तरे दिली' : 'answered'} • {cat.weight}% weight
                  </p>
                </div>
              </button>
            );
          })}

          <div className="pt-2 flex items-center justify-between px-1">
            <button
              type="button"
              onClick={resetDraft}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === 'mr' ? 'सर्व उत्तरे साफ करा' : 'Reset Answers'}
            </button>
            {!user && (
              <Link to="/auth" className="text-xs font-semibold text-electric hover:underline">
                {lang === 'mr' ? 'जतन करण्यासाठी लॉगिन करा' : 'Sign in to save'}
              </Link>
            )}
          </div>
        </aside>

        {/* Active Category Questions */}
        <div className="lg:col-span-8 card-surface p-6 sm:p-7">
          <div className="flex items-start gap-3 border-b border-slate-100 pb-5 mb-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric/10 text-electric">
              <ActiveIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-electric">
                {lang === 'mr'
                  ? `श्रेणी ${activeCatIndex + 1} / ${ASSESSMENT_CATEGORIES.length}`
                  : `Category ${activeCatIndex + 1} of ${ASSESSMENT_CATEGORIES.length}`}{' '}
                • {activeCategory.weight} pts
              </p>
              <h2 className="text-xl font-extrabold text-navy">{pick(activeCategory.label)}</h2>
              <p className="mt-1 text-sm text-slate-600">{pick(activeCategory.description)}</p>
            </div>
          </div>

          <div className="space-y-6">
            {categoryQuestions.map((q, qIdx) => {
              const selected = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200/80 bg-surface/40 p-5 transition-colors hover:border-electric/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white">
                        {qIdx + 1}
                      </span>
                      <div>
                        <p className="text-sm sm:text-base font-bold text-navy leading-snug">
                          {pick(q.question)}
                        </p>
                        {q.inverted && (
                          <span className="mt-1 inline-flex rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                            {lang === 'mr'
                              ? 'टीप: येथे "नाही" हे उत्तर अधिक सुरक्षित आहे'
                              : 'Tip: "No" is the secure practice for this question'}
                          </span>
                        )}
                      </div>
                    </div>
                    <Tooltip text={pick(q.tooltip)} position="left" />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {options.map((opt) => {
                      const OptIcon = opt.icon;
                      const isSelected = selected === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setAnswer(q.id, opt.value)}
                          className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-xl border px-2 py-2.5 sm:py-3 text-xs sm:text-sm font-bold transition-all active:scale-[0.98] ${
                            isSelected ? opt.activeClass : opt.idleClass
                          }`}
                        >
                          <OptIcon className="h-4 w-4 shrink-0" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Step Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setActiveCatIndex((i) => Math.max(0, i - 1))}
              disabled={activeCatIndex === 0}
              className="btn-secondary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('common.back')}
            </button>

            <div className="flex items-center gap-3">
              {activeCatIndex < ASSESSMENT_CATEGORIES.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveCatIndex((i) => Math.min(ASSESSMENT_CATEGORIES.length - 1, i + 1))}
                  className="btn-primary"
                >
                  {t('common.next')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className={`btn-primary !px-6 ${allAnswered ? 'shadow-glow' : ''}`}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {lang === 'mr' ? 'जतन होत आहे...' : 'Calculating...'}
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4" />
                      {t('common.submit')}
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] text-slate-400">
            {pick(liveResult.disclaimer)}
          </p>
        </div>
      </div>
    </div>
  );
}
