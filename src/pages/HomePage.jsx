import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  Activity,
  FileDown,
  Lightbulb,
  BookOpen,
  Users,
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  Database,
  Globe,
  Building2,
  Scale,
  Play,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import ScoreGauge from '../components/ScoreGauge';

export default function HomePage() {
  const { t, lang } = useLanguage();
  const { user, isDemoMode, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const handleDemoLaunch = () => {
    if (user) {
      navigate('/dashboard');
      return;
    }
    if (isDemoMode) {
      loginAsDemo('org');
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  const features = [
    {
      icon: Activity,
      color: 'bg-blue-50 text-electric',
      title: lang === 'mr' ? 'स्मार्ट सुरक्षा स्कोअर इंजिन' : 'Smart Security Score Engine',
      desc:
        lang === 'mr'
          ? '१५ महत्त्वाच्या प्रश्नांवरून ० ते १०० दरम्यान गुण आणि धोका पातळी (Good / Moderate / High / Critical) मोजा.'
          : 'Weighted 0–100 scoring across 5 core domains instantly reveals your risk level without technical jargon.',
    },
    {
      icon: Lightbulb,
      color: 'bg-cyan-50 text-cyanbrand-dark',
      title: lang === 'mr' ? 'वैयक्तिक कृती शिफारसी' : 'Personalized Recommendations',
      desc:
        lang === 'mr'
          ? 'तुमच्या उत्तरांनुसार अतितातडीचे, उच्च, मध्यम आणि कमी प्राधान्याचे सोपे, मोफत उपाय मिळवा.'
          : 'Prioritized Critical, High, Medium & Low action plans with free, practical step-by-step guidance.',
    },
    {
      icon: FileDown,
      color: 'bg-emerald-50 text-emerald-600',
      title: lang === 'mr' ? 'डाउनलोड करण्यायोग्य PDF अहवाल' : 'Downloadable PDF Reports',
      desc:
        lang === 'mr'
          ? 'संस्थेचे नाव, गुण, कमकुवत दुवे आणि सुधारणा चेकलिस्टसह व्यावसायिक PDF अहवाल एका क्लिकवर मिळवा.'
          : 'Generate board-ready PDF assessments with charts, weaknesses, recommendations, and printable checklists.',
    },
    {
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600',
      title: lang === 'mr' ? 'द्विभाषिक जागरूकता केंद्र' : 'Bilingual Awareness Center',
      desc:
        lang === 'mr'
          ? 'इंग्रजी आणि मराठी भाषेत फिशिंग, पासवर्ड, MFA, मालवेअर आणि डेटा गोपनीयतेचे सोपे धडे व क्विझ.'
          : 'Eight plain-language modules and quick quizzes in both English and Marathi for staff & volunteers.',
    },
    {
      icon: Lock,
      color: 'bg-sky-50 text-sky-600',
      title: lang === 'mr' ? 'गोपनीयता प्रथम डिझाइन' : 'Privacy-First Security',
      desc:
        lang === 'mr'
          ? 'खरे पासवर्ड कधीही घेतले किंवा जतन केले जात नाहीत. पासवर्ड तपासणी १००% ब्राउझरमध्ये होते.'
          : 'Never asks for real passwords. Password strength checks execute 100% locally in your browser.',
    },
    {
      icon: Users,
      color: 'bg-amber-50 text-amber-600',
      title: lang === 'mr' ? 'अ‍ॅडमिन निरीक्षण डॅशबोर्ड' : 'Admin Insights Console',
      desc:
        lang === 'mr'
          ? 'भूमिका-आधारित प्रवेश नियंत्रणासह (RBAC) नोंदणीकृत संस्था आणि उच्च-धोका आकडेवारी पहा.'
          : 'Role-protected analytics helping program leads monitor NGO & SMB readiness across communities.',
    },
  ];

  const problems = [
    {
      icon: KeyRound,
      text:
        lang === 'mr'
          ? 'कमकुवत आणि पुन्हा वापरलेले पासवर्ड ज्यामुळे खाती सहज हॅक होतात.'
          : 'Weak and reused passwords shared across email, banking, and social accounts.',
    },
    {
      icon: RefreshCw,
      text:
        lang === 'mr'
          ? 'जुन्या आणि अपडेट नसलेल्या संगणक सिस्टीममुळे रॅन्समवेअर हल्ल्यांचा धोका.'
          : 'Outdated operating systems and apps vulnerable to known ransomware flaws.',
    },
    {
      icon: ShieldCheck,
      text:
        lang === 'mr'
          ? 'Multi-Factor Authentication (MFA) बंद असल्याने पासवर्ड चोरीचा मोठा फटका.'
          : 'Missing Multi-Factor Authentication (MFA) leaving critical accounts exposed.',
    },
    {
      icon: Database,
      text:
        lang === 'mr'
          ? 'नियमित बॅकअप नसल्यामुळे देणगीदार, लाभार्थी व आर्थिक नोंदी कायमच्या नष्ट होतात.'
          : 'Poor or missing backup practices risking permanent loss of donor & client records.',
    },
  ];

  const solutions = [
    lang === 'mr'
      ? '५ मिनिटांत सोपी, बिगर-तांत्रिक सायबर सुरक्षा स्वयं-तपासणी.'
      : 'Guided 5-minute self-assessment tailored for non-technical staff.',
    lang === 'mr'
      ? 'श्रेणीनिहाय विश्लेषण व सुधारणा प्रगतीचे स्पष्ट चार्ट्स.'
      : 'Visual dashboards tracking category scores and improvement over time.',
    lang === 'mr'
      ? 'मोफत किंवा कमी खर्चाचे टप्प्याटप्प्याने अंमलात आणण्याजोगे उपाय.'
      : 'Free and low-cost, step-by-step recommendations prioritized by risk.',
    lang === 'mr'
      ? 'कर्मचाऱ्यांसाठी मराठी आणि इंग्रजीतील सोपे प्रशिक्षण व क्विझ.'
      : 'Engaging English & Marathi awareness modules to build safe daily habits.',
  ];

  return (
    <div className="animate-fade-in">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-hero-gradient text-white">
        <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyanbrand/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cyanbrand backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {t('hero.eyebrow')}
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {t('hero.title')}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {t('hero.subtitle')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link to={user ? '/assessment' : '/auth?mode=register'} className="btn-primary !px-6 !py-3 !text-sm shadow-glow">
                  {t('hero.ctaStart')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#learn-more" className="btn-outline-light !px-6 !py-3 !text-sm">
                  {t('hero.ctaLearn')}
                </a>
                {isDemoMode && (
                  <button
                    type="button"
                    onClick={handleDemoLaunch}
                    className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-cyanbrand hover:text-white transition-colors"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {t('hero.ctaDemo')}
                  </button>
                )}
              </div>

              {/* Trust Badges */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {t('hero.trust1')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-cyanbrand" />
                  {t('hero.trust2')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileDown className="h-4 w-4 text-electric-light" />
                  {t('hero.trust3')}
                </span>
              </div>

              <p className="mt-5 text-[11px] text-slate-400">{t('hero.disclaimerShort')}</p>
            </div>

            {/* Hero Visual Dashboard Preview Card */}
            <div className="lg:col-span-5">
              <div className="glass-dark rounded-3xl p-6 shadow-2xl animate-float">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-cyanbrand">
                      {lang === 'mr' ? 'नमुना सुरक्षा स्नॅपशॉट' : 'Live Preview Snapshot'}
                    </p>
                    <h3 className="text-base font-bold text-white mt-0.5">Seva Gram Foundation</h3>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                    +34% ↑
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <ScoreGauge score={82} size={142} strokeWidth={12} dark />
                  <div className="flex-1 w-full space-y-2.5">
                    {[
                      { label: lang === 'mr' ? 'पासवर्ड सुरक्षा' : 'Passwords', val: 86, col: '#10B981' },
                      { label: lang === 'mr' ? 'सॉफ्टवेअर सुरक्षा' : 'Software', val: 100, col: '#38BDF8' },
                      { label: lang === 'mr' ? 'खाते सुरक्षा' : 'Accounts', val: 84, col: '#2196F3' },
                      { label: lang === 'mr' ? 'डेटा सुरक्षा' : 'Data Backup', val: 75, col: '#F59E0B' },
                      { label: lang === 'mr' ? 'जागरूकता' : 'Awareness', val: 62, col: '#F97316' },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-300 font-medium">{row.label}</span>
                          <span className="text-white font-bold">{row.val}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${row.val}%`, backgroundColor: row.col }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-white/5 border border-white/10 p-3 flex items-center justify-between text-xs">
                  <span className="text-slate-300">
                    {lang === 'mr'
                      ? 'मुख्य उपाय: नियमित ३-२-१ बॅकअप सुरू करा'
                      : 'Top Action: Enable automated 3-2-1 backups'}
                  </span>
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                    HIGH
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RISK METRIC STRIP ================= */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 text-center">
            {[
              { value: '5', label: lang === 'mr' ? 'सुरक्षा श्रेणी' : 'Core Security Categories' },
              { value: '15', label: lang === 'mr' ? 'भारित मूल्यांकन प्रश्न' : 'Weighted Assessment Questions' },
              { value: '8', label: lang === 'mr' ? 'मराठी व इंग्रजी धडे' : 'Bilingual Awareness Modules' },
              { value: '100%', label: lang === 'mr' ? 'मोफत व गोपनीयता-केंद्रित' : 'Local Password Privacy' },
            ].map((stat) => (
              <div key={stat.label} className="px-2">
                <p className="text-3xl font-extrabold text-navy tracking-tight">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROBLEM & SOLUTION ================= */}
      <section id="learn-more" className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex rounded-full bg-electric/10 px-3 py-1 text-xs font-bold text-electric uppercase tracking-wider">
              {lang === 'mr' ? 'समस्या आणि उपाय' : 'Why CyberShield Matters'}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {lang === 'mr'
                ? 'लहान संस्थांसाठी सोपी आणि परवडणारी सायबर सुरक्षा'
                : 'Bridging the Cybersecurity Gap for Small Organizations'}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Problem Card */}
            <div className="card-surface p-7 sm:p-8 border-t-4 border-t-orange-500">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy">
                    {lang === 'mr' ? 'मुख्य समस्या' : 'The Challenge'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'mr'
                      ? 'स्वतंत्र सुरक्षा टीमशिवाय काम करणाऱ्या संस्था'
                      : 'Small teams facing modern cyber risks'}
                  </p>
                </div>
              </div>
              <ul className="space-y-4">
                {problems.map((p, idx) => {
                  const Icon = p.icon;
                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">{p.text}</p>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Solution Card */}
            <div className="card-surface p-7 sm:p-8 border-t-4 border-t-electric bg-gradient-to-br from-white to-sky-50/40">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy">
                    {lang === 'mr' ? 'CyberShield उपाय' : 'The CyberShield Solution'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'mr'
                      ? 'स्पष्ट मूल्यांकन, कृती आराखडा आणि प्रशिक्षण'
                      : 'Guided evaluation, scoring & action'}
                  </p>
                </div>
              </div>
              <ul className="space-y-4">
                {solutions.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 font-medium">{s}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-5 border-t border-slate-200/70 flex flex-wrap gap-3">
                <Link to="/assessment" className="btn-primary">
                  {t('common.startAssessment')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/awareness" className="btn-secondary">
                  {t('nav.awareness')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURE CARDS ================= */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyanbrand-dark uppercase tracking-wider">
              {lang === 'mr' ? 'प्रमुख वैशिष्ट्ये' : 'Platform Capabilities'}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {lang === 'mr'
                ? 'सुरक्षेसाठी आवश्यक सर्व साधने एकाच ठिकाणी'
                : 'Everything Your Team Needs to Stay Cyber-Ready'}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card-surface-hover p-6 group">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.color} transition-transform group-hover:scale-105`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-navy tracking-tight">
              {lang === 'mr' ? '३ सोप्या टप्प्यांत सुरक्षा तपासा' : 'How CyberShield Works'}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: lang === 'mr' ? 'नोंदणी करा आणि उत्तरे द्या' : 'Answer 15 Simple Questions',
                desc:
                  lang === 'mr'
                    ? 'फक्त होय / नाही / खात्री नाही निवडून ५ सुरक्षा श्रेणींची तपासणी करा.'
                    : 'Choose Yes / No / Not Sure across passwords, software, accounts, data, and awareness.',
              },
              {
                step: '02',
                title: lang === 'mr' ? 'तत्काळ स्कोअर व चार्ट्स पहा' : 'Get Instant Score & Risk Level',
                desc:
                  lang === 'mr'
                    ? '०–१०० स्कोअर, धोका पातळी आणि कमकुवत दुवे स्पष्ट डॅशबोर्डवर पहा.'
                    : 'View your weighted 0–100 score, interactive category charts, and weak spots.',
              },
              {
                step: '03',
                title: lang === 'mr' ? 'शिफारसी व PDF अहवाल डाउनलोड करा' : 'Act & Download PDF Report',
                desc:
                  lang === 'mr'
                    ? 'प्राधान्यानुसार सुधारणा करा आणि डाउनलोड केलेल्या PDF चेकलिस्टचा वापर करा.'
                    : 'Follow prioritized free fixes, track checklist completion, and share PDF reports.',
              },
            ].map((item) => (
              <div key={item.step} className="card-surface p-6 relative overflow-hidden">
                <span className="font-mono text-4xl font-extrabold text-electric/15">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= UN SDG 9 & SDG 16 ================= */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex rounded-full bg-navy/5 px-3 py-1 text-xs font-bold text-navy uppercase tracking-wider">
              {lang === 'mr' ? 'शाश्वत विकास उद्दिष्टे' : 'Social Impact & Sustainability'}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {lang === 'mr' ? 'UN SDG 9 आणि SDG 16 ला समर्थन' : 'Supporting UN SDG 9 & SDG 16'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* SDG 9 */}
            <div className="card-surface overflow-hidden flex flex-col sm:flex-row">
              <div className="bg-orange-500 text-white p-6 flex flex-col justify-center items-center sm:w-44 shrink-0 text-center">
                <Building2 className="h-9 w-9 mb-2" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-90">UN SDG</span>
                <span className="text-4xl font-extrabold leading-none mt-1">9</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-navy">
                  {lang === 'mr'
                    ? 'उद्योग, नवोपक्रम आणि पायाभूत सुविधा'
                    : 'Industry, Innovation and Infrastructure'}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {lang === 'mr'
                    ? 'लहान स्थानिक व्यवसाय आणि स्टार्टअप्ससाठी सुरक्षित, विश्वासार्ह आणि परवडणारी डिजिटल पायाभूत सुविधा उभारण्यास CyberShield मदत करते.'
                    : 'Strengthens resilient digital infrastructure for small local businesses and grassroots enterprises through accessible, innovative cybersecurity self-service tools.'}
                </p>
              </div>
            </div>

            {/* SDG 16 */}
            <div className="card-surface overflow-hidden flex flex-col sm:flex-row">
              <div className="bg-sky-600 text-white p-6 flex flex-col justify-center items-center sm:w-44 shrink-0 text-center">
                <Scale className="h-9 w-9 mb-2" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-90">UN SDG</span>
                <span className="text-4xl font-extrabold leading-none mt-1">16</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-navy">
                  {lang === 'mr'
                    ? 'शांतता, न्याय आणि सक्षम संस्था'
                    : 'Peace, Justice and Strong Institutions'}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {lang === 'mr'
                    ? 'देणगीदार, लाभार्थी आणि नागरिकांची माहिती सुरक्षित ठेवून एनजीओ व सामुदायिक संस्थांवरील विश्वास आणि पारदर्शकता वाढवते.'
                    : 'Helps NGOs and community institutions stay accountable, transparent, and trustworthy by safeguarding beneficiary, donor, and operational records from cyber harm.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="bg-hero-gradient text-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {lang === 'mr'
              ? 'तुमच्या संस्थेची सायबर सुरक्षा आजच तपासा'
              : 'Ready to Strengthen Your Organization’s Security?'}
          </h2>
          <p className="mt-4 text-base text-slate-300 max-w-2xl mx-auto">
            {lang === 'mr'
              ? 'फक्त ५ मिनिटांत मोफत स्वयं-मूल्यांकन पूर्ण करा आणि कृतीयोग्य PDF अहवाल मिळवा.'
              : 'Complete the guided 15-question assessment in under 5 minutes and download your personalized PDF action plan.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to={user ? '/assessment' : '/auth?mode=register'} className="btn-primary !px-7 !py-3 !text-sm shadow-glow">
              {t('hero.ctaStart')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {isDemoMode && !user && (
              <button
                type="button"
                onClick={handleDemoLaunch}
                className="btn-outline-light !px-7 !py-3 !text-sm"
              >
                {t('hero.ctaDemo')}
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
