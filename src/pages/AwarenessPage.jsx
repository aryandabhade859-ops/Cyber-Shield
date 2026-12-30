import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Shield,
  KeyRound,
  Fish,
  Bug,
  UserX,
  Lock,
  Globe,
  Smartphone,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { AWARENESS_MODULES } from '../data/awarenessContent';
import { useLanguage } from '../context/LanguageContext';
import PasswordStrengthTool from '../components/PasswordStrengthTool';

const ICON_MAP = {
  Shield,
  KeyRound,
  Fish,
  Bug,
  UserX,
  Lock,
  Globe,
  Smartphone,
};

export default function AwarenessPage() {
  const { lang, pick, toggleLanguage } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(
    searchParams.get('topic') || AWARENESS_MODULES[0].id
  );
  const [quizAnswers, setQuizAnswers] = useState({});

  useEffect(() => {
    const param = searchParams.get('topic');
    if (param && AWARENESS_MODULES.some((m) => m.id === param)) {
      setActiveId(param);
    }
  }, [searchParams]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return AWARENESS_MODULES;
    return AWARENESS_MODULES.filter((m) =>
      `${m.title.en} ${m.title.mr} ${m.summary.en} ${m.summary.mr} ${m.tag.en} ${m.tag.mr}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const activeModule =
    AWARENESS_MODULES.find((m) => m.id === activeId) ||
    filteredModules[0] ||
    AWARENESS_MODULES[0];

  const ActiveIcon = ICON_MAP[activeModule.icon] || BookOpen;
  const selectedQuizIdx = quizAnswers[activeModule.id];
  const isQuizAnswered = selectedQuizIdx !== undefined;
  const isQuizCorrect = selectedQuizIdx === activeModule.quiz.correctIndex;

  const selectModule = (id) => {
    setActiveId(id);
    setSearchParams({ topic: id });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyanbrand/20 px-3 py-1 text-xs font-bold text-cyanbrand">
              <BookOpen className="h-3.5 w-3.5" />
              {lang === 'mr' ? 'द्विभाषिक जागरूकता केंद्र' : 'Bilingual Cyber Awareness Center'}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">
              {lang === 'mr'
                ? 'सोप्या भाषेत सायबर सुरक्षा शिका'
                : 'Learn Everyday Cybersecurity in Plain Language'}
            </h1>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {lang === 'mr'
                ? 'एनजीओ आणि स्थानिक व्यवसाय कर्मचाऱ्यांसाठी ८ सोपे धडे, वास्तविक उदाहरणे आणि झटपट क्विझ.'
                : 'Eight practical lessons with real-world NGO & small business examples, quick checklists, and interactive quizzes in English and Marathi.'}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleLanguage}
            className="btn-outline-light shrink-0 self-start md:self-center"
          >
            <Globe className="h-4 w-4 text-cyanbrand" />
            {lang === 'en' ? 'मराठीमध्ये वाचा' : 'Read in English'}
          </button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Navigator */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'mr' ? 'विषय शोधा (उदा. फिशिंग, MFA)...' : 'Search topics (phishing, MFA...)'
              }
              className="input-field pl-10"
            />
          </div>

          <div className="space-y-2">
            {filteredModules.map((mod) => {
              const Icon = ICON_MAP[mod.icon] || Shield;
              const isActive = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => selectModule(mod.id)}
                  className={`w-full flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                    isActive
                      ? 'bg-white border-electric shadow-card ring-2 ring-electric/15'
                      : 'bg-white/75 border-slate-200/80 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: mod.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-navy truncate">{pick(mod.title)}</p>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                      <span>{pick(mod.tag)}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {mod.readTime}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
            {filteredModules.length === 0 && (
              <p className="py-6 text-center text-sm text-slate-500">
                {lang === 'mr' ? 'कोणतेही विषय सापडले नाहीत.' : 'No topics match your search.'}
              </p>
            )}
          </div>
        </aside>

        {/* Right Article Reader */}
        <article className="lg:col-span-8 space-y-6">
          <div className="card-surface p-6 sm:p-8 space-y-6">
            {/* Title Header */}
            <div className="flex flex-wrap items-start gap-4 border-b border-slate-100 pb-5">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                style={{ backgroundColor: activeModule.accent }}
              >
                <ActiveIcon className="h-7 w-7" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded-full bg-electric/10 px-2.5 py-0.5 text-[11px] font-bold text-electric">
                    {pick(activeModule.tag)}
                  </span>
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {pick(activeModule.level)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" /> {activeModule.readTime}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-navy">{pick(activeModule.title)}</h2>
                <p className="mt-1 text-sm text-slate-500">{pick(activeModule.summary)}</p>
              </div>
            </div>

            {/* Core Explanation */}
            <div>
              <h3 className="text-base font-bold text-navy mb-2">
                {lang === 'mr' ? 'सोपी माहिती' : 'Simple Explanation'}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                {pick(activeModule.explanation)}
              </p>
            </div>

            {/* Real-world Example */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1.5 flex items-center gap-1.5">
                <Lightbulb className="h-4 w-4" />
                {lang === 'mr' ? 'प्रत्यक्ष उदाहरण' : 'Real-World NGO / Local Business Example'}
              </p>
              <p className="text-sm text-amber-950 leading-relaxed">
                {pick(activeModule.realWorldExample)}
              </p>
            </div>

            {/* Key Takeaways & Action Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-surface p-4 border border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy mb-2.5">
                  {lang === 'mr' ? 'महत्त्वाचे मुद्दे' : 'Key Takeaways'}
                </h4>
                <ul className="space-y-2">
                  {(pick(activeModule.takeaways) || []).map((t, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-electric shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-emerald-50/60 p-4 border border-emerald-200/70">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">
                  {lang === 'mr' ? 'आजच काय कराल?' : 'Quick Action Checklist'}
                </h4>
                <ul className="space-y-2">
                  {(pick(activeModule.checklist) || []).map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-emerald-950">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interactive Quick Quiz */}
            <div className="rounded-2xl border border-electric/25 bg-gradient-to-br from-sky-50/60 to-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-electric mb-1.5">
                {lang === 'mr' ? 'झटपट चाचणी (Quiz)' : 'Quick Knowledge Check'}
              </p>
              <p className="text-sm sm:text-base font-bold text-navy mb-3">
                {pick(activeModule.quiz.question)}
              </p>
              <div className="space-y-2">
                {(pick(activeModule.quiz.options) || []).map((opt, idx) => {
                  const isPicked = selectedQuizIdx === idx;
                  const isCorrectOpt = idx === activeModule.quiz.correctIndex;
                  let cls = 'border-slate-200 bg-white text-slate-700 hover:border-electric/50';
                  if (isQuizAnswered) {
                    if (isCorrectOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold';
                    else if (isPicked && !isCorrectOpt) cls = 'border-red-400 bg-red-50 text-red-700';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setQuizAnswers((prev) => ({ ...prev, [activeModule.id]: idx }))
                      }
                      className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all ${cls}`}
                    >
                      <span>{opt}</span>
                      {isQuizAnswered && isCorrectOpt && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      )}
                      {isQuizAnswered && isPicked && !isCorrectOpt && (
                        <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {isQuizAnswered && (
                <p
                  className={`mt-3 text-xs font-semibold ${
                    isQuizCorrect ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {isQuizCorrect
                    ? pick(activeModule.quiz.explanation)
                    : lang === 'mr'
                      ? 'जवळपास पोहोचलात! हिरव्या रंगाचे योग्य उत्तर पहा.'
                      : 'Not quite — review the highlighted green answer above.'}
                </p>
              )}
            </div>
          </div>

          {/* Local Browser Password Strength Tester */}
          <PasswordStrengthTool />
        </article>
      </div>
    </div>
  );
}
